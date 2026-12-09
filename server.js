const express = require("express");
const fs = require("fs/promises");
const path = require("path");
const security = require("./lib/security");
const finance = require("./lib/finance");
const payroll = require("./lib/payroll");
const tenantSettlement = require("./lib/tenant-settlement");
const electricity = require("./lib/electricity");
const { createHash } = require("node:crypto");
const { serializeOwnerRequests, writeJsonAtomic } = require("./lib/owner-storage");
const console = require("./lib/private-log");

const app = express();
const PORT = process.env.PORT || 3000;
const DEFAULT_BUILDING_ID = "default-building";
const DEFAULT_BUILDING_NAME = "Default Building";
const DEFAULT_DASHBOARD_VISIBILITY = {
  totalTenants: true,
  occupiedRooms: true,
  pendingRent: true,
  rentCollection: true,
  estimatedProfit: true,
  totalExpenses: true
};
const DEFAULT_SETTINGS = {
  dashboardScope: "current",
  invoiceReminderEnabled: true,
  invoiceReminderSettings: {
    audience: "all",
    timing: "on-due-date"
  },
  electricityBillingEnabled: true,
  electricityTrackingMode: "room",
  electricityBillingType: "individual-room",
  commonMeterBillingEnabled: false,
  commonMeterDistributionMethod: "occupied-tenants",
  commonMeterExclusions: {
    excludedRooms: [],
    excludedTenants: []
  },
  appearance: {
    theme: "classic-white",
    accentColor: "#2563eb"
  },
  dashboardVisibility: DEFAULT_DASHBOARD_VISIBILITY,
  buildingSettings: {
    showBuildingEditOption: true
  }
};

app.use(express.json({ limit: "5mb" }));
app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && req.path.startsWith("/api/")) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON request body."
    });
  }

  return next(error);
});
if (process.env.PG_TRUST_PROXY === '1') app.set('trust proxy', 1);
security.mountAuthentication(app);
for (const [url, file] of [['/login', 'login.html'], ['/login.js', 'login.js'], ['/login.css', 'login.css']]) {
  app.get(url, (req, res) => res.sendFile(path.join(__dirname, 'public', file)));
}
app.use(security.protect);
app.use('/api', serializeOwnerRequests);
app.use('/api', security.authorizeBuilding);
for (const [url, file] of [['/', 'index.html'], ['/index.html', 'index.html'], ['/script.js', 'script.js'], ['/styles.css', 'styles.css'], ['/auth-client.js', 'auth-client.js']]) {
  app.get(url, (req, res) => res.sendFile(path.join(__dirname, 'public', file)));
}
// Files are never served from arbitrary public/upload paths. A future document
// viewer must resolve metadata in the authenticated owner's private store.
app.use((req, res, next) => {
  if (!req.path.startsWith('/api/')) return res.status(404).send('Not found.');
  next();
});

function getTodayDate() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

function getCurrentTime() {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  }).format(new Date());
}

function roundCurrency(value) {
  return Number((Number(value || 0) + Number.EPSILON).toFixed(2));
}

function sumMoney(items, getAmount) {
  return finance.rupees(items.reduce((sum, item) => sum + finance.legacy(getAmount(item)), 0));
}

function getDefaultBuilding() {
  return {
    id: DEFAULT_BUILDING_ID,
    name: DEFAULT_BUILDING_NAME,
    address: "",
    managerName: "",
    contactNumber: "",
    notes: "",
    profileImage: "",
    createdAt: getTodayDate()
  };
}

function normalizeBuildingDetails(building) {
  const profileImage = String(building.profileImage || building.image || building.photo || "");
  return {
    address: String(building.address || ""),
    managerName: String(building.managerName || building.manager || ""),
    contactNumber: String(building.contactNumber || building.phone || building.contact || ""),
    notes: String(building.notes || ""),
    profileImage: profileImage.startsWith("data:image/") ? profileImage : ""
  };
}

function normalizeBuildings(rawBuildings) {
  const buildings = Array.isArray(rawBuildings)
    ? rawBuildings
    : Array.isArray(rawBuildings.buildings)
      ? rawBuildings.buildings
      : [];
  const normalizedBuildings = buildings
    .filter((building) => building && building.id && building.name)
    .map((building) => ({
      id: String(building.id),
      name: String(building.name),
      ...normalizeBuildingDetails(building),
      createdAt: building.createdAt || building.createdDate || building.created || getTodayDate()
    }));

  if (!normalizedBuildings.some((building) => building.id === DEFAULT_BUILDING_ID)) {
    normalizedBuildings.unshift(getDefaultBuilding());
  }

  return normalizedBuildings;
}

async function readBuildings() {
  try {
    const data = await fs.readFile(security.ownerFiles().buildings, "utf8");
    const buildings = normalizeBuildings(JSON.parse(data));
    await writeBuildings(buildings);
    return buildings;
  } catch (error) {
    if (error.code === "ENOENT" || error instanceof SyntaxError) {
      const buildings = normalizeBuildings([]);
      await writeBuildings(buildings);
      return buildings;
    }
    throw error;
  }
}

async function writeBuildings(buildings) {
  await fs.mkdir(path.dirname(security.ownerFiles().buildings), { recursive: true });
  await writeJsonAtomic(security.ownerFiles().buildings, normalizeBuildings(buildings));
}

function normalizeSettings(rawSettings) {
  const requestedScope = rawSettings && rawSettings.dashboardScope;
  const dashboardScope = requestedScope === "all" || requestedScope === "all-buildings" ? "all" : "current";
  const invoiceReminderEnabled =
    rawSettings && rawSettings.invoiceReminderEnabled !== undefined
      ? rawSettings.invoiceReminderEnabled === true || rawSettings.invoiceReminderEnabled === "true"
      : DEFAULT_SETTINGS.invoiceReminderEnabled;
  const rawInvoiceReminderSettings =
    rawSettings && rawSettings.invoiceReminderSettings && typeof rawSettings.invoiceReminderSettings === "object"
      ? rawSettings.invoiceReminderSettings
      : {};
  const allowedReminderAudiences = new Set(["all", "pending", "partial", "custom"]);
  const allowedReminderTimings = new Set(["before-due", "on-due-date", "overdue", "weekly"]);
  const invoiceReminderSettings = {
    audience: allowedReminderAudiences.has(rawInvoiceReminderSettings.audience)
      ? rawInvoiceReminderSettings.audience
      : DEFAULT_SETTINGS.invoiceReminderSettings.audience,
    timing: allowedReminderTimings.has(rawInvoiceReminderSettings.timing)
      ? rawInvoiceReminderSettings.timing
      : DEFAULT_SETTINGS.invoiceReminderSettings.timing
  };
  const electricityBillingEnabled =
    rawSettings && rawSettings.electricityBillingEnabled !== undefined
      ? rawSettings.electricityBillingEnabled === true || rawSettings.electricityBillingEnabled === "true"
      : DEFAULT_SETTINGS.electricityBillingEnabled;
  const electricityTrackingMode =
    rawSettings && rawSettings.electricityTrackingMode === "tenant" ? "tenant" : "room";
  const electricityBillingType =
    rawSettings && rawSettings.electricityBillingType === "shared-meter-groups"
      ? "shared-meter-groups"
      : "individual-room";
  const commonMeterBillingEnabled =
    rawSettings && rawSettings.commonMeterBillingEnabled !== undefined
      ? rawSettings.commonMeterBillingEnabled === true || rawSettings.commonMeterBillingEnabled === "true"
      : DEFAULT_SETTINGS.commonMeterBillingEnabled;
  const commonMeterDistributionMethod =
    rawSettings && rawSettings.commonMeterDistributionMethod === "occupied-rooms"
      ? "occupied-rooms"
      : "occupied-tenants";
  const rawCommonMeterExclusions =
    rawSettings && rawSettings.commonMeterExclusions && typeof rawSettings.commonMeterExclusions === "object"
      ? rawSettings.commonMeterExclusions
      : {};
  const commonMeterExclusions = {
    excludedRooms: Array.isArray(rawCommonMeterExclusions.excludedRooms)
      ? [...new Set(rawCommonMeterExclusions.excludedRooms.map((room) => String(room).trim()).filter(Boolean))]
      : Array.isArray(rawCommonMeterExclusions.roomNumbers)
        ? [...new Set(rawCommonMeterExclusions.roomNumbers.map((room) => String(room).trim()).filter(Boolean))]
      : [],
    excludedTenants: Array.isArray(rawCommonMeterExclusions.excludedTenants)
      ? [...new Set(rawCommonMeterExclusions.excludedTenants.map((id) => String(id).trim()).filter(Boolean))]
      : Array.isArray(rawCommonMeterExclusions.tenantIds)
        ? [...new Set(rawCommonMeterExclusions.tenantIds.map((id) => String(id).trim()).filter(Boolean))]
      : []
  };
  const rawAppearance =
    rawSettings && rawSettings.appearance && typeof rawSettings.appearance === "object"
      ? rawSettings.appearance
      : {};
  const allowedThemes = new Set([
    "classic-white",
    "dark-mode",
    "royal-blue",
    "emerald-green",
    "minimal-gray",
    "sunset-orange"
  ]);
  const accentColor = /^#[0-9a-fA-F]{6}$/.test(String(rawAppearance.accentColor || ""))
    ? String(rawAppearance.accentColor)
    : DEFAULT_SETTINGS.appearance.accentColor;
  const appearance = {
    theme: allowedThemes.has(rawAppearance.theme) ? rawAppearance.theme : DEFAULT_SETTINGS.appearance.theme,
    accentColor
  };
  const rawBuildingSettings =
    rawSettings && rawSettings.buildingSettings && typeof rawSettings.buildingSettings === "object"
      ? rawSettings.buildingSettings
      : {};
  const buildingSettings = {
    showBuildingEditOption:
      rawBuildingSettings.showBuildingEditOption === undefined
        ? DEFAULT_SETTINGS.buildingSettings.showBuildingEditOption
        : rawBuildingSettings.showBuildingEditOption === true || rawBuildingSettings.showBuildingEditOption === "true"
  };
  const rawVisibility = rawSettings && rawSettings.dashboardVisibility && typeof rawSettings.dashboardVisibility === "object"
    ? rawSettings.dashboardVisibility
    : {};
  const dashboardVisibility = Object.fromEntries(
    Object.entries(DEFAULT_DASHBOARD_VISIBILITY).map(([key, defaultValue]) => {
      const legacyKey =
        key === "rentCollection" ? "rentCollected" : key === "totalExpenses" ? "monthlyExpenses" : key;
      const rawValue =
        rawVisibility[key] === false || rawVisibility[legacyKey] === false
          ? false
          : rawVisibility[key] === undefined
            ? rawVisibility[legacyKey]
            : rawVisibility[key];
      return [
        key,
        rawValue === undefined ? defaultValue : rawValue === true || rawValue === "true"
      ];
    })
  );
  const normalizedDashboardVisibilityKeys = new Set([
    ...Object.keys(dashboardVisibility),
    "rentCollected",
    "monthlyExpenses"
  ]);
  Object.entries(rawVisibility).forEach(([key, value]) => {
    if (!normalizedDashboardVisibilityKeys.has(key)) {
      dashboardVisibility[key] = value === true || value === "true";
    }
  });

  return {
    ...DEFAULT_SETTINGS,
    dashboardScope,
    invoiceReminderEnabled,
    invoiceReminderSettings,
    electricityBillingEnabled,
    electricityTrackingMode,
    electricityBillingType,
    commonMeterBillingEnabled,
    commonMeterDistributionMethod,
    commonMeterExclusions,
    commonMeterExclusionsByBuilding: isSettingsObject(rawSettings?.commonMeterExclusionsByBuilding)
      ? Object.fromEntries(Object.entries(rawSettings.commonMeterExclusionsByBuilding).filter(([, value]) => isSettingsObject(value))
        .map(([id, value]) => [id, normalizeSettings({ commonMeterExclusions: value }).commonMeterExclusions]))
      : {},
    appearance,
    dashboardVisibility,
    buildingSettings
  };
}

async function readSettings() {
  try {
    const data = await fs.readFile(security.ownerFiles().settings, "utf8");
    const settings = normalizeSettings(JSON.parse(data));
    await writeSettings(settings);
    return settings;
  } catch (error) {
    if (error.code === "ENOENT" || error instanceof SyntaxError) {
      const settings = normalizeSettings({});
      await writeSettings(settings);
      return settings;
    }
    throw error;
  }
}

async function writeSettings(settings) {
  await fs.mkdir(path.dirname(security.ownerFiles().settings), { recursive: true });
  await writeJsonAtomic(security.ownerFiles().settings, normalizeSettings(settings));
}

function isSettingsObject(value) {
  return value && typeof value === "object" && !Array.isArray(value);
}

async function saveSettingsPayload(payload, buildingId) {
  console.log("Merging settings safely");
  console.log("Preventing settings overwrite");

  let existingSettings = normalizeSettings({});
  try {
    const data = await fs.readFile(security.ownerFiles().settings, "utf8");
    existingSettings = normalizeSettings(JSON.parse(data));
  } catch (error) {
    if (error.code !== "ENOENT" && !(error instanceof SyntaxError)) {
      throw error;
    }
  }

  const incomingSettings = isSettingsObject(payload) ? payload : {};
  const scopedExclusions = buildingId && isSettingsObject(incomingSettings.commonMeterExclusions);
  const settings = normalizeSettings({
    ...existingSettings,
    ...incomingSettings,
    invoiceReminderSettings: {
      ...(existingSettings.invoiceReminderSettings || {}),
      ...(isSettingsObject(incomingSettings.invoiceReminderSettings) ? incomingSettings.invoiceReminderSettings : {})
    },
    appearance: {
      ...(existingSettings.appearance || {}),
      ...(isSettingsObject(incomingSettings.appearance) ? incomingSettings.appearance : {})
    },
    dashboardVisibility: {
      ...(existingSettings.dashboardVisibility || {}),
      ...(isSettingsObject(incomingSettings.dashboardVisibility) ? incomingSettings.dashboardVisibility : {})
    },
    buildingSettings: {
      ...(existingSettings.buildingSettings || {}),
      ...(isSettingsObject(incomingSettings.buildingSettings) ? incomingSettings.buildingSettings : {})
    },
    commonMeterExclusions: {
      ...(existingSettings.commonMeterExclusions || {}),
      ...(!scopedExclusions && isSettingsObject(incomingSettings.commonMeterExclusions) ? incomingSettings.commonMeterExclusions : {})
    },
    commonMeterExclusionsByBuilding: {
      ...existingSettings.commonMeterExclusionsByBuilding,
      ...(scopedExclusions ? { [buildingId]: incomingSettings.commonMeterExclusions } : {})
    }
  });

  console.log("Saving dashboard visibility", settings.dashboardVisibility);
  await writeSettings(settings);

  const tenantInvoiceReminders = Array.isArray(payload && payload.tenantInvoiceReminders)
    ? payload.tenantInvoiceReminders
    : [];

  if (tenantInvoiceReminders.length > 0) {
    const data = await readData();
    tenantInvoiceReminders.forEach((preference) => {
      const tenantId = String(preference.tenantId || "");
      const buildingId = preference.buildingId ? String(preference.buildingId) : DEFAULT_BUILDING_ID;
      const tenant = data.tenants.find(
        (item) => item.id === tenantId && (item.buildingId || DEFAULT_BUILDING_ID) === buildingId
      );

      if (tenant) {
        tenant.invoiceReminderEnabled = preference.enabled !== false && preference.enabled !== "false";
      }
    });
    await writeData(data);
  }

  return settings;
}

function getBuildingId(req) {
  const requestedBuildingId = req.query.buildingId || (req.body && req.body.buildingId);
  return requestedBuildingId ? String(requestedBuildingId) : DEFAULT_BUILDING_ID;
}

function filterByBuilding(items, buildingId) {
  return items.filter((item) => (item.buildingId || DEFAULT_BUILDING_ID) === buildingId);
}

function ensureRecordBuilding(record, fallbackBuildingId = DEFAULT_BUILDING_ID) {
  if (!record || typeof record !== "object") {
    return false;
  }

  let changed = false;

  if (!record.buildingId) {
    record.buildingId = fallbackBuildingId;
    changed = true;
  }

  const isTenantRecord =
    record.room !== undefined &&
    (record.monthlyRent !== undefined || record.rentStatus !== undefined);

  if (isTenantRecord && !record.roomType) {
    record.roomType = "Single Sharing";
    changed = true;
  }

  if (isTenantRecord && !record.bedCapacity) {
    record.bedCapacity = 1;
    changed = true;
  }

  if (isTenantRecord) {
    if (!record.tenantId && record.id) {
      record.tenantId = record.id;
      changed = true;
    }

    if (!record.billingCycleDate) {
      record.billingCycleDate = getBillingCycleDefault(record.dueDate);
      changed = true;
    }

    if (record.electricityCharges === undefined) {
      record.electricityCharges = totalElectricityBill(record);
      changed = true;
    }

    if (record.previousPendingDues === undefined) {
      record.previousPendingDues = 0;
      changed = true;
    }

    if (record.invoiceReminderEnabled === undefined) {
      record.invoiceReminderEnabled = true;
      changed = true;
    }
  }

  if (Array.isArray(record.notesHistory)) {
    record.notesHistory.forEach((note) => {
      if (note && typeof note === "object" && !note.buildingId) {
        note.buildingId = record.buildingId;
        changed = true;
      }
    });
  }

  return changed;
}

function getRoomTypeDefaultCapacity(roomType) {
  const capacities = {
    "Single Sharing": 1,
    "Double Sharing": 2,
    "Triple Sharing": 3,
    "Four Sharing": 4
  };

  return capacities[roomType] || 1;
}

function normalizeRoomRecord(room, fallbackBuildingId = DEFAULT_BUILDING_ID) {
  const roomNumber = String(room.roomNumber || room.room || "").trim();
  const roomType = room.roomType || "Single Sharing";
  const totalBedCapacity = Number(room.totalBedCapacity || room.bedCapacity || getRoomTypeDefaultCapacity(roomType));
  const monthlyRent = Number(room.monthlyRent || room.rent || 0);
  const normalizedCapacity = Number.isFinite(totalBedCapacity) && totalBedCapacity > 0 ? totalBedCapacity : 1;

  return {
    id: room.id || `${fallbackBuildingId}-${roomNumber}`,
    buildingId: room.buildingId || fallbackBuildingId,
    roomNumber,
    roomType,
    totalBedCapacity: normalizedCapacity,
    monthlyRent: Number.isFinite(monthlyRent) && monthlyRent > 0 ? monthlyRent : 0,
    electricityLinked: room.electricityLinked !== false,
    beds: getRoomBedLabels({ totalBedCapacity: normalizedCapacity }).map((bedNumber) => ({ bedNumber }))
  };
}

function getBedLabel(index) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (index < alphabet.length) {
    return alphabet[index];
  }

  return `B${index + 1}`;
}

function getRoomBedLabels(room) {
  const capacity = Math.max(Number(room.totalBedCapacity || room.bedCapacity || 1) || 1, 1);
  return Array.from({ length: capacity }, (_, index) => getBedLabel(index));
}

function getTenantBed(tenant) {
  return String(tenant.bed || tenant.bedNumber || "").trim();
}

function isActiveTenant(tenant) {
  return tenant && tenant.isActive !== false && tenant.status !== "Vacated";
}

function appendTenantLifecycleEvent(tenant, event) {
  tenant.lifecycleHistory = Array.isArray(tenant.lifecycleHistory) ? tenant.lifecycleHistory : [];
  tenant.lifecycleHistory.push({
    id: `lifecycle-${Date.now()}-${tenant.lifecycleHistory.length + 1}`,
    date: getTodayDate(),
    timestamp: new Date().toISOString(),
    ...event
  });
}

function appendTenantRoomHistory(tenant, event) {
  tenant.roomHistory = Array.isArray(tenant.roomHistory) ? tenant.roomHistory : [];
  tenant.roomHistory.push({
    id: `room-history-${Date.now()}-${tenant.roomHistory.length + 1}`,
    date: getTodayDate(),
    timestamp: new Date().toISOString(),
    ...event
  });
}

function appendTenantRentHistory(tenant, event) {
  tenant.rentHistory = Array.isArray(tenant.rentHistory) ? tenant.rentHistory : [];
  tenant.rentHistory.push({
    id: `rent-history-${Date.now()}-${tenant.rentHistory.length + 1}`,
    date: getTodayDate(),
    timestamp: new Date().toISOString(),
    ...event
  });
}

function ensureTenantArchiveFields(tenant) {
  let changed = false;
  if (!tenant || typeof tenant !== "object") {
    return changed;
  }

  const active = isActiveTenant(tenant);
  if (!tenant.tenantId && tenant.id) {
    tenant.tenantId = tenant.id;
    changed = true;
  }
  if (!tenant.moveInDate && tenant.joiningDate) {
    tenant.moveInDate = tenant.joiningDate;
    changed = true;
  }
  if (!tenant.status) {
    tenant.status = active ? "Active" : "Vacated";
    changed = true;
  }
  if (tenant.isActive === undefined) {
    tenant.isActive = active;
    changed = true;
  }
  if (!Array.isArray(tenant.roomHistory)) {
    tenant.roomHistory = [];
    if (tenant.room || tenant.bed || tenant.bedNumber) {
      tenant.roomHistory.push({
        id: `room-history-migrated-${tenant.id || Date.now()}`,
        date: tenant.moveInDate || tenant.joiningDate || "",
        timestamp: new Date().toISOString(),
        action: active ? "assigned" : "historical-assignment",
        room: tenant.room || "",
        bed: tenant.bed || tenant.bedNumber || "",
        roomType: tenant.roomType || "",
        bedCapacity: tenant.bedCapacity || ""
      });
    }
    changed = true;
  }
  if (!Array.isArray(tenant.rentHistory)) {
    tenant.rentHistory = [];
    if (tenant.monthlyRent !== undefined || tenant.rent !== undefined) {
      tenant.rentHistory.push({
        id: `rent-history-migrated-${tenant.id || Date.now()}`,
        date: tenant.moveInDate || tenant.joiningDate || "",
        timestamp: new Date().toISOString(),
        action: "historical-rent",
        monthlyRent: tenant.monthlyRent ?? tenant.rent ?? 0
      });
    }
    changed = true;
  }
  if (!Array.isArray(tenant.lifecycleHistory)) {
    tenant.lifecycleHistory = [{
      id: `lifecycle-migrated-${tenant.id || Date.now()}`,
      date: tenant.moveInDate || tenant.joiningDate || "",
      timestamp: new Date().toISOString(),
      action: active ? "active-record-migrated" : "vacated-record-migrated",
      status: active ? "Active" : "Vacated"
    }];
    changed = true;
  }
  if (!active && !tenant.exitDetails) {
    tenant.exitDetails = {
      vacateDate: tenant.vacateDate || "",
      reasonForLeaving: tenant.reasonForLeaving || "",
      exitRemarks: tenant.exitRemarks || "",
      finalExitNote: tenant.finalExitNote || "",
      refundDate: tenant.refundDate || "",
      refundMode: tenant.refundMode || "",
      depositRefundAmount: 0,
      securityDepositDeduction: 0,
      otherCharges: 0,
      outstandingBalance: 0,
      finalSettlementStatus: tenant.finalSettlementStatus || ""
    };
    changed = true;
  }

  return changed;
}

function getRoomStatus(occupiedBeds, totalBedCapacity) {
  if (occupiedBeds <= 0) {
    return "Vacant";
  }

  if (occupiedBeds >= totalBedCapacity) {
    return "Fully Occupied";
  }

  return "Partially Occupied";
}

function getRoomBedsWithOccupancy(room, tenants) {
  const roomBuildingId = room.buildingId || DEFAULT_BUILDING_ID;
  const roomNumber = String(room.roomNumber || "").trim();
  const roomTenants = tenants.filter(
    (tenant) =>
      isActiveTenant(tenant) &&
      (tenant.buildingId || DEFAULT_BUILDING_ID) === roomBuildingId &&
      String(tenant.room || "").trim() === roomNumber
  );

  return getRoomBedLabels(room).map((bedNumber) => {
    const assignedTenant = roomTenants.find((tenant) => getTenantBed(tenant) === bedNumber);

    return {
      bedNumber,
      status: assignedTenant ? "Occupied" : "Vacant",
      assignedTenant: assignedTenant
        ? {
            id: assignedTenant.id,
            name: assignedTenant.name || "Tenant"
          }
        : null
    };
  });
}

function getRoomWithOccupancy(room, tenants) {
  const beds = getRoomBedsWithOccupancy(room, tenants);
  const occupiedBeds = beds.filter((bed) => bed.status === "Occupied").length;
  const totalBedCapacity = Number(room.totalBedCapacity || 1);
  const vacantBeds = Math.max(totalBedCapacity - occupiedBeds, 0);

  return {
    ...room,
    beds,
    occupiedBeds,
    vacantBeds,
    roomStatus: getRoomStatus(occupiedBeds, totalBedCapacity)
  };
}

function ensureRoomsFromTenants(data) {
  let changed = false;
  data.rooms = Array.isArray(data.rooms) ? data.rooms : [];
  const roomKeys = new Set(
    data.rooms.map((room) => `${room.buildingId || DEFAULT_BUILDING_ID}::${String(room.roomNumber || "").trim()}`)
  );

  data.tenants.forEach((tenant) => {
    const roomNumber = String(tenant.room || "").trim();
    const buildingId = tenant.buildingId || DEFAULT_BUILDING_ID;
    const key = `${buildingId}::${roomNumber}`;

    if (!roomNumber || roomKeys.has(key)) {
      return;
    }

    const room = normalizeRoomRecord({
      roomNumber,
      roomType: tenant.roomType || "Single Sharing",
      totalBedCapacity: tenant.bedCapacity || 1,
      monthlyRent: tenant.monthlyRent || 0,
      buildingId
    }, buildingId);

    data.rooms.push(room);
    roomKeys.add(key);
    changed = true;
  });

  data.rooms = data.rooms
    .map((room) => normalizeRoomRecord(room, room.buildingId || DEFAULT_BUILDING_ID))
    .filter((room) => room.roomNumber);

  return changed;
}

function ensureTenantBeds(data) {
  let changed = false;
  const rooms = Array.isArray(data.rooms) ? data.rooms : [];
  const tenants = Array.isArray(data.tenants) ? data.tenants : [];

  rooms.forEach((room) => {
    const labels = getRoomBedLabels(room);
    const usedBeds = new Set();
    const roomTenants = tenants.filter(
      (tenant) =>
        isActiveTenant(tenant) &&
        (tenant.buildingId || DEFAULT_BUILDING_ID) === (room.buildingId || DEFAULT_BUILDING_ID) &&
        String(tenant.room || "").trim() === String(room.roomNumber || "").trim()
    );

    roomTenants.forEach((tenant) => {
      const currentBed = getTenantBed(tenant);
      if (currentBed && labels.includes(currentBed) && !usedBeds.has(currentBed)) {
        usedBeds.add(currentBed);
        if (tenant.bed !== currentBed || tenant.bedNumber !== currentBed) {
          tenant.bed = currentBed;
          tenant.bedNumber = currentBed;
          changed = true;
        }
        return;
      }

      const availableBed = labels.find((label) => !usedBeds.has(label));
      if (availableBed) {
        tenant.bed = availableBed;
        tenant.bedNumber = availableBed;
        usedBeds.add(availableBed);
        changed = true;
      }
    });
  });

  return changed;
}

function findRoom(rooms, buildingId, roomNumber) {
  const normalizedRoomNumber = String(roomNumber || "").trim();
  return rooms.find(
    (room) =>
      (room.buildingId || DEFAULT_BUILDING_ID) === buildingId &&
      String(room.roomNumber || "").trim() === normalizedRoomNumber
  );
}

function applyRoomToTenantData(tenantData, room) {
  if (!room) {
    return tenantData;
  }

  return {
    ...tenantData,
    room: room.roomNumber,
    roomType: room.roomType,
    bedCapacity: room.totalBedCapacity,
    bed: tenantData.bed,
    bedNumber: tenantData.bed
  };
}

function validateRoomCapacity(tenants, rooms, tenantData, buildingId, currentTenantId = null) {
  const roomNumber = String(tenantData.room || "").trim();
  const room = findRoom(rooms, buildingId, roomNumber);
  const capacity = room ? Number(room.totalBedCapacity || 1) : Number(tenantData.bedCapacity || 1);
  const bed = String(tenantData.bed || tenantData.bedNumber || "").trim();
  const validBeds = room ? getRoomBedLabels(room) : getRoomBedLabels({ totalBedCapacity: capacity });
  const occupants = tenants.filter(
    (tenant) =>
      isActiveTenant(tenant) &&
      tenant.id !== currentTenantId &&
      (tenant.buildingId || DEFAULT_BUILDING_ID) === buildingId &&
      String(tenant.room || "").trim() === roomNumber
  );

  if (!bed) {
    return {
      error: "Please select a bed."
    };
  }

  if (!validBeds.includes(bed)) {
    return {
      error: `Bed ${bed} is not available in Room ${roomNumber}.`
    };
  }

  const duplicateBedTenant = occupants.find((tenant) => getTenantBed(tenant) === bed);
  if (duplicateBedTenant) {
    return {
      error: `Bed ${bed} in Room ${roomNumber} is already occupied.`
    };
  }

  if (occupants.length >= capacity) {
    return {
      error: `Room ${roomNumber} is already full for capacity ${capacity}.`
    };
  }

  return {};
}

function ensureDataBuildings(data) {
  let changed = false;

  data.tenants.forEach((tenant) => {
    changed = ensureRecordBuilding(tenant) || changed;
    changed = ensureTenantArchiveFields(tenant) || changed;
  });
  data.staff.forEach((staff) => {
    changed = ensureRecordBuilding(staff) || changed;
  });
  data.rationInventory.forEach((item) => {
    changed = ensureRecordBuilding(item) || changed;
  });
  data.expenses.forEach((expense) => {
    changed = ensureRecordBuilding(expense) || changed;
  });
  data.invoices.forEach((invoice) => {
    finance.track(invoice);
    ensureRecordBuilding(invoice);
    normalizeInvoiceRecord(invoice);
  });
  data.roomElectricity.forEach((entry) => {
    changed = ensureRecordBuilding(entry) || changed;
  });
  data.sharedMeterGroups.forEach((group) => {
    changed = ensureRecordBuilding(group) || changed;
  });
  data.commonMeterEntries.forEach((entry) => {
    changed = ensureRecordBuilding(entry) || changed;
  });
  changed = ensureRoomsFromTenants(data) || changed;
  changed = ensureTenantBeds(data) || changed;

  return changed;
}

function normalizeData(rawData) {
  if (Array.isArray(rawData)) {
    return {
      tenants: rawData,
      staff: [],
      rationInventory: [],
      expenses: [],
      invoices: [],
      roomElectricity: [],
      sharedMeterGroups: [],
      commonMeterEntries: [],
      rooms: []
    };
  }

  return {
    tenants: Array.isArray(rawData.tenants) ? rawData.tenants : [],
    staff: Array.isArray(rawData.staff) ? rawData.staff : [],
    rationInventory: Array.isArray(rawData.rationInventory) ? rawData.rationInventory : [],
    expenses: Array.isArray(rawData.expenses) ? rawData.expenses : [],
    invoices: Array.isArray(rawData.invoices) ? rawData.invoices : [],
    roomElectricity: Array.isArray(rawData.roomElectricity) ? rawData.roomElectricity : [],
    sharedMeterGroups: Array.isArray(rawData.sharedMeterGroups) ? rawData.sharedMeterGroups : [],
    commonMeterEntries: Array.isArray(rawData.commonMeterEntries) ? rawData.commonMeterEntries : [],
    rooms: Array.isArray(rawData.rooms) ? rawData.rooms : []
  };
}

async function readData() {
  try {
    const data = await fs.readFile(security.ownerFiles().data, "utf8");
    const normalizedData = normalizeData(JSON.parse(data));
    if (ensureDataBuildings(normalizedData)) {
      await writeData(normalizedData);
    }
    return normalizedData;
  } catch (error) {
    if (error.code === "ENOENT") {
      const emptyData = normalizeData({});
      ensureDataBuildings(emptyData);
      await writeData(emptyData);
      return emptyData;
    }
    throw error;
  }
}

async function writeData(data) {
  const normalized = normalizeData(data);
  normalized.invoices = normalized.invoices.map(finance.snapshot);
  await writeJsonAtomic(security.ownerFiles().data, normalized);
}

async function readTenants() {
  const data = await readData();
  return data.tenants;
}

async function writeTenants(tenants) {
  const data = await readData();
  data.tenants = tenants;
  console.log("[tenant write] writing tenants.json", { count: tenants.length });
  await writeData(data);
  console.log("[tenant write] write complete");
}

function getCurrentMonth() {
  return new Date().toISOString().slice(0, 7);
}

function getBillingCycleDefault(dueDate) {
  if (dueDate) {
    const parsedDate = new Date(dueDate);
    if (!Number.isNaN(parsedDate.getTime())) {
      return parsedDate.getUTCDate();
    }
  }

  return 1;
}

function clampBillingCycleDate(value) {
  const day = Number(value);
  if (!Number.isInteger(day) || day < 1 || day > 31) {
    return null;
  }

  return day;
}

function buildInvoiceDueDate(month, billingCycleDate) {
  const [year, monthIndex] = String(month || getCurrentMonth()).split("-").map(Number);
  const safeYear = Number.isInteger(year) ? year : new Date().getFullYear();
  const safeMonthIndex = Number.isInteger(monthIndex) ? monthIndex : new Date().getMonth() + 1;
  const lastDay = new Date(Date.UTC(safeYear, safeMonthIndex, 0)).getUTCDate();
  const day = Math.min(Number(billingCycleDate || 1), lastDay);
  return `${safeYear}-${String(safeMonthIndex).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function getInvoiceStatus(totalAmount, paidAmount) {
  const total = Number(totalAmount || 0);
  const paid = Number(paidAmount || 0);
  const remaining = Math.max(total - paid, 0);

  if (remaining === 0) {
    return "Paid";
  }

  if (paid > 0 && remaining > 0) {
    return "Partial";
  }

  return "Unpaid";
}

function getInvoiceRemainingAmount(invoice) {
  if (!invoice || typeof invoice !== "object") {
    return 0;
  }

  if (invoice.remainingAmount !== undefined && invoice.remainingAmount !== null && invoice.remainingAmount !== "") {
    return Math.max(Number(invoice.remainingAmount) || 0, 0);
  }

  return Math.max(Number(invoice.totalAmount ?? invoice.totalPayable ?? 0) - Number(invoice.paidAmount || 0), 0);
}

function getInvoicePaymentStatus(invoice) {
  const paid = Number(invoice?.paidAmount || 0);
  const remaining = getInvoiceRemainingAmount(invoice);

  if (remaining === 0) {
    return "Paid";
  }

  if (paid > 0 && remaining > 0) {
    return "Partial";
  }

  return "Unpaid";
}

function getLatestTenantInvoice(invoices, tenant, buildingId) {
  const tenantIds = new Set([tenant.id, tenant.tenantId].filter(Boolean));

  return invoices
    .filter(
      (invoice) =>
        tenantIds.has(invoice.tenantId) &&
        (!buildingId || (invoice.buildingId || DEFAULT_BUILDING_ID) === buildingId)
    )
    .slice()
    .sort((a, b) => {
      const monthCompare = String(b.billingMonth || "").localeCompare(String(a.billingMonth || ""));

      if (monthCompare !== 0) {
        return monthCompare;
      }

      return String(b.createdAt || b.id || "").localeCompare(String(a.createdAt || a.id || ""));
    })[0] || null;
}

function getTenantInvoiceState(tenant, invoices, buildingId) {
  const latestInvoice = getLatestTenantInvoice(invoices, tenant, buildingId);

  if (!latestInvoice) {
    return {
      status: "Awaiting Invoice",
      paidAmount: 0,
      remainingAmount: 0,
      invoice: null
    };
  }

  normalizeInvoiceRecord(latestInvoice);

  return {
    status: getInvoicePaymentStatus(latestInvoice),
    paidAmount: Number(latestInvoice.cashPaidAmount ?? latestInvoice.paidAmount ?? 0),
    remainingAmount: getInvoiceRemainingAmount(latestInvoice),
    invoice: latestInvoice
  };
}

function normalizeInvoiceRecord(invoice) {
  if (!invoice || typeof invoice !== "object") {
    return false;
  }

  let changed = false;
  if (invoice.adjustmentAmount === undefined) {
    invoice.adjustmentAmount = 0;
    changed = true;
  }

  if (invoice.roomElectricity === undefined) {
    invoice.roomElectricity = Number(invoice.electricityBill || 0);
    changed = true;
  }

  if (invoice.roomRent === undefined) {
    invoice.roomRent = Number(invoice.rentAmount || 0);
    changed = true;
  }

  if (invoice.commonMeterShare === undefined) {
    invoice.commonMeterShare = 0;
    changed = true;
  }

  if (invoice.finalElectricity === undefined) {
    invoice.finalElectricity = Number(invoice.electricityBill || 0);
    changed = true;
  }

  if (invoice.calculationMonth === undefined) {
    invoice.calculationMonth = invoice.billingMonth || getCurrentMonth();
    changed = true;
  }

  const calculatedTotal = Number(invoice.rentAmount || 0) + Number(invoice.electricityBill || 0) + Number(invoice.previousDue || 0) + Number(invoice.adjustmentAmount || 0);
  const totalAmount = Number(invoice.totalAmount ?? invoice.totalPayable ?? calculatedTotal);

  if (invoice.totalAmount === undefined) {
    invoice.totalAmount = totalAmount;
    changed = true;
  }

  if (invoice.totalPayable === undefined) {
    invoice.totalPayable = totalAmount;
    changed = true;
  }

  if (invoice.finalInvoiceAmount === undefined) {
    invoice.finalInvoiceAmount = totalAmount;
    changed = true;
  }

  if (invoice.paidAmount === undefined) {
    invoice.paidAmount = invoice.paymentStatus === "Paid" ? totalAmount : 0;
    changed = true;
  }

  const remainingAmount = finance.rupees(Math.max(finance.legacy(totalAmount) - finance.legacy(invoice.paidAmount), 0));
  if (invoice.remainingAmount === undefined || Number(invoice.remainingAmount) !== remainingAmount) {
    invoice.remainingAmount = remainingAmount;
    changed = true;
  }

  const paymentStatus = getInvoiceStatus(totalAmount, invoice.paidAmount);
  if (invoice.paymentStatus !== paymentStatus) {
    invoice.paymentStatus = paymentStatus;
    changed = true;
  }

  if (invoice.finalized === undefined) {
    invoice.finalized = true;
    changed = true;
  }

  if (invoice.locked === undefined) {
    invoice.locked = invoice.paymentStatus === "Paid";
    changed = true;
  } else if (invoice.paymentStatus === "Paid" && invoice.locked !== true) {
    invoice.locked = true;
    changed = true;
  }

  if (!Array.isArray(invoice.payments)) {
    invoice.payments = [];
    changed = true;
  }

  invoice.payments.forEach((payment) => {
    if (!payment || typeof payment !== "object") {
      return;
    }

    if (!payment.invoiceId) {
      payment.invoiceId = invoice.id;
      changed = true;
    }

    if (!payment.status) {
      payment.status = "Completed";
      changed = true;
    }
  });

  finance.project(invoice);
  return changed;
}

function getTenantElectricityCharges(tenant) {
  const history = normalizeElectricityEntries(tenant)
    .slice()
    .sort((a, b) => String(b.month || "").localeCompare(String(a.month || "")));

  if (history.length > 0) {
    return Number(history[0].totalBill || 0);
  }

  return 0;
}

function getLatestRoomElectricityEntry(roomElectricity, room, buildingId, month = "") {
  const roomNumber = String(room || "").trim();
  const matchingEntries = roomElectricity
    .filter(
      (entry) =>
        (entry.buildingId || DEFAULT_BUILDING_ID) === buildingId &&
        String(entry.room || "").trim() === roomNumber && (!month || entry.month === month)
    )
    .sort((a, b) => String(b.month || "").localeCompare(String(a.month || "")));

  if (month) {
    const exactMonthEntry = matchingEntries.find((entry) => entry.month === month);
    if (exactMonthEntry) {
      return exactMonthEntry;
    }
  }

  return matchingEntries[0] || null;
}

function getRoomOccupants(tenants, tenant, buildingId) {
  const roomNumber = String(tenant.room || "").trim();
  return tenants.filter(
    (item) =>
      isActiveTenant(item) &&
      (item.buildingId || DEFAULT_BUILDING_ID) === buildingId &&
      String(item.room || "").trim() === roomNumber
  );
}

function electricityEligibleAtSave(tenant, month) {
  const moveIn = tenant.moveInDate || tenant.joiningDate;
  return isActiveTenant(tenant) && (!moveIn || String(moveIn).slice(0, 7) <= month);
}

function hasLaterOccupancyChanges(tenants, month, includesRoom) {
  const later = value => /^\d{4}-\d{2}/.test(value || "") && String(value).slice(0, 7) > month;
  return tenants.some(tenant =>
    (includesRoom(tenant.lastRoom || tenant.room) && later(tenant.vacateDate)) ||
    (tenant.roomHistory || []).some(event => ["moved", "vacated", "reactivated-assignment"].includes(event.action) &&
      later(event.vacateDate || event.date) && [event.room, event.fromRoom].some(room => room && includesRoom(room)))
  );
}

function getTenantRoomElectricityShare(tenant, tenants, roomElectricity, month, buildingId) {
  const roomEntry = getLatestRoomElectricityEntry(roomElectricity, tenant.room, buildingId, month);
  if (!roomEntry) {
    return 0;
  }

  const occupants = getRoomOccupants(tenants, tenant, buildingId);
  const occupantCount = Math.max(occupants.length, 1);
  return Number((Number(roomEntry.totalBill || 0) / occupantCount).toFixed(2));
}

function getRoomElectricityShareForEntry(tenant, tenants, entry, buildingId) {
  if (!entry) {
    return 0;
  }
  if (Array.isArray(entry.allocations)) {
    return finance.rupees(entry.allocations.find(item => item.id === String(tenant.id))?.amountPaise || 0);
  }

  const participantTenantIds = Array.isArray(entry.participantTenantIds)
    ? entry.participantTenantIds.map((id) => String(id)).filter(Boolean)
    : [];
  if (participantTenantIds.length > 0) {
    if (!participantTenantIds.includes(String(tenant.id))) {
      return 0;
    }
    return finance.rupees(electricity.allocate(finance.legacy(entry.totalBill), participantTenantIds.map(id => ({ id })))
      .find(item => item.id === String(tenant.id))?.amountPaise || 0);
  }

  const roomNumber = String(entry.room || "").trim();
  const occupants = tenants.filter(
    (item) =>
      isActiveTenant(item) &&
      (item.buildingId || DEFAULT_BUILDING_ID) === buildingId &&
      String(item.room || "").trim() === roomNumber
  );
  const occupantCount = Math.max(occupants.length, 1);
  return Number((Number(entry.totalBill || 0) / occupantCount).toFixed(2));
}

function getOccupiedTenantCount(tenants, buildingId) {
  return tenants.filter((tenant) => isActiveTenant(tenant) && (tenant.buildingId || DEFAULT_BUILDING_ID) === buildingId).length;
}

function getOccupiedRoomNumbers(tenants, buildingId) {
  return [
    ...new Set(
      tenants
        .filter((tenant) => isActiveTenant(tenant) && (tenant.buildingId || DEFAULT_BUILDING_ID) === buildingId)
        .map((tenant) => String(tenant.room || "").trim())
        .filter(Boolean)
    )
  ];
}

function getLatestCommonMeterEntries(commonMeterEntries, buildingId, month = "") {
  return commonMeterEntries.filter(
    (entry) =>
      (entry.buildingId || DEFAULT_BUILDING_ID) === buildingId &&
      (!month || entry.month === month)
  );
}

function buildElectricitySnapshot(tenant, tenants, options = {}) {
  const {
    buildingId = DEFAULT_BUILDING_ID,
    month = getCurrentMonth(),
    settings = DEFAULT_SETTINGS,
    roomElectricity = 0,
    commonMeterEntries = []
  } = options;
  const excludedRooms = new Set((settings.commonMeterExclusions?.excludedRooms || []).map((room) => String(room).trim()).filter(Boolean));
  const commonExcludedTenantIds = new Set((settings.commonMeterExclusions?.excludedTenants || []).map((id) => String(id).trim()).filter(Boolean));
  const tenantRoom = String(tenant.room || "").trim();
  const tenantExcludedFromCommonMeter = commonExcludedTenantIds.has(String(tenant.id)) || excludedRooms.has(tenantRoom);
  const eligibleTenants = tenants.filter(
    (item) =>
      isActiveTenant(item) &&
      (item.buildingId || DEFAULT_BUILDING_ID) === buildingId &&
      !commonExcludedTenantIds.has(String(item.id)) &&
      !excludedRooms.has(String(item.room || "").trim())
  );
  const frozenCommon = getLatestCommonMeterEntries(commonMeterEntries, buildingId, month).filter(entry => Array.isArray(entry.allocations));
  const frozenParticipants = frozenCommon.flatMap(entry => entry.participants || []);
  const occupiedTenantCount = frozenCommon.length ? new Set(frozenParticipants.map(item => item.id)).size : eligibleTenants.length;
  const occupiedRooms = [...new Set(eligibleTenants.map((item) => String(item.room || "").trim()).filter(Boolean))];
  const occupiedRoomCount = frozenCommon.length ? new Set(frozenParticipants.map(item => item.room)).size : occupiedRooms.length;
  const roomElectricityAmount = Number(roomElectricity || 0);
  let commonMeterShare = 0;
  const appliedCommonMeters = [];

  {
    const monthlyCommonMeters = frozenCommon;

    monthlyCommonMeters.forEach((entry) => {
      const distributionMethod = entry.distributionMethod || settings.commonMeterDistributionMethod || "occupied-tenants";
      const totalCommonBill = Number(entry.totalBill || 0);
      const allocation = entry.allocations.find(item => item.id === String(tenant.id));
      if (!allocation) return;
      commonMeterShare += allocation.amountPaise;
      appliedCommonMeters.push({
        id: entry.id,
        meterName: entry.meterName,
        totalBill: totalCommonBill,
        distributionMethod,
        amountPaise: allocation.amountPaise,
        participantCount: entry.participants.length
      });
    });
  }

  const roundedRoomElectricity = roundCurrency(roomElectricityAmount);
  const roundedCommonMeterShare = finance.rupees(commonMeterShare);
  const finalElectricity = finance.rupees(finance.legacy(roundedRoomElectricity) + commonMeterShare);

  console.log("Generating frozen electricity snapshot", {
    tenantId: tenant.id,
    room: tenant.room,
    month,
    roomElectricity: roundedRoomElectricity,
    commonMeterShare: roundedCommonMeterShare,
    finalElectricity,
    occupiedTenantCount,
    occupiedRoomCount,
    commonMeterExcludedRooms: [...excludedRooms],
    commonMeterExcludedTenantIds: [...commonExcludedTenantIds],
    tenantExcludedFromCommonMeter
  });

  return {
    roomElectricity: roundedRoomElectricity,
    commonMeterShare: roundedCommonMeterShare,
    finalElectricity,
    calculationMonth: month,
    occupiedTenantCount,
    occupiedRoomCount,
    commonMeterExcludedRooms: [...excludedRooms],
    commonMeterExcludedTenantIds: [...commonExcludedTenantIds],
    commonMeterExcluded: frozenCommon.length ? !frozenParticipants.some(item => item.id === String(tenant.id)) : tenantExcludedFromCommonMeter,
    commonMeterEntries: appliedCommonMeters
  };
}

function getLatestSharedMeterGroupForRoom(sharedMeterGroups, room, buildingId, month = "") {
  const roomNumber = String(room || "").trim();
  const matchingGroups = sharedMeterGroups
    .filter(
      (group) =>
        (group.buildingId || DEFAULT_BUILDING_ID) === buildingId &&
        Array.isArray(group.linkedRooms) &&
        group.linkedRooms.map((item) => String(item).trim()).includes(roomNumber)
    )
    .filter((group) => !month || group.month === month)
    .sort((a, b) => {
      const monthCompare = String(b.month || "").localeCompare(String(a.month || ""));
      if (monthCompare !== 0) {
        return monthCompare;
      }
      return String(b.createdAt || b.id || "").localeCompare(String(a.createdAt || a.id || ""));
    });

  return matchingGroups[0] || null;
}

function getSharedMeterElectricityShareForTenant(tenant, tenants, sharedMeterGroups, buildingId, month = "") {
  const group = getLatestSharedMeterGroupForRoom(sharedMeterGroups, tenant.room, buildingId, month);
  if (!group) {
    return 0;
  }

  const linkedRooms = Array.isArray(group.linkedRooms)
    ? group.linkedRooms.map((room) => String(room).trim()).filter(Boolean)
    : [];
  const roomCount = Math.max(linkedRooms.length, 1);
  const roomShare = Number(group.totalBill || 0) / roomCount;
  const occupants = getRoomOccupants(tenants, tenant, buildingId);
  const occupantCount = Math.max(occupants.length, 1);
  return Number((roomShare / occupantCount).toFixed(2));
}

function isInvoiceLockedFromAutomaticUpdates(invoice) {
  if (!invoice || typeof invoice !== "object") {
    return false;
  }

  return invoice.locked === true || invoice.finalized === true || invoice.paymentStatus === "Paid" || Number(invoice.paidAmount || 0) > 0;
}

function applyRoomElectricityToExistingInvoices(data, entry, buildingId) {
  const roomNumber = String(entry.room || "").trim();
  const roomTenants = data.tenants.filter(
    (tenant) =>
      isActiveTenant(tenant) &&
      (tenant.buildingId || DEFAULT_BUILDING_ID) === buildingId &&
      String(tenant.room || "").trim() === roomNumber
  );

  if (roomTenants.length === 0) {
    return [];
  }

  const updatedInvoices = [];
  roomTenants.forEach((tenant) => {
    const invoice = data.invoices.find(
      (item) =>
        item.tenantId === tenant.id &&
        item.billingMonth === entry.month &&
        (item.buildingId || DEFAULT_BUILDING_ID) === buildingId
    );

    if (!invoice) {
      return;
    }

    console.log("Invoice locked from regeneration", {
      invoiceId: invoice.id,
      tenantId: invoice.tenantId,
      billingMonth: invoice.billingMonth,
      reason: "room electricity update skipped for existing invoice snapshot"
    });
    return;
  });

  return updatedInvoices;
}

function getTenantMonthlyRent(tenant) {
  return Number(tenant.monthlyRent || 0);
}

function buildMonthlyInvoice(tenant, month, buildingId, settings = DEFAULT_SETTINGS, electricityBillOverride = null) {
  const rentAmount = getTenantMonthlyRent(tenant);
  const electricitySnapshot =
    electricityBillOverride && typeof electricityBillOverride === "object"
      ? electricityBillOverride
      : {
          roomElectricity: settings.electricityBillingEnabled === false
            ? 0
            : electricityBillOverride !== null
              ? Number(electricityBillOverride || 0)
              : getTenantElectricityCharges(tenant),
          commonMeterShare: 0,
          calculationMonth: month,
          occupiedTenantCount: 0,
          occupiedRoomCount: 0,
          commonMeterEntries: []
        };
  const electricityBill = roundCurrency(
    electricitySnapshot.finalElectricity ?? Number(electricitySnapshot.roomElectricity || 0) + Number(electricitySnapshot.commonMeterShare || 0)
  );
  const previousDue = 0;
  const adjustmentAmount = 0;
  const billingCycleDate = clampBillingCycleDate(tenant.billingCycleDate) || getBillingCycleDefault(tenant.dueDate);
  const totalPayable = finance.rupees([rentAmount, electricityBill, previousDue, adjustmentAmount]
    .reduce((sum, amount) => sum + finance.legacy(amount), 0));
  console.log("Saving immutable invoice snapshot", {
    tenantId: tenant.id,
    billingMonth: month,
    roomRent: rentAmount,
    roomElectricity: electricitySnapshot.roomElectricity,
    commonMeterShare: electricitySnapshot.commonMeterShare,
    finalElectricity: electricityBill,
    finalInvoiceAmount: totalPayable
  });
  console.log("Frozen electricity values stored", {
    roomElectricity: electricitySnapshot.roomElectricity,
    commonMeterShare: electricitySnapshot.commonMeterShare,
    finalElectricity: electricityBill
  });

  return {
    id: `${buildingId}-${tenant.id}-${month}`,
    buildingId,
    tenantId: tenant.id,
    tenantName: tenant.name,
    phone: tenant.phone,
    room: tenant.room,
    roomRent: rentAmount,
    rentAmount,
    roomElectricity: roundCurrency(electricitySnapshot.roomElectricity || 0),
    commonMeterShare: roundCurrency(electricitySnapshot.commonMeterShare || 0),
    finalElectricity: electricityBill,
    calculationMonth: electricitySnapshot.calculationMonth || month,
    occupiedTenantCount: Number(electricitySnapshot.occupiedTenantCount || 0),
    occupiedRoomCount: Number(electricitySnapshot.occupiedRoomCount || 0),
    commonMeterExcludedRooms: Array.isArray(electricitySnapshot.commonMeterExcludedRooms) ? electricitySnapshot.commonMeterExcludedRooms : [],
    commonMeterExcludedTenantIds: Array.isArray(electricitySnapshot.commonMeterExcludedTenantIds) ? electricitySnapshot.commonMeterExcludedTenantIds : [],
    commonMeterExcluded: electricitySnapshot.commonMeterExcluded === true,
    commonMeterEntries: Array.isArray(electricitySnapshot.commonMeterEntries) ? electricitySnapshot.commonMeterEntries : [],
    electricityBill,
    previousDue,
    adjustmentAmount,
    totalAmount: totalPayable,
    finalInvoiceAmount: totalPayable,
    totalPayable,
    paidAmount: 0,
    remainingAmount: totalPayable,
    dueDate: buildInvoiceDueDate(month, billingCycleDate),
    billingMonth: month,
    paymentStatus: "Unpaid",
    paymentDate: "",
    payments: [],
    invoiceReminderEnabled: tenant.invoiceReminderEnabled !== false,
    finalized: true,
    locked: false,
    createdAt: getTodayDate()
  };
}

function validateElectricityEntry(data = {}) {
  const month = data.month === undefined || data.month === "" ? getCurrentMonth() : data.month;
  if (!electricity.validMonth(month) || month > getCurrentMonth()) return { error: "Enter a valid billing month that is not in the future." };
  try {
    return { entry: { id: require("node:crypto").randomUUID(), month, ...electricity.calculate(
      data.previousMeterReading ?? data.previousReading, data.currentMeterReading ?? data.currentReading,
      data.ratePerUnit ?? data.rate
    ) } };
  } catch (error) {
    return { error: error.message };
  }
}


function validateRoomElectricityEntry(data) {
  const roomValue = data && data.room !== undefined ? data.room : data && data.roomNumber;
  const room = roomValue !== undefined && roomValue !== null ? String(roomValue).trim() : "";

  if (!room) {
    return { error: "Room number is required." };
  }

  let validation;
  if (data.meterReplacement === true) {
    const month = data.month || getCurrentMonth();
    if (!electricity.validMonth(month) || month > getCurrentMonth()) return { error: "Enter a valid billing month." };
    try {
      validation = { entry: { id: require("node:crypto").randomUUID(), month, ...electricity.replacement(
        data.previousMeterReading ?? data.previousReading, data.oldMeterClosing, data.newMeterOpening,
        data.currentMeterReading ?? data.currentReading, data.ratePerUnit ?? data.rate, data.replacementReason
      ) } };
    } catch (error) { return { error: error.message }; }
  } else validation = validateElectricityEntry(data);
  if (validation.error) {
    return validation;
  }

  return {
    entry: {
      ...validation.entry,
      room,
      participantTenantIds: Array.isArray(data && data.participantTenantIds)
        ? data.participantTenantIds.map((id) => String(id).trim()).filter(Boolean)
        : []
    }
  };
}

function validateSharedMeterGroup(data) {
  const groupName = String(data.groupName || "").trim();
  const meterNumber = String(data.meterNumber || "").trim();
  const linkedRooms = Array.isArray(data.linkedRooms)
    ? data.linkedRooms.map((room) => String(room).trim()).filter(Boolean)
    : [];
  const splitType = data.splitType === "equal-room" ? "equal-room" : "equal-room";

  if (!groupName) {
    return { error: "Group name is required." };
  }
  if (!meterNumber) {
    return { error: "Meter number is required." };
  }
  if (linkedRooms.length === 0) {
    return { error: "Select at least one linked room." };
  }

  const validation = validateElectricityEntry(data);
  if (validation.error) {
    return validation;
  }

  return {
    group: {
      groupName,
      meterNumber,
      linkedRooms: [...new Set(linkedRooms)],
      splitType,
      ...validation.entry
    }
  };
}

function validateCommonMeterEntry(data, settings = DEFAULT_SETTINGS) {
  const meterName = String(data.meterName || "").trim();
  const distributionMethod =
    data.distributionMethod === "occupied-rooms" || data.distributionMethod === "occupied-tenants"
      ? data.distributionMethod
      : settings.commonMeterDistributionMethod || "occupied-tenants";

  if (!meterName) {
    return { error: "Meter name is required." };
  }

  const validation = validateElectricityEntry(data);
  if (validation.error) {
    return validation;
  }

  return {
    entry: {
      ...validation.entry,
      meterName,
      distributionMethod
    }
  };
}

function normalizeElectricityEntries(tenant) {
  if (Array.isArray(tenant.electricity)) {
    return tenant.electricity;
  }

  if (
    tenant.previousMeterReading !== undefined &&
    tenant.currentMeterReading !== undefined &&
    tenant.ratePerUnit !== undefined
  ) {
    const unitsUsed = Number(tenant.unitsUsed ?? tenant.currentMeterReading - tenant.previousMeterReading);
    const totalBill = Number(tenant.electricityBill ?? unitsUsed * tenant.ratePerUnit);

    return [
      {
        id: `${tenant.id || Date.now()}-electricity`,
        month: tenant.electricityMonth || getCurrentMonth(),
        previousReading: Number(tenant.previousMeterReading || 0),
        currentReading: Number(tenant.currentMeterReading || 0),
        unitsUsed,
        rate: Number(tenant.ratePerUnit || 0),
        totalBill
      }
    ];
  }

  return [];
}

function totalElectricityBill(tenant) {
  return normalizeElectricityEntries(tenant).reduce((sum, entry) => sum + Number(entry.totalBill || 0), 0);
}

function getScopedData(data, settings, buildingId) {
  const useAllBuildings = settings.dashboardScope === "all";

  return {
    tenants: (useAllBuildings ? data.tenants : filterByBuilding(data.tenants, buildingId)).filter(isActiveTenant),
    staff: useAllBuildings ? data.staff : filterByBuilding(data.staff, buildingId),
    rationInventory: useAllBuildings ? data.rationInventory : filterByBuilding(data.rationInventory, buildingId),
    expenses: useAllBuildings ? data.expenses : filterByBuilding(data.expenses, buildingId),
    invoices: useAllBuildings ? data.invoices : filterByBuilding(data.invoices, buildingId),
    roomElectricity: useAllBuildings ? data.roomElectricity : filterByBuilding(data.roomElectricity, buildingId),
    sharedMeterGroups: useAllBuildings ? data.sharedMeterGroups : filterByBuilding(data.sharedMeterGroups, buildingId),
    commonMeterEntries: useAllBuildings ? data.commonMeterEntries : filterByBuilding(data.commonMeterEntries, buildingId),
    rooms: useAllBuildings ? data.rooms : filterByBuilding(data.rooms, buildingId)
  };
}

function isActiveExpense(expense) {
  return expense && expense.deleted !== true && !expense.deletedAt;
}

function parseLocalDate(dateText) {
  if (!dateText) {
    return null;
  }

  const date = new Date(`${dateText}T00:00:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatLocalDate(date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(date);
}

function getExpenseDateRange(query = {}) {
  const today = parseLocalDate(getTodayDate());
  const filter = query.filter || "all-time";

  if (filter === "all-time") {
    return { filter, start: null, end: null, startDate: "", endDate: "" };
  }

  let start = new Date(today.getFullYear(), today.getMonth(), 1);
  let end = new Date(today.getFullYear(), today.getMonth() + 1, 0);

  if (filter === "today") {
    start = new Date(today);
    end = new Date(today);
  } else if (filter === "this-week") {
    const day = today.getDay();
    const mondayOffset = day === 0 ? -6 : 1 - day;
    start = new Date(today);
    start.setDate(today.getDate() + mondayOffset);
    end = new Date(start);
    end.setDate(start.getDate() + 6);
  } else if (filter === "this-year") {
    start = new Date(today.getFullYear(), 0, 1);
    end = new Date(today.getFullYear(), 11, 31);
  } else if (filter === "custom") {
    start = parseLocalDate(query.startDate) || start;
    end = parseLocalDate(query.endDate) || end;
  }

  start.setHours(0, 0, 0, 0);
  end.setHours(23, 59, 59, 999);
  return { filter, start, end, startDate: formatLocalDate(start), endDate: formatLocalDate(end) };
}

function isDateInRange(dateText, range) {
  if (!range || (!range.start && !range.end)) {
    return true;
  }

  const date = parseLocalDate(dateText);
  if (!date) {
    return false;
  }

  return date >= range.start && date <= range.end;
}

function filterExpensesForRequest(expenses, buildingId, query = {}) {
  const range = getExpenseDateRange(query);
  return filterByBuilding(expenses, buildingId)
    .filter(isActiveExpense)
    .filter((expense) => isDateInRange(expense.date, range))
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
}

function getInvoiceIncomeInRange(invoices, range) {
  return finance.rupees(invoices.reduce((sum, invoice) => {
    normalizeInvoiceRecord(invoice);
    const payments = Array.isArray(invoice.payments) ? invoice.payments : [];
    const paymentIncome = payments.reduce((paymentSum, payment) => {
      if (!payment || payment.nonCash || payment.status === "Reversed" || payment.type === "reversal") {
        return paymentSum;
      }

      if (!isDateInRange(payment.date, range)) {
        return paymentSum;
      }

      return paymentSum + Math.max(finance.legacy(payment.amount), 0);
    }, 0);

    const frozen = finance.snapshot(invoice);
    const hasHistoricalTransaction = Array.isArray(frozen.payments) && frozen.payments.some(Boolean);
    const legacyCash = !hasHistoricalTransaction && frozen.paidAmount != null && isDateInRange(frozen.paymentDate, range)
      ? finance.legacy(frozen.paidAmount) : 0;
    return sum + paymentIncome + legacyCash;
  }, 0));
}

function getInvoicePendingInRange(invoices, range) {
  return finance.rupees(invoices.reduce((sum, invoice) => {
    normalizeInvoiceRecord(invoice);
    const dateKey = invoice.dueDate || `${invoice.billingMonth || ""}-01`;
    if (!isDateInRange(dateKey, range)) {
      return sum;
    }

    return sum + finance.legacy(getInvoiceRemainingAmount(invoice));
  }, 0));
}

function buildExpenseDashboard(data, buildingId, query = {}) {
  const range = getExpenseDateRange(query);
  const expenses = filterByBuilding(data.expenses, buildingId).filter(isActiveExpense);
  const invoices = filterByBuilding(data.invoices, buildingId);
  const filteredExpenses = expenses.filter((expense) => isDateInRange(expense.date, range));
  const totalExpenses = sumMoney(filteredExpenses.filter(payroll.isCash), expense => expense.amount);
  const totalIncome = getInvoiceIncomeInRange(invoices, range);
  const pendingCollection = getInvoicePendingInRange(invoices, range);

  return {
    range: {
      filter: range.filter,
      startDate: range.startDate,
      endDate: range.endDate
    },
    totalIncome,
    totalExpenses,
    reportingBasis: "cash",
    legacyPayrollUnlinked: payroll.legacyUnlinked(filterByBuilding(data.staff, buildingId), date => !date || isDateInRange(date, range)),
    unlinkedSalaryExpenses: filteredExpenses.filter(expense => expense.category === "Staff Salary" && payroll.isAccrualExpense(expense)).length,
    estimatedProfit: finance.rupees(finance.legacy(totalIncome) - finance.legacy(totalExpenses)),
    pendingCollection
  };
}

async function createExpenseRecord(req, res) {
  try {
    const data = await readData();
    const buildingId = getBuildingId(req);
    const title = String(req.body.title || "").trim();
    const category = String(req.body.category || "").trim();
    const amount = Number(req.body.amount);
    const date = String(req.body.date || "").trim();
    const paymentMode = String(req.body.paymentMode || "").trim();
    const notes = String(req.body.notes || "").trim();

    if (!title || !category || !date || !paymentMode || Number.isNaN(amount) || amount <= 0) {
      return res.status(400).json({ success: false, message: "Please fill all required expense details." });
    }

    const createdDate = getTodayDate();
    const createdTime = getCurrentTime();
    const expense = {
      id: Date.now().toString(),
      buildingId,
      title,
      category,
      amount,
      date,
      paymentMode,
      notes,
      createdDate,
      createdTime,
      createdAt: createdDate
    };

    data.expenses.push(expense);
    await writeData(data);
    return res.status(201).json({ success: true, expense, dashboard: buildExpenseDashboard(data, buildingId, req.query) });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Could not save expense." });
  }
}

function buildRoomAnalytics(rooms = [], tenants = [], invoices = []) {
  const actualRooms = rooms
    .map((room) => getRoomWithOccupancy(room, tenants))
    .sort((a, b) => String(a.roomNumber || "").localeCompare(String(b.roomNumber || ""), undefined, { numeric: true }));

  const roomCards = actualRooms.map((room) => {
    const roomTenants = tenants.filter(
      (tenant) =>
        (tenant.buildingId || DEFAULT_BUILDING_ID) === (room.buildingId || DEFAULT_BUILDING_ID) &&
        String(tenant.room || "").trim() === String(room.roomNumber || "").trim()
    );
    const paymentStatuses = roomTenants.map((tenant) => getTenantInvoiceState(tenant, invoices, room.buildingId || DEFAULT_BUILDING_ID).status);
    const hasPendingPayment = paymentStatuses.some((status) => status === "Unpaid" || status === "Partial");
    const capacity = Number(room.totalBedCapacity || 0);
    const occupiedBeds = Number(room.occupiedBeds || 0);
    const occupancyStatus =
      occupiedBeds <= 0
        ? "vacant"
        : occupiedBeds >= capacity
          ? "full"
          : "partial";

    return {
      roomNumber: room.roomNumber,
      room: room.roomNumber,
      roomType: room.roomType || "Room",
      capacity,
      occupiedBeds,
      vacantBeds: Number(room.vacantBeds || 0),
      status: occupancyStatus,
      paymentStatus: hasPendingPayment ? "pending" : roomTenants.length > 0 ? "paid" : "none",
      tenantCount: roomTenants.length,
      tenantNames: roomTenants.map((tenant) => tenant.name || "Tenant")
    };
  });

  const totalRooms = roomCards.length;
  const fullRooms = roomCards.filter((room) => room.status === "full").length;
  const partialRooms = roomCards.filter((room) => room.status === "partial").length;
  const vacantRooms = roomCards.filter((room) => room.status === "vacant").length;
  const occupiedRooms = fullRooms + partialRooms;
  const occupancyPercentage = totalRooms > 0 ? Math.floor((occupiedRooms / totalRooms) * 100) : 0;

  return {
    occupancyPercentage,
    occupiedRooms,
    totalRooms,
    fullRooms,
    partialRooms,
    vacantRooms,
    rooms: roomCards
  };
}

function getInvoiceMonthKey(invoice) {
  return String(invoice.billingMonth || invoice.month || invoice.createdAt || "").slice(0, 7) || getCurrentMonth();
}

function buildRevenueAnalytics(invoices, expenses, staff = []) {
  const monthMap = new Map();
  const ensureMonth = (month) => {
    if (!monthMap.has(month)) {
      monthMap.set(month, { month, rentCollected: 0, pendingRent: 0, expenses: 0, estimatedProfit: 0 });
    }
    return monthMap.get(month);
  };

  invoices.forEach((invoice) => {
    const monthData = ensureMonth(getInvoiceMonthKey(invoice));
    monthData.rentCollected += finance.legacy(invoice.cashPaidAmount ?? invoice.paidAmount);
    monthData.pendingRent += finance.legacy(getInvoiceRemainingAmount(invoice));
  });

  expenses.filter(isActiveExpense).filter(payroll.isAccrualExpense).forEach((expense) => {
    const month = String(expense.date || expense.createdAt || "").slice(0, 7) || getCurrentMonth();
    ensureMonth(month).expenses += finance.legacy(expense.amount || expense.cost);
  });
  const currentMonth = getTodayDate().slice(0, 7);
  if (staff.length) ensureMonth(currentMonth).expenses += finance.legacy(payroll.summarize(staff, currentMonth).totalSalaryExpense);
  for (const member of staff) {
    for (const entry of Object.values(member.payroll || {})) {
      if (entry.month !== currentMonth) ensureMonth(entry.month).expenses += entry.grossPaise;
    }
  }

  if (monthMap.size === 0) {
    ensureMonth(getCurrentMonth());
  }

  return Array.from(monthMap.values())
    .sort((a, b) => a.month.localeCompare(b.month))
    .slice(-6)
    .map((monthData) => ({
      ...monthData,
      rentCollected: finance.rupees(monthData.rentCollected),
      pendingRent: finance.rupees(monthData.pendingRent),
      expenses: finance.rupees(monthData.expenses),
      estimatedProfit: finance.rupees(monthData.rentCollected - monthData.expenses)
    }));
}

function buildPaymentBreakdown(invoiceStates) {
  return invoiceStates.reduce(
    (summary, state) => {
      if (state.status === "Paid") {
        summary.paid += 1;
      } else if (state.status === "Partial") {
        summary.partial += 1;
      } else if (state.status === "Unpaid") {
        summary.pending += 1;
      } else {
        summary.awaitingInvoice += 1;
      }
      return summary;
    },
    { paid: 0, partial: 0, pending: 0, awaitingInvoice: 0 }
  );
}

function buildElectricityInsights(roomElectricity) {
  const roomTotals = new Map();
  roomElectricity.forEach((entry) => {
    const roomNumber = String(entry.room || entry.roomNumber || "").trim();
    if (!roomNumber) {
      return;
    }
    const current = roomTotals.get(roomNumber) || { room: roomNumber, units: 0, amount: 0 };
    current.units += Number(entry.unitsUsed || 0);
    current.amount += Number(entry.totalBill || 0);
    roomTotals.set(roomNumber, current);
  });

  const rooms = Array.from(roomTotals.values()).sort((a, b) => b.units - a.units);
  const totalBilled = rooms.reduce((sum, room) => sum + room.amount, 0);

  return {
    totalBilled,
    highestUsageRoom: rooms[0] || null,
    lowestUsageRoom: rooms.length > 0 ? rooms.slice().sort((a, b) => a.units - b.units)[0] : null
  };
}

function buildBuildingPerformance(data, buildings) {
  return buildings.map((building) => {
    const buildingId = building.id || DEFAULT_BUILDING_ID;
    const tenants = filterByBuilding(data.tenants, buildingId).filter(isActiveTenant);
    const rooms = filterByBuilding(data.rooms, buildingId);
    const invoices = filterByBuilding(data.invoices, buildingId);
    const occupancy = buildRoomAnalytics(rooms, tenants, invoices);
    const revenue = invoices.reduce((sum, invoice) => sum + Number(invoice.paidAmount || 0), 0);
    const pending = invoices.reduce((sum, invoice) => sum + getInvoiceRemainingAmount(invoice), 0);

    return {
      buildingId,
      name: building.name || "Building",
      occupancyPercentage: occupancy.occupancyPercentage,
      occupiedRooms: occupancy.occupiedRooms,
      totalRooms: occupancy.totalRooms,
      revenue,
      pending
    };
  });
}

function buildVisualAnalytics(data, settings, buildingId, buildings = []) {
  const scopedData = getScopedData(data, settings, buildingId);
  const tenants = scopedData.tenants;
  const staffList = scopedData.staff;
  const rationInventory = scopedData.rationInventory;
  const expenses = scopedData.expenses;
  const invoices = scopedData.invoices;
  const roomAnalytics = buildRoomAnalytics(scopedData.rooms, tenants, invoices);
  const invoiceStates = tenants.map((tenant) =>
    getTenantInvoiceState(tenant, invoices, settings.dashboardScope === "all" ? "" : buildingId)
  );
  const rentCollected = sumMoney(invoiceStates, state => state.paidAmount);
  const pendingRent = sumMoney(invoiceStates, state => state.remainingAmount);
    const commonMeterExpense = settings.commonMeterBillingEnabled === true
      ? scopedData.commonMeterEntries.reduce((sum, entry) => sum + Number(entry.totalBill || 0), 0)
      : 0;
    const electricityExpense = settings.electricityBillingEnabled === false
      ? 0
      : settings.electricityTrackingMode === "tenant"
        ? tenants.reduce((sum, tenant) => sum + totalElectricityBill(tenant), 0) + commonMeterExpense
        : settings.electricityBillingType === "shared-meter-groups"
          ? scopedData.sharedMeterGroups.reduce((sum, group) => sum + Number(group.totalBill || 0), 0) + commonMeterExpense
          : scopedData.roomElectricity.reduce((sum, entry) => sum + Number(entry.totalBill || 0), 0) + commonMeterExpense;
  const staffExpense = payroll.summarize(staffList, getTodayDate().slice(0, 7)).totalSalaryExpense;
  const rationExpense = rationInventory
    .filter((item) => item.location === "purchase")
    .reduce((sum, item) => sum + Number(item.cost || 0), 0);
  const operationalExpense = sumMoney(expenses.filter(isActiveExpense).filter(payroll.isAccrualExpense), expense => expense.amount || expense.cost);
  const unpaidTenants = tenants.filter((tenant, index) => ["Unpaid", "Partial"].includes(invoiceStates[index].status));
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const overdueTenants = unpaidTenants.filter((tenant) => {
    if (!tenant.dueDate) {
      return false;
    }
    const dueDate = new Date(tenant.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today;
  });
  const lowStockItems = rationInventory.filter(
    (item) => Number(item.currentQuantity || 0) < Number(item.minimumRequiredQuantity || 0)
  );

  return {
    scope: settings.dashboardScope,
    occupancy: roomAnalytics,
    revenue: buildRevenueAnalytics(invoices, expenses, staffList),
    paymentStatus: buildPaymentBreakdown(invoiceStates),
    electricityInsights: buildElectricityInsights(scopedData.roomElectricity),
    buildingPerformance: buildBuildingPerformance(data, buildings),
    rent: {
      collected: rentCollected,
      pending: pendingRent
    },
    expenses: {
      staff: staffExpense,
      ration: rationExpense,
      electricity: electricityExpense,
      operational: operationalExpense
    },
    alerts: {
      unpaidTenants: unpaidTenants.map((tenant) => ({
        id: tenant.id,
        name: tenant.name,
        room: tenant.room,
        rent: getTenantMonthlyRent(tenant),
        dueDate: tenant.dueDate || ""
      })),
      lowRationStock: lowStockItems.map((item) => ({
        id: item.id,
        itemName: item.itemName,
        currentQuantity: Number(item.currentQuantity || 0),
        minimumRequiredQuantity: Number(item.minimumRequiredQuantity || 0),
        unit: item.unit || ""
      })),
      overduePayments: overdueTenants.map((tenant) => ({
        id: tenant.id,
        name: tenant.name,
        room: tenant.room,
        dueDate: tenant.dueDate || "",
        rent: getTenantMonthlyRent(tenant)
      }))
    }
  };
}

function createNoteEntry(text, buildingId = DEFAULT_BUILDING_ID) {
  const noteText = String(text || "").trim();

  if (!noteText) {
    return { error: "Note text is required." };
  }

  const now = new Date();
  const date = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);
  const time = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit"
  }).format(now);

  return {
    note: {
      id: Date.now().toString(),
      text: noteText,
      date,
      time,
      buildingId
    }
  };
}

function validateCleanTenantData(data) {
  console.log("[tenant validation] body", data);
  console.log("Before backend save:", data && data.monthlyRent);
  console.log("Rent entered:", data && data.monthlyRent);
  const name = data && data.name !== undefined && data.name !== null ? String(data.name).trim() : "";
  const phone = data && data.phone !== undefined && data.phone !== null ? String(data.phone).trim() : "";
  const room = data && data.room !== undefined && data.room !== null ? String(data.room).trim() : "";
  const bed = data && data.bed !== undefined && data.bed !== null ? String(data.bed).trim() : "";
  const roomType = data && data.roomType !== undefined && data.roomType !== null ? String(data.roomType).trim() : "";
  const bedCapacity = data && data.bedCapacity !== undefined && data.bedCapacity !== null ? String(data.bedCapacity).trim() : "";
  const monthlyRent = data && data.monthlyRent !== undefined && data.monthlyRent !== null ? String(data.monthlyRent).trim() : "";
  const dueDate = data && data.dueDate !== undefined && data.dueDate !== null ? String(data.dueDate).trim() : "";
  const billingCycleDate =
    data && data.billingCycleDate !== undefined && data.billingCycleDate !== null
      ? String(data.billingCycleDate).trim()
      : "";

  if (!name) {
    console.log("Validation failed:", "name");
    return { error: "Please fill Name." };
  }

  if (!phone) {
    console.log("Validation failed:", "phone");
    return { error: "Please fill Phone Number." };
  }

  if (!room) {
    console.log("Validation failed:", "room");
    return { error: "Please fill Room Number." };
  }

  if (!bed) {
    console.log("Validation failed:", "bed");
    return { error: "Please select a bed." };
  }

  if (!roomType) {
    console.log("Validation failed:", "roomType");
    return { error: "Please fill Room Type." };
  }

  if (!bedCapacity) {
    console.log("Validation failed:", "bedCapacity");
    return { error: "Please fill Bed Capacity." };
  }

  if (!monthlyRent) {
    console.log("Validation failed:", "monthlyRent");
    return { error: "Please fill Monthly Rent." };
  }

  if (!dueDate) {
    console.log("Validation failed:", "dueDate");
    return { error: "Please fill Due Date." };
  }

  if (!billingCycleDate) {
    console.log("Validation failed:", "billingCycleDate");
    return { error: "Please fill Billing Cycle Date." };
  }

  const validRoomTypes = ["Single Sharing", "Double Sharing", "Triple Sharing", "Four Sharing", "Custom"];
  if (!validRoomTypes.includes(roomType)) {
    return { error: "Room type is invalid." };
  }

  const capacity = Number(bedCapacity);
  if (!Number.isInteger(capacity) || capacity <= 0) {
    return { error: "Bed capacity must be a positive whole number." };
  }

  if (roomType !== "Custom" && capacity < getRoomTypeDefaultCapacity(roomType)) {
    return { error: `${roomType} requires capacity of at least ${getRoomTypeDefaultCapacity(roomType)}.` };
  }

  const rentAmount = Number(monthlyRent);
  if (Number.isNaN(rentAmount) || rentAmount <= 0) {
    return { error: "Rent amount must be a positive number." };
  }
  console.log("Rent stored:", rentAmount);

  const billingDay = clampBillingCycleDate(billingCycleDate);
  if (!billingDay) {
    return { error: "Billing cycle date must be between 1 and 31." };
  }

  return {
    tenantData: {
      name,
      phone,
      room,
      bed,
      bedNumber: bed,
      roomType,
      bedCapacity: capacity,
      monthlyRent: rentAmount,
      dueDate,
      billingCycleDate: billingDay
    }
  };
}

function validateRoomData(data) {
  const roomNumber = data && data.roomNumber !== undefined && data.roomNumber !== null
    ? String(data.roomNumber).trim()
    : "";
  const roomType = data && data.roomType !== undefined && data.roomType !== null
    ? String(data.roomType).trim()
    : "";
  const totalBedCapacity = data && data.totalBedCapacity !== undefined && data.totalBedCapacity !== null
    ? String(data.totalBedCapacity).trim()
    : "";
  const monthlyRent = data && data.monthlyRent !== undefined && data.monthlyRent !== null
    ? String(data.monthlyRent).trim()
    : "";
  const electricityLinked = data && data.electricityLinked !== undefined ? data.electricityLinked !== false : true;

  if (!roomNumber) {
    return { error: "Please fill Room Number." };
  }

  const validRoomTypes = ["Single Sharing", "Double Sharing", "Triple Sharing", "Four Sharing", "Custom"];
  if (!validRoomTypes.includes(roomType)) {
    return { error: "Room type is invalid." };
  }

  const capacity = Number(totalBedCapacity);
  if (!Number.isInteger(capacity) || capacity <= 0) {
    return { error: "Total bed capacity must be a positive whole number." };
  }

  const rentAmount = Number(monthlyRent);
  if (Number.isNaN(rentAmount) || rentAmount < 0) {
    return { error: "Monthly rent must be zero or more." };
  }

  return {
    roomData: {
      roomNumber,
      roomType,
      totalBedCapacity: capacity,
      monthlyRent: rentAmount,
      electricityLinked
    }
  };
}

function validateStaffData(data) {
  const {
    staffName,
    role,
    phone,
    joiningDate,
    monthlySalary,
    advanceTaken,
    paymentStatus,
    paymentDate
  } = data;

  const hasValue = (value) => value !== undefined && value !== null && value !== "";

  if (!staffName || !role || !phone || !joiningDate || !hasValue(monthlySalary) || !hasValue(advanceTaken) || !paymentStatus) {
    return { error: "All required staff fields must be filled." };
  }

  if (!["Paid", "Pending"].includes(paymentStatus)) {
    return { error: "Payment status must be Paid or Pending." };
  }

  const salaryAmount = finance.paise(monthlySalary);
  const advanceAmount = finance.paise(advanceTaken);

  if (Number.isNaN(salaryAmount) || salaryAmount < 0) {
    return { error: "Monthly salary must be zero or more, with at most two decimal places." };
  }

  if (Number.isNaN(advanceAmount) || advanceAmount < 0) {
    return { error: "Advance taken must be zero or more, with at most two decimal places." };
  }

  if (advanceAmount > salaryAmount) {
    return { error: "Advance taken cannot exceed monthly salary." };
  }

  return {
    staffData: {
      staffName,
      role,
      phone,
      joiningDate,
      monthlySalary: finance.rupees(salaryAmount),
      advanceTaken: finance.rupees(advanceAmount),
      finalPayableSalary: finance.rupees(salaryAmount - advanceAmount),
      paymentStatus,
      paymentDate: paymentDate || ""
    }
  };
}

function validateRationData(data) {
  const {
    itemName,
    category,
    quantity,
    unit,
    cost,
    minimumRequiredQuantity,
    currentQuantity,
    purchaseStatus,
    location
  } = data;

  const hasValue = (value) => value !== undefined && value !== null && value !== "";

  if (!itemName || !category || !hasValue(quantity) || !unit || !hasValue(cost) || !hasValue(minimumRequiredQuantity) || !hasValue(currentQuantity) || !purchaseStatus) {
    return { error: "All ration item fields must be filled." };
  }

  const totalQuantity = Number(quantity);
  const itemCost = Number(cost);
  const minQuantity = Number(minimumRequiredQuantity);
  const availableQuantity = Number(currentQuantity);

  if (Number.isNaN(totalQuantity) || totalQuantity < 0) {
    return { error: "Quantity must be zero or more." };
  }

  if (Number.isNaN(itemCost) || itemCost < 0) {
    return { error: "Cost must be zero or more." };
  }

  if (Number.isNaN(minQuantity) || minQuantity < 0) {
    return { error: "Minimum required quantity must be zero or more." };
  }

  if (Number.isNaN(availableQuantity) || availableQuantity < 0) {
    return { error: "Current quantity must be zero or more." };
  }

  return {
    rationData: {
      itemName,
      category,
      quantity: totalQuantity,
      unit,
      cost: itemCost,
      minimumRequiredQuantity: minQuantity,
      currentQuantity: availableQuantity,
      purchaseStatus,
      location: location === "storage" ? "storage" : "purchase"
    }
  };
}

app.get("/api/buildings", async (req, res) => {
  try {
    const buildings = await readBuildings();
    res.set("Cache-Control", "no-store");
    res.json(buildings);
  } catch (error) {
    res.status(500).json({ message: "Could not load buildings." });
  }
});

app.post("/api/buildings", async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();

    if (!name) {
      return res.status(400).json({ message: "Building name is required." });
    }

    const buildings = await readBuildings();
    const newBuilding = {
      id: `building-${Date.now()}`,
      name,
      ...normalizeBuildingDetails(req.body || {}),
      createdAt: getTodayDate()
    };

    buildings.push(newBuilding);
    await writeBuildings(buildings);
    const savedBuildings = await readBuildings();
    res.status(201).json({
      building: newBuilding,
      buildings: savedBuildings
    });
  } catch (error) {
    res.status(500).json({ message: "Could not save building." });
  }
});

app.put("/api/buildings/:id", async (req, res) => {
  try {
    const buildingId = String(req.params.id || "").trim();
    const name = String(req.body.name || "").trim();

    if (!name) {
      return res.status(400).json({ success: false, message: "Building name is required." });
    }

    const buildings = await readBuildings();
    const index = buildings.findIndex((building) => building.id === buildingId);
    if (index === -1) {
      return res.status(404).json({ success: false, message: "Building not found." });
    }

    buildings[index] = {
      ...buildings[index],
      name,
      ...normalizeBuildingDetails(req.body || {})
    };

    await writeBuildings(buildings);
    const savedBuildings = await readBuildings();
    res.json({
      success: true,
      building: savedBuildings.find((building) => building.id === buildingId),
      buildings: savedBuildings
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not update building." });
  }
});

app.delete("/api/buildings/:id", async (req, res) => {
  try {
    const buildingId = String(req.params.id || "").trim();
    if (buildingId === DEFAULT_BUILDING_ID) {
      return res.status(400).json({ success: false, message: "Default Building cannot be deleted. Rename it instead." });
    }

    const buildings = await readBuildings();
    const building = buildings.find((item) => item.id === buildingId);
    if (!building) {
      return res.status(404).json({ success: false, message: "Building not found." });
    }

    const data = await readData();
    const activeTenantCount = data.tenants.filter(
      (tenant) => (tenant.buildingId || DEFAULT_BUILDING_ID) === buildingId && isActiveTenant(tenant)
    ).length;
    const force = req.query.force === "true" || req.body?.force === true;

    if (activeTenantCount > 0 && !force) {
      return res.status(409).json({
        success: false,
        requiresConfirmation: true,
        activeTenantCount,
        message: `This building has ${activeTenantCount} active tenant${activeTenantCount === 1 ? "" : "s"}. Confirm delete to continue.`
      });
    }

    const savedBuildings = buildings.filter((item) => item.id !== buildingId);
    await writeBuildings(savedBuildings);
    res.json({
      success: true,
      buildings: await readBuildings(),
      deletedBuildingId: buildingId
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not delete building." });
  }
});

app.get("/api/settings", async (req, res) => {
  try {
    const settings = await readSettings();
    res.set("Cache-Control", "no-store");
    res.json({ ...settings, commonMeterExclusions: settings.commonMeterExclusionsByBuilding[getBuildingId(req)] || settings.commonMeterExclusions });
  } catch (error) {
    res.status(500).json({ message: "Could not load settings." });
  }
});

app.put("/api/settings", async (req, res) => {
  try {
    const settings = await saveSettingsPayload(req.body || {}, req.query.buildingId);
    res.json({
      success: true,
      settings: { ...settings, commonMeterExclusions: settings.commonMeterExclusionsByBuilding[getBuildingId(req)] || settings.commonMeterExclusions }
    });
  } catch (error) {
    res.status(500).json({ message: "Could not save settings." });
  }
});

app.post("/api/settings", async (req, res) => {
  try {
    const settings = await saveSettingsPayload(req.body || {}, req.query.buildingId);
    res.json({
      success: true,
      settings: { ...settings, commonMeterExclusions: settings.commonMeterExclusionsByBuilding[getBuildingId(req)] || settings.commonMeterExclusions }
    });
  } catch (error) {
    res.status(500).json({ message: "Could not save settings." });
  }
});

app.get("/api/tenants", async (req, res) => {
  try {
    const tenants = await readTenants();
    const includeInactive = req.query.includeInactive === "true";
    const buildingTenants = filterByBuilding(tenants, getBuildingId(req));
    res.json(includeInactive ? buildingTenants : buildingTenants.filter(isActiveTenant));
  } catch (error) {
    res.status(500).json({ message: "Could not load tenants." });
  }
});

app.get("/api/rooms", async (req, res) => {
  try {
    const buildingId = getBuildingId(req);
    const data = await readData();
    const rooms = filterByBuilding(data.rooms, buildingId)
      .map((room) => getRoomWithOccupancy(room, data.tenants))
      .sort((a, b) => String(a.roomNumber || "").localeCompare(String(b.roomNumber || ""), undefined, { numeric: true }));

    res.set("Cache-Control", "no-store");
    res.json({ success: true, rooms });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not load rooms." });
  }
});

app.post("/api/rooms", async (req, res) => {
  try {
    const validation = validateRoomData(req.body);
    if (validation.error) {
      return res.status(400).json({ success: false, message: validation.error });
    }

    const buildingId = getBuildingId(req);
    const data = await readData();
    if (findRoom(data.rooms, buildingId, validation.roomData.roomNumber)) {
      return res.status(400).json({ success: false, message: "Room already exists." });
    }

    const room = normalizeRoomRecord({
      ...validation.roomData,
      id: `${buildingId}-${validation.roomData.roomNumber}`,
      buildingId
    }, buildingId);

    data.rooms.push(room);
    await writeData(data);

    res.status(201).json({ success: true, room: getRoomWithOccupancy(room, data.tenants) });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not save room." });
  }
});

app.put("/api/rooms/:id", async (req, res) => {
  try {
    const validation = validateRoomData(req.body);
    if (validation.error) {
      return res.status(400).json({ success: false, message: validation.error });
    }

    const buildingId = getBuildingId(req);
    const data = await readData();
    const roomIndex = data.rooms.findIndex(
      (room) => room.id === req.params.id && (room.buildingId || DEFAULT_BUILDING_ID) === buildingId
    );

    if (roomIndex === -1) {
      return res.status(404).json({ success: false, message: "Room not found." });
    }

    const existingRoom = data.rooms[roomIndex];
    const occupiedBeds = getRoomWithOccupancy(existingRoom, data.tenants).occupiedBeds;
    if (Number(validation.roomData.totalBedCapacity) < occupiedBeds) {
      return res.status(400).json({
        success: false,
        message: `Room already has ${occupiedBeds} occupied bed${occupiedBeds === 1 ? "" : "s"}.`
      });
    }

    const duplicateRoom = data.rooms.find(
      (room) =>
        room.id !== req.params.id &&
        (room.buildingId || DEFAULT_BUILDING_ID) === buildingId &&
        String(room.roomNumber || "").trim() === validation.roomData.roomNumber
    );
    if (duplicateRoom) {
      return res.status(400).json({ success: false, message: "Room number already exists." });
    }

    const updatedRoom = normalizeRoomRecord({
      ...existingRoom,
      ...validation.roomData,
      buildingId
    }, buildingId);
    data.rooms[roomIndex] = updatedRoom;

    data.tenants.forEach((tenant) => {
      if (
        isActiveTenant(tenant) &&
        (tenant.buildingId || DEFAULT_BUILDING_ID) === buildingId &&
        String(tenant.room || "").trim() === String(existingRoom.roomNumber || "").trim()
      ) {
        appendTenantRoomHistory(tenant, {
          action: "room-updated",
          fromRoom: tenant.room,
          fromBed: tenant.bed || tenant.bedNumber || "",
          room: updatedRoom.roomNumber,
          bed: tenant.bed || tenant.bedNumber || "",
          roomType: updatedRoom.roomType,
          bedCapacity: updatedRoom.totalBedCapacity
        });
        tenant.room = updatedRoom.roomNumber;
        tenant.roomType = updatedRoom.roomType;
        tenant.bedCapacity = updatedRoom.totalBedCapacity;
      }
    });

    ensureTenantBeds(data);
    await writeData(data);
    res.json({ success: true, room: getRoomWithOccupancy(updatedRoom, data.tenants) });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not update room." });
  }
});

app.post("/api/tenants", async (req, res) => {
  try {
    const validation = validateCleanTenantData(req.body);
    if (validation.error) {
      return res.status(400).json({ message: validation.error });
    }

    const buildingId = getBuildingId(req);
    const data = await readData();
    const room = findRoom(data.rooms, buildingId, validation.tenantData.room);
    if (!room) {
      return res.status(400).json({ message: "Please select a valid room." });
    }
    const tenantData = applyRoomToTenantData(validation.tenantData, room);
    const capacityValidation = validateRoomCapacity(data.tenants, data.rooms, tenantData, buildingId);
    if (capacityValidation.error) {
      return res.status(400).json({ message: capacityValidation.error });
    }

    const tenantId = Date.now().toString();
    const newTenant = {
      id: tenantId,
      tenantId,
      buildingId,
      ...tenantData,
      isActive: true,
      status: "Active",
      moveInDate: tenantData.moveInDate || getTodayDate(),
      roomHistory: [{
        id: `room-history-${Date.now()}-1`,
        date: getTodayDate(),
        timestamp: new Date().toISOString(),
        action: "assigned",
        room: tenantData.room,
        bed: tenantData.bed || tenantData.bedNumber || "",
        roomType: tenantData.roomType,
        bedCapacity: tenantData.bedCapacity
      }],
      rentHistory: [{
        id: `rent-history-${Date.now()}-1`,
        date: getTodayDate(),
        timestamp: new Date().toISOString(),
        action: "initial-rent",
        monthlyRent: tenantData.monthlyRent
      }],
      lifecycleHistory: [{
        id: `lifecycle-${Date.now()}-1`,
        date: getTodayDate(),
        timestamp: new Date().toISOString(),
        action: "created",
        status: "Active"
      }],
      electricity: []
    };

    data.tenants.push(newTenant);
    await writeData(data);

    res.status(201).json(newTenant);
  } catch (error) {
    res.status(500).json({ message: "Could not save tenant." });
  }
});

app.put("/api/tenants/:id", async (req, res) => {
  try {
    console.log("[tenant update] received", {
      id: req.params.id,
      buildingId: getBuildingId(req),
      body: req.body
    });
    const validation = validateCleanTenantData(req.body);
    if (validation.error) {
      console.log("[tenant update] validation failed", validation);
      return res.status(400).json({ message: validation.error });
    }

    const buildingId = getBuildingId(req);
    const data = await readData();
    const tenants = data.tenants;
    const tenantIndex = tenants.findIndex(
      (tenant) => tenant.id === req.params.id && (tenant.buildingId || DEFAULT_BUILDING_ID) === buildingId
    );

    if (tenantIndex === -1) {
      console.log("[tenant update] tenant not found", {
        id: req.params.id,
        buildingId,
        tenantCount: tenants.length
      });
      return res.status(404).json({ message: "Tenant not found." });
    }

    const room = findRoom(data.rooms, buildingId, validation.tenantData.room);
    if (!room) {
      return res.status(400).json({ message: "Please select a valid room." });
    }
    const tenantData = applyRoomToTenantData(validation.tenantData, room);
    const capacityValidation = validateRoomCapacity(tenants, data.rooms, tenantData, buildingId, req.params.id);
    if (capacityValidation.error) {
      console.log("[tenant update] capacity validation failed", capacityValidation);
      return res.status(400).json({ message: capacityValidation.error });
    }

    const existingTenant = tenants[tenantIndex];
    const wasActive = isActiveTenant(existingTenant);
    const shouldReactivate = req.body && req.body.reactivate === true;
    const updatedTenant = {
      ...existingTenant,
      id: existingTenant.id,
      tenantId: existingTenant.tenantId || existingTenant.id,
      buildingId: existingTenant.buildingId || buildingId,
      ...tenantData,
      isActive: shouldReactivate ? true : existingTenant.isActive !== false,
      status: shouldReactivate ? "Active" : existingTenant.status,
      notes: existingTenant.notes || "",
      notesHistory: Array.isArray(existingTenant.notesHistory) ? existingTenant.notesHistory : [],
      electricity: normalizeElectricityEntries(existingTenant),
      roomHistory: Array.isArray(existingTenant.roomHistory) ? existingTenant.roomHistory : [],
      rentHistory: Array.isArray(existingTenant.rentHistory) ? existingTenant.rentHistory : [],
      lifecycleHistory: Array.isArray(existingTenant.lifecycleHistory) ? existingTenant.lifecycleHistory : [],
      settlementHistory: Array.isArray(existingTenant.settlementHistory) ? existingTenant.settlementHistory : []
    };
    const oldRoom = String(existingTenant.room || "").trim();
    const oldBed = getTenantBed(existingTenant);
    const newRoom = String(updatedTenant.room || "").trim();
    const newBed = getTenantBed(updatedTenant);
    if (oldRoom !== newRoom || oldBed !== newBed || shouldReactivate) {
      appendTenantRoomHistory(updatedTenant, {
        action: shouldReactivate ? "reactivated-assignment" : "moved",
        fromRoom: oldRoom,
        fromBed: oldBed,
        room: newRoom,
        bed: newBed,
        roomType: updatedTenant.roomType,
        bedCapacity: updatedTenant.bedCapacity
      });
    }

    if (Number(existingTenant.monthlyRent || 0) !== Number(updatedTenant.monthlyRent || 0)) {
      appendTenantRentHistory(updatedTenant, {
        action: "rent-updated",
        previousMonthlyRent: existingTenant.monthlyRent,
        monthlyRent: updatedTenant.monthlyRent
      });
    }

    if (!wasActive && shouldReactivate) {
      appendTenantLifecycleEvent(updatedTenant, {
        action: "reactivated",
        status: "Active",
        previousVacateDate: existingTenant.vacateDate || "",
        room: newRoom,
        bed: newBed
      });
      updatedTenant.reactivatedAt = new Date().toISOString();
    }

    tenants[tenantIndex] = updatedTenant;
    console.log("Saved tenant value:", tenants[tenantIndex].monthlyRent);

    await writeData(data);
    console.log("[tenant update] saved", tenants[tenantIndex]);
    res.json(tenants[tenantIndex]);
  } catch (error) {
    console.error("[tenant update] failed", error);
    res.status(500).json({ message: "Could not update tenant." });
  }
});

app.post("/api/tenants/:id/electricity", async (req, res) => {
  try {
    console.log("[electricity/tenant] incoming request", {
      tenantId: req.params.id,
      buildingId: getBuildingId(req),
      body: req.body
    });
    const settings = await readSettings();
    if (settings.electricityBillingEnabled === false) {
      return res.status(403).json({ message: "Electricity billing is disabled in settings." });
    }

    if (settings.electricityTrackingMode !== "tenant") {
      return res.status(400).json({ message: "Tenant-wise electricity is disabled. Use room-wise electricity." });
    }

    const validation = validateElectricityEntry(req.body);
    if (validation.error) {
      return res.status(400).json({ message: validation.error });
    }

    const buildingId = getBuildingId(req);
    const tenants = await readTenants();
    const tenant = tenants.find((item) => item.id === req.params.id && (item.buildingId || DEFAULT_BUILDING_ID) === buildingId);

    if (!tenant) {
      return res.status(404).json({ message: "Tenant not found." });
    }

    tenant.electricity = normalizeElectricityEntries(tenant);
    tenant.electricity.push(validation.entry);
    await writeTenants(tenants);
    console.log("[electricity/tenant] saved", validation.entry);

    res.status(201).json(tenant);
  } catch (error) {
    console.error("[electricity/tenant] failed", error);
    res.status(500).json({ message: "Could not save electricity reading." });
  }
});

app.get("/api/electricity/rooms", async (req, res) => {
  try {
    const buildingId = getBuildingId(req);
    const data = await readData();
    const roomElectricity = filterByBuilding(data.roomElectricity, buildingId)
      .sort((a, b) => String(b.month || "").localeCompare(String(a.month || "")));

    res.json({
      success: true,
      roomElectricity
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not load room electricity." });
  }
});

async function saveRoomElectricityReading(req, res) {
  try {
    console.log("Electricity save request received");
    console.log(req.body);
    console.log(req.query);

    const settings = await readSettings();
    if (settings.electricityBillingEnabled === false) {
      return res.status(403).json({ success: false, message: "Electricity billing is disabled in settings." });
    }

    if (settings.electricityTrackingMode === "tenant") {
      return res.status(400).json({ success: false, message: "Room-wise electricity is disabled in settings." });
    }

    const payload = {
      ...(req.body || {}),
      room: req.params.roomNumber
        ? req.params.roomNumber
        : req.body && req.body.room !== undefined
          ? req.body.room
          : req.body && req.body.roomNumber
    };
    const validation = validateRoomElectricityEntry(payload);
    if (validation.error) {
      return res.status(400).json({ success: false, message: validation.error });
    }

    const buildingId = getBuildingId(req);
    const data = await readData();
    const entry = {
      ...validation.entry,
      buildingId
    };
    const history = filterByBuilding(data.roomElectricity, buildingId)
      .filter(item => String(item.room || "").trim() === entry.room)
      .sort((a, b) => String(b.month).localeCompare(String(a.month)));
    if (history.some(item => item.month >= entry.month)) return res.status(409).json({
      success: false, message: "This reading would overwrite or break an existing meter history. Historical readings are locked."
    });
    const previous = history[0];
    if (entry.meterReplacement && !previous) return res.status(400).json({ message: "A replacement requires an existing meter history." });
    if (previous && electricity.ticks(entry.previousReading) !== electricity.ticks(previous.currentReading)) {
      return res.status(400).json({ success: false, message: "Previous reading must match the last saved closing reading." });
    }
    entry.previousReadingSourceId = previous?.id || null;
    if (entry.meterReplacement) Object.assign(entry.meterReplacement, { actorId: req.owner.id, recordedAt: new Date().toISOString() });
    if (filterByBuilding(data.sharedMeterGroups, buildingId).some(group => group.month === entry.month && group.linkedRooms?.includes(entry.room))) {
      return res.status(409).json({ message: "This room already belongs to a shared meter bill for this month." });
    }
    const buildingTenants = filterByBuilding(data.tenants, buildingId);
    if (hasLaterOccupancyChanges(buildingTenants, entry.month, room => String(room || "").trim() === entry.room)) {
      return res.status(409).json({ message: "Historical room occupancy changed after this month. Verify the historical roster before billing." });
    }
    const roomParticipants = buildingTenants.filter(
      (tenant) =>
        electricityEligibleAtSave(tenant, entry.month) &&
        String(tenant.room || "").trim() === entry.room
    );
    const validParticipantIds = new Set(roomParticipants.map((tenant) => String(tenant.id)));
    const rosterChanged = filterByBuilding(data.tenants, buildingId).some(tenant =>
      (String(tenant.room || "").trim() === entry.room &&
        [tenant.moveInDate, tenant.joiningDate, tenant.vacateDate].some(date => typeof date === "string" && date.startsWith(entry.month))) ||
      (tenant.roomHistory || []).some(event => ["moved", "vacated", "reactivated-assignment"].includes(event.action) &&
        String(event.vacateDate || event.date || "").startsWith(entry.month) &&
        [event.room, event.fromRoom].some(room => String(room || "").trim() === entry.room)));
    if (rosterChanged && (req.body.rosterConfirmed !== true || !Array.isArray(req.body.participantTenantIds))) {
      return res.status(400).json({ message: "Occupancy changed this month. Review and explicitly confirm the participating tenants; no proration is automatic." });
    }
    const requestedParticipantIds = Array.isArray(req.body.participantTenantIds)
      ? entry.participantTenantIds
      : roomParticipants.map((tenant) => String(tenant.id));
    const requestedCount = req.body.participantCount;
    if (requestedParticipantIds.some(id => !validParticipantIds.has(id)) ||
        new Set(requestedParticipantIds).size !== requestedParticipantIds.length ||
        (requestedCount !== undefined && (!Number.isSafeInteger(requestedCount) || requestedCount !== requestedParticipantIds.length))) {
      return res.status(400).json({ success: false, message: "Confirm exactly which eligible tenants are participating." });
    }
    entry.participantTenantIds = [...new Set(requestedParticipantIds.map((id) => String(id)))];
    entry.participantCount = entry.participantTenantIds.length;
    entry.allocations = electricity.allocate(entry.totalPaise, entry.participantTenantIds.map(id => ({ id })));
    entry.participants = roomParticipants
      .filter((tenant) => entry.participantTenantIds.includes(String(tenant.id)))
      .map((tenant) => ({
        id: tenant.id,
        name: tenant.name || "Tenant",
        room: tenant.room,
        bed: tenant.bed || tenant.bedNumber || ""
      }));

    if (entry.participantCount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Select at least one participating tenant for this room."
      });
    }
    if ([...filterByBuilding(data.roomElectricity, buildingId), ...filterByBuilding(data.sharedMeterGroups, buildingId)]
      .some(item => item.month === entry.month &&
      (item.participantTenantIds || item.allocations?.map(allocation => allocation.id))?.some(id => entry.participantTenantIds.includes(String(id))))) {
      return res.status(409).json({ message: "A selected tenant already participates in another room bill this month. Review the room move before billing." });
    }

    const existingIndex = data.roomElectricity.findIndex(
      (item) =>
        (item.buildingId || DEFAULT_BUILDING_ID) === buildingId &&
        String(item.room || "").trim() === entry.room &&
        item.month === entry.month
    );

    if (existingIndex !== -1) {
      console.log("Preventing historical recalculation", {
        type: "room-electricity",
        buildingId,
        room: entry.room,
        month: entry.month
      });
      return res.status(409).json({
        success: false,
        message: "Room electricity reading already exists for this month. Historical readings are locked."
      });
    }

    data.roomElectricity.push(entry);
    const savedEntry = entry;
    const updatedInvoices = applyRoomElectricityToExistingInvoices(data, savedEntry, buildingId);

    await writeData(data);
    console.log("[electricity/room] saved", savedEntry);
    console.log("[electricity/room] updated invoices", updatedInvoices.map((invoice) => ({
      invoiceId: invoice.id,
      tenantId: invoice.tenantId,
      electricityBill: invoice.electricityBill,
      totalAmount: invoice.totalAmount
    })));

    res.status(201).json({
      success: true,
      message: "Electricity reading saved",
      entry: savedEntry,
      invoices: updatedInvoices,
      roomElectricity: filterByBuilding(data.roomElectricity, buildingId)
    });
  } catch (error) {
    console.error("[electricity/room] failed", error);
    res.status(500).json({ success: false, message: "Could not save room electricity." });
  }
}

app.post("/api/electricity/rooms", saveRoomElectricityReading);
app.post("/api/electricity/rooms/:roomNumber", saveRoomElectricityReading);

app.get("/api/electricity/shared-groups", async (req, res) => {
  try {
    const buildingId = getBuildingId(req);
    const data = await readData();
    res.set("Cache-Control", "no-store");
    res.json({
      success: true,
      sharedMeterGroups: filterByBuilding(data.sharedMeterGroups, buildingId)
        .sort((a, b) => String(b.month || "").localeCompare(String(a.month || "")))
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not load shared meter groups." });
  }
});

app.post("/api/electricity/shared-groups", async (req, res) => {
  try {
    console.log("[electricity/shared-groups] save request received");
    console.log(req.body);
    console.log(req.query);

    const settings = await readSettings();
    if (settings.electricityBillingEnabled === false) {
      return res.status(403).json({ success: false, message: "Electricity billing is disabled in settings." });
    }

    const validation = validateSharedMeterGroup(req.body || {});
    if (validation.error) {
      return res.status(400).json({ success: false, message: validation.error });
    }

    const buildingId = getBuildingId(req);
    const data = await readData();
    const group = {
      id: `shared-meter-${Date.now()}`,
      buildingId,
      ...validation.group,
      roomShare: Number((validation.group.totalBill / validation.group.linkedRooms.length).toFixed(2)),
      createdAt: getTodayDate()
    };
    const linkedRooms = new Set(group.linkedRooms);
    const overlapping = filterByBuilding(data.sharedMeterGroups, buildingId).some(item => item.month === group.month &&
      (String(item.meterNumber).trim().toLowerCase() === group.meterNumber.toLowerCase() ||
        item.linkedRooms?.some(room => linkedRooms.has(room)))) ||
      filterByBuilding(data.roomElectricity, buildingId).some(item => item.month === group.month && linkedRooms.has(String(item.room)));
    if (overlapping) return res.status(409).json({ message: "This meter or a linked room already has a bill for this month." });
    const buildingTenants = filterByBuilding(data.tenants, buildingId);
    if (hasLaterOccupancyChanges(buildingTenants, group.month, room => linkedRooms.has(String(room || "").trim()))) {
      return res.status(409).json({ message: "Historical occupancy changed after this month. Verify the shared-meter roster before billing." });
    }
    group.participants = buildingTenants.filter(tenant => electricityEligibleAtSave(tenant, group.month) && linkedRooms.has(String(tenant.room).trim()))
      .map(tenant => ({ id: String(tenant.id), room: String(tenant.room).trim() }));
    group.allocations = electricity.allocate(group.totalPaise, group.participants, "occupied-rooms");
    const ids = new Set(group.allocations.map(item => item.id));
    if ([...filterByBuilding(data.roomElectricity, buildingId), ...filterByBuilding(data.sharedMeterGroups, buildingId)]
      .some(item => item.month === group.month &&
        (item.participantTenantIds || item.allocations?.map(allocation => allocation.id))?.some(id => ids.has(String(id))))) {
      return res.status(409).json({ message: "A participant is already allocated to another room or shared bill this month." });
    }
    if (group.totalPaise && !group.allocations.length) return res.status(400).json({ message: "A shared charge needs at least one occupied linked room." });

    data.sharedMeterGroups.push(group);
    await writeData(data);
    console.log("[electricity/shared-groups] saved", group);
    res.status(201).json({
      success: true,
      sharedMeterGroup: group,
      sharedMeterGroups: filterByBuilding(data.sharedMeterGroups, buildingId)
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not save shared meter group." });
  }
});

app.get("/api/electricity/common-meter", async (req, res) => {
  try {
    const buildingId = getBuildingId(req);
    const data = await readData();
    res.set("Cache-Control", "no-store");
    res.json({
      success: true,
      commonMeterEntries: filterByBuilding(data.commonMeterEntries, buildingId)
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not load common meter history." });
  }
});

app.post("/api/electricity/common-meter", async (req, res) => {
  try {
    console.log("Saving common meter history");
    console.log(req.body);
    console.log(req.query);

    const settings = await readSettings();
    if (settings.electricityBillingEnabled === false || settings.commonMeterBillingEnabled !== true) {
      return res.status(403).json({ success: false, message: "Common meter billing is disabled in settings." });
    }

    const validation = validateCommonMeterEntry(req.body || {}, settings);
    if (validation.error) {
      return res.status(400).json({ success: false, message: validation.error });
    }

    const buildingId = getBuildingId(req);
    const data = await readData();
    const duplicate = data.commonMeterEntries.find(
      (entry) =>
        (entry.buildingId || DEFAULT_BUILDING_ID) === buildingId &&
        entry.month === validation.entry.month &&
        String(entry.meterName || "").trim().toLowerCase() === validation.entry.meterName.toLowerCase()
    );

    if (duplicate) {
      console.log("Preventing historical recalculation", {
        type: "common-meter",
        buildingId,
        meterName: validation.entry.meterName,
        month: validation.entry.month
      });
      return res.status(409).json({ success: false, message: "Common meter entry already exists for this month." });
    }

    const entry = {
      ...validation.entry,
      id: `common-meter-${Date.now()}`,
      buildingId,
      createdAt: getTodayDate()
    };

    const scoped = settings.commonMeterExclusionsByBuilding[buildingId];
    const exclusions = scoped || settings.commonMeterExclusions;
    if (!scoped && exclusions.excludedRooms.some(room => data.rooms.some(item =>
      (item.buildingId || DEFAULT_BUILDING_ID) !== buildingId && String(item.roomNumber) === room))) {
      return res.status(409).json({ message: "Legacy room exclusions may refer to another building. Review and save Common Meter Exclusions for this building first." });
    }
    const excludedRooms = new Set(exclusions.excludedRooms);
    const excludedTenants = new Set(exclusions.excludedTenants);
    const buildingTenants = filterByBuilding(data.tenants, buildingId);
    if (hasLaterOccupancyChanges(buildingTenants, entry.month, room => !excludedRooms.has(String(room || "").trim()))) {
      return res.status(409).json({ message: "Historical occupancy changed after this month. Verify the common-meter roster before billing." });
    }
    const participants = buildingTenants.filter(tenant => electricityEligibleAtSave(tenant, entry.month) &&
      String(tenant.room || "").trim() && !excludedRooms.has(String(tenant.room).trim()) && !excludedTenants.has(String(tenant.id)));
    entry.participants = participants.map(tenant => ({ id: String(tenant.id), room: String(tenant.room).trim() }));
    entry.exclusions = { excludedRooms: [...excludedRooms], excludedTenants: [...excludedTenants] };
    entry.allocations = electricity.allocate(entry.totalPaise, entry.participants, entry.distributionMethod);
    if (entry.totalPaise && !entry.allocations.length) return res.status(400).json({ message: "There are no eligible occupied rooms or tenants for this bill." });
    data.commonMeterEntries.push(entry);
    await writeData(data);
    res.status(201).json({
      success: true,
      message: "Common meter reading saved",
      commonMeterEntry: entry,
      commonMeterEntries: filterByBuilding(data.commonMeterEntries, buildingId)
    });
  } catch (error) {
    console.error("[electricity/common-meter] failed", error);
    res.status(500).json({ success: false, message: "Could not save common meter reading." });
  }
});

app.patch("/api/tenants/:id/pay", (req, res) => {
  res.status(410).json({
    success: false,
    message: "Tenant payment status is invoice-driven. Use /api/invoices/:id/pay."
  });
});

app.patch("/api/tenants/:id/notes", async (req, res) => {
  try {
    const buildingId = getBuildingId(req);
    const tenants = await readTenants();
    const tenant = tenants.find((item) => item.id === req.params.id && (item.buildingId || DEFAULT_BUILDING_ID) === buildingId);

    if (!tenant) {
      return res.status(404).json({ message: "Tenant not found." });
    }

    tenant.notes = String(req.body.notes || "");
    await writeTenants(tenants);

    res.json(tenant);
  } catch (error) {
    res.status(500).json({ message: "Could not save tenant notes." });
  }
});

app.post("/api/tenants/:id/notes", async (req, res) => {
  try {
    const buildingId = getBuildingId(req);
    const tenants = await readTenants();
    const tenant = tenants.find((item) => item.id === req.params.id && (item.buildingId || DEFAULT_BUILDING_ID) === buildingId);

    if (!tenant) {
      return res.status(404).json({ message: "Tenant not found." });
    }

    const noteEntry = createNoteEntry(req.body.text, tenant.buildingId || buildingId);
    if (noteEntry.error) {
      return res.status(400).json({ message: noteEntry.error });
    }

    tenant.notesHistory = Array.isArray(tenant.notesHistory) ? tenant.notesHistory : [];
    tenant.notesHistory.push(noteEntry.note);
    await writeTenants(tenants);

    res.status(201).json(tenant);
  } catch (error) {
    res.status(500).json({ message: "Could not save tenant note." });
  }
});

function getArchiveInvoices(data, tenant, buildingId) {
  const ids = new Set([tenant.id, tenant.tenantId].filter(Boolean));
  return filterByBuilding(data.invoices, buildingId).filter(invoice => ids.has(invoice.tenantId));
}

app.post("/api/tenants/:id/vacate", async (req, res) => {
  try {
    const buildingId = getBuildingId(req);
    const data = await readData();
    const tenant = filterByBuilding(data.tenants, buildingId).find(item => item.id === req.params.id);
    if (!tenant) return res.status(404).json({ success: false, message: "Tenant not found." });
    if (!isActiveTenant(tenant)) {
      return res.json({ success: true, replayed: true, tenant });
    }
    const today = getTodayDate();
    const vacateDate = String(req.body.vacateDate || today).trim();
    const moveInDate = tenant.moveInDate || tenant.joiningDate || "";
    const otherPaise = finance.paise(req.body.otherCharges ?? 0);
    if (!tenantSettlement.validDate(vacateDate) || vacateDate > today || (moveInDate && vacateDate < moveInDate) ||
        !Number.isSafeInteger(otherPaise) || otherPaise < 0) {
      return res.status(400).json({ success: false, message: "Enter a valid move-out date and exact exit charges." });
    }
    if (["partial", "none"].includes(req.body.refundType) || req.body.refundDate) {
      return res.status(400).json({ message: "Record refunds and deposit deductions separately in the archived profile." });
    }
    const { randomUUID } = require("node:crypto");
    const reasonForLeaving = String(req.body.reasonForLeaving || "").trim();
    const exitRemarks = String(req.body.exitRemarks || "").trim();
    const finalExitNote = String(req.body.finalExitNote || "").trim();
    const invoices = getArchiveInvoices(data, tenant, buildingId);
    if (otherPaise) {
      const total = finance.rupees(otherPaise);
      const invoice = {
        id: randomUUID(), tenantId: tenant.id, tenantName: tenant.name, room: tenant.room, buildingId, type: "exit-charge",
        dueDate: vacateDate, createdAt: new Date().toISOString(), rentAmount: 0, electricityBill: 0, otherCharges: total,
        totalAmount: total, finalInvoiceAmount: total, totalPayable: total, paidAmount: 0, remainingAmount: total,
        paymentStatus: "Unpaid", payments: [], finalized: true
      };
      data.invoices.push(invoice);
      invoices.push(invoice);
    }
    const settlement = {
      id: randomUUID(), tenantId: tenant.id, buildingId, room: tenant.room, bed: tenant.bed || tenant.bedNumber || "",
      moveInDate, vacateDate, reasonForLeaving, exitRemarks, finalExitNote,
      outstandingAtExit: tenantSettlement.summarize(tenant, invoices).outstanding,
      invoiceIds: invoices.map(invoice => invoice.id), otherCharges: finance.rupees(otherPaise),
      createdAt: new Date().toISOString(), actorId: req.owner.id
    };
    Object.assign(tenant, {
      isActive: false, status: "Vacated", vacateDate, lastRoom: tenant.room || "",
      lastBed: tenant.bed || tenant.bedNumber || "", reasonForLeaving, exitRemarks, finalExitNote,
      exitDetails: { vacateDate, reasonForLeaving, exitRemarks, finalExitNote, lastRoom: tenant.room || "", lastBed: tenant.bed || tenant.bedNumber || "" },
      vacatedAt: new Date().toISOString(), stayDuration: { moveInDate, vacateDate },
      settlementHistory: [...(tenant.settlementHistory || []), settlement]
    });
    appendTenantLifecycleEvent(tenant, { action: "vacated", status: "Vacated", vacateDate, reasonForLeaving, settlementId: settlement.id });
    appendTenantRoomHistory(tenant, { action: "vacated", room: tenant.room, bed: tenant.lastBed, vacateDate });
    await writeData(data);
    return res.json({ success: true, tenant, settlement });
  } catch (error) {
    console.error("[tenant/vacate] failed", error);
    return res.status(500).json({ success: false, message: "Could not vacate tenant." });
  }
});

const archiveDocuments = { "id-proof": ["idProofFile", "ID Proof"], agreement: ["agreementFile", "Agreement"],
  document: ["documentPath", "Tenant Document"], documents: ["documents", "Tenant Documents"] };
function getArchiveDocument(value) {
  if (typeof value !== "string") return null;
  const match = /^data:(image\/(?:png|jpeg|webp)|application\/pdf);base64,([A-Za-z0-9+/]+={0,2})$/.exec(value);
  if (!match) return null;
  const bytes = Buffer.from(match[2], "base64");
  if (!bytes.length || bytes.length > 4 * 1024 * 1024 || bytes.toString("base64") !== match[2]) return null;
  const signatures = {
    "image/png": () => bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a",
    "image/jpeg": () => bytes.subarray(0, 3).toString("hex") === "ffd8ff",
    "image/webp": () => bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP",
    "application/pdf": () => bytes.toString("ascii", 0, 5) === "%PDF-"
  };
  return signatures[match[1]]() ? { mime: match[1], bytes } : null;
}

app.get("/api/tenants/:id/archive/documents/:document", async (req, res) => {
  try {
    const data = await readData();
    const tenant = filterByBuilding(data.tenants, getBuildingId(req)).find(item => item.id === req.params.id && !isActiveTenant(item));
    const descriptor = Object.hasOwn(archiveDocuments, req.params.document) ? archiveDocuments[req.params.document] : null;
    const document = tenant && descriptor && getArchiveDocument(tenant[descriptor[0]]);
    if (!document) return res.status(404).json({ message: "Document not found." });
    const extension = document.mime.split("/")[1];
    return res.set({ "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff",
      "Content-Disposition": `attachment; filename="${req.params.document}.${extension}"` }).type(document.mime).send(document.bytes);
  } catch {
    return res.status(500).json({ message: "Could not load document." });
  }
});

app.get("/api/tenants/:id/archive", async (req, res) => {
  try {
    const data = await readData();
    const buildingId = getBuildingId(req);
    const tenant = filterByBuilding(data.tenants, buildingId).find(item => item.id === req.params.id && !isActiveTenant(item));
    if (!tenant) return res.status(404).json({ message: "Archive not found." });
    const invoices = getArchiveInvoices(data, tenant, buildingId);
    const documents = Object.entries(archiveDocuments)
      .filter(([, [field]]) => getArchiveDocument(tenant[field]))
      .map(([id, [, label]]) => ({ id, label }));
    return res.set("Cache-Control", "private, no-store").json({ summary: tenantSettlement.summarize(tenant, invoices), documents });
  } catch {
    return res.status(500).json({ message: "Could not load archive." });
  }
});

app.post("/api/tenants/:id/archive/settlement", async (req, res) => {
  try {
    const data = await readData();
    const buildingId = getBuildingId(req);
    const tenant = filterByBuilding(data.tenants, buildingId).find(item => item.id === req.params.id && !isActiveTenant(item));
    if (!tenant) return res.status(404).json({ message: "Archive not found." });
    const key = req.get("Idempotency-Key");
    if (!/^[a-zA-Z0-9_-]{16,128}$/.test(key || "")) return res.status(400).json({ message: "A valid settlement request ID is required." });
    const invoices = getArchiveInvoices(data, tenant, buildingId);
    const fingerprint = createHash("sha256").update(JSON.stringify(req.body)).digest("hex");
    const saved = tenantSettlement.post(tenant, invoices, req.body, { key, fingerprint, actorId: req.owner.id, today: getTodayDate() });
    if (saved) await writeData(data);
    return res.json({ success: true, replayed: !saved, summary: tenantSettlement.summarize(tenant, invoices) });
  } catch (error) {
    if (error.financialValidation) return res.status(400).json({ message: error.message });
    return res.status(500).json({ message: "Could not save settlement. Retry the same request." });
  }
});


app.delete("/api/tenants/:id", async (req, res) => {
  try {
    const buildingId = getBuildingId(req);
    const tenants = await readTenants();
    const tenantIndex = tenants.findIndex(
      (tenant) => tenant.id === req.params.id && (tenant.buildingId || DEFAULT_BUILDING_ID) === buildingId
    );

    if (tenantIndex === -1) {
      return res.status(404).json({ message: "Tenant not found." });
    }

    const permanentDelete = req.query.permanent === "true";
    if (permanentDelete) {
      return res.status(403).json({ success: false, message: 'Permanent tenant deletion is disabled.' });
    }

    const tenant = tenants[tenantIndex];
    if (!isActiveTenant(tenant)) {
      return res.json({ success: true, message: "Tenant is already archived.", tenant });
    }

    tenant.isActive = false;
    tenant.status = "Vacated";
    tenant.vacateDate = tenant.vacateDate || getTodayDate();
    tenant.lastRoom = tenant.lastRoom || tenant.room || "";
    tenant.lastBed = tenant.lastBed || tenant.bed || tenant.bedNumber || "";
    tenant.reasonForLeaving = tenant.reasonForLeaving || "Other";
    tenant.exitRemarks = tenant.exitRemarks || "Archived without formal vacate settlement.";
    tenant.finalExitNote = tenant.finalExitNote || "";
    tenant.finalSettlementStatus = tenant.finalSettlementStatus || "Not Settled";
    tenant.exitDetails = {
      ...(tenant.exitDetails || {}),
      vacateDate: tenant.vacateDate,
      reasonForLeaving: tenant.reasonForLeaving,
      exitRemarks: tenant.exitRemarks,
      finalExitNote: tenant.finalExitNote,
      refundDate: tenant.refundDate || "",
      refundMode: tenant.refundMode || "",
      lastRoom: tenant.lastRoom,
      lastBed: tenant.lastBed,
      depositRefundAmount: Number(tenant.exitDetails?.depositRefundAmount || 0),
      securityDepositDeduction: Number(tenant.exitDetails?.securityDepositDeduction || 0),
      otherCharges: Number(tenant.exitDetails?.otherCharges || 0),
      outstandingBalance: Number(tenant.exitDetails?.outstandingBalance || 0),
      finalSettlementStatus: tenant.finalSettlementStatus
    };
    tenant.archivedAt = new Date().toISOString();
    tenant.archiveReason = "Archived from tenant list";
    tenant.moveInDate = tenant.moveInDate || tenant.joiningDate || "";
    tenant.stayDuration = {
      moveInDate: tenant.moveInDate || tenant.joiningDate || "",
      vacateDate: tenant.vacateDate
    };
    appendTenantLifecycleEvent(tenant, {
      action: "archived",
      status: "Vacated",
      vacateDate: tenant.vacateDate,
      reasonForLeaving: tenant.reasonForLeaving
    });
    appendTenantRoomHistory(tenant, {
      action: "archived",
      room: tenant.room,
      bed: tenant.bed || tenant.bedNumber || "",
      vacateDate: tenant.vacateDate
    });

    await writeTenants(tenants);
    res.json({ success: true, message: "Tenant archived successfully.", tenant });
  } catch (error) {
    res.status(500).json({ message: "Could not archive tenant." });
  }
});

app.get("/api/staff", async (req, res) => {
  try {
    const data = await readData();
    res.json(filterByBuilding(data.staff, getBuildingId(req)));
  } catch (error) {
    res.status(500).json({ message: "Could not load staff." });
  }
});

function payrollContext(req, today, key) {
  return { today, ownerId: req.owner.id, key,
    fingerprint: createHash("sha256").update(JSON.stringify(req.body)).digest("hex") };
}

function linkConfirmedPayroll(data, member, previous, req, today) {
  const month = today.slice(0, 7);
  const entry = member.payroll?.[month];
  if (req.body.confirmPayroll !== true || !entry) return;
  const old = previous?.payroll?.[month];
  for (const [type, amountField, dateField] of [
    ["advance", "advancePaise", "advanceDate"], ["salary", "finalPaise", "finalDate"]
  ]) {
    if (!entry[amountField] || old?.[amountField]) continue;
    const amount = finance.rupees(entry[amountField]);
    entry[amountField] = 0;
    payroll.append(data, member, entry, { type, amount, date: entry[dateField] },
      payrollContext(req, today, `confirmation:${type}`));
  }
}

app.post("/api/staff", async (req, res) => {
  try {
    const validation = validateStaffData(req.body);
    if (validation.error) {
      return res.status(400).json({ message: validation.error });
    }
    const today = getTodayDate();
    try {
      validation.staffData.payroll = payroll.confirm(null, validation.staffData, { ...req.body, today }, today.slice(0, 7));
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }

    const data = await readData();
    const buildingId = getBuildingId(req);
    let payrollCreation;
    if (req.body.confirmPayroll === true) {
      const key = req.get("Idempotency-Key");
      if (!/^[a-zA-Z0-9_-]{16,128}$/.test(key || "")) return res.status(400).json({ message: "A payroll request ID is required." });
      const { fingerprint } = payrollContext(req, today, key);
      const prior = filterByBuilding(data.staff, buildingId).find(member => member.payrollCreation?.key === key);
      if (prior) {
        if (prior.payrollCreation.fingerprint !== fingerprint) return res.status(409).json({ message: "Payroll request ID already used." });
        return res.status(201).json(prior);
      }
      payrollCreation = { key, fingerprint };
    }
    const newStaff = {
      id: Date.now().toString(),
      buildingId,
      payrollCreation,
      ...validation.staffData
    };

    linkConfirmedPayroll(data, newStaff, null, req, today);
    data.staff.push(newStaff);
    await writeData(data);
    res.status(201).json(newStaff);
  } catch (error) {
    res.status(500).json({ message: "Could not save staff." });
  }
});

app.put("/api/staff/:id", async (req, res) => {
  try {
    const validation = validateStaffData(req.body);
    if (validation.error) {
      return res.status(400).json({ message: validation.error });
    }

    const buildingId = getBuildingId(req);
    const data = await readData();
    const staffIndex = data.staff.findIndex(
      (staff) => staff.id === req.params.id && (staff.buildingId || DEFAULT_BUILDING_ID) === buildingId
    );

    if (staffIndex === -1) {
      return res.status(404).json({ message: "Staff member not found." });
    }

    const today = getTodayDate();
    try {
      validation.staffData.payroll = payroll.confirm(data.staff[staffIndex], validation.staffData, { ...req.body, today }, today.slice(0, 7));
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
    const oldStaff = data.staff[staffIndex];
    data.staff[staffIndex] = {
      id: data.staff[staffIndex].id,
      payrollCreation: oldStaff.payrollCreation,
      buildingId: data.staff[staffIndex].buildingId || buildingId,
      notesHistory: Array.isArray(data.staff[staffIndex].notesHistory) ? data.staff[staffIndex].notesHistory : [],
      ...validation.staffData
    };

    linkConfirmedPayroll(data, data.staff[staffIndex], oldStaff, req, today);
    await writeData(data);
    res.json(data.staff[staffIndex]);
  } catch (error) {
    res.status(500).json({ message: "Could not update staff." });
  }
});

app.post("/api/staff/:id/payroll", async (req, res) => {
  try {
    const data = await readData();
    const buildingId = getBuildingId(req);
    const member = filterByBuilding(data.staff, buildingId).find(item => item.id === req.params.id);
    if (!member) return res.status(404).json({ message: "Staff member not found." });
    const today = getTodayDate();
    const month = req.body.month || today.slice(0, 7);
    const key = req.get("Idempotency-Key");
    if (!/^[a-zA-Z0-9_-]{16,128}$/.test(key || "") || !/^\d{4}-\d{2}$/.test(month)) {
      return res.status(400).json({ message: "A valid payroll month and request ID are required." });
    }
    const existing = member.payroll?.[month];
    if ((!existing && (month !== today.slice(0, 7) || finance.legacy(member.advanceTaken) ||
        (member.paymentStatus || member.salaryStatus) === "Paid")) ||
        (month !== today.slice(0, 7) && !req.body.reverseId)) {
      return res.status(409).json({ message: "This payroll period requires reconciliation before posting payments." });
    }
    const date = req.body.date;
    if (!req.body.reverseId && (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        date.slice(0, 7) !== month || date > today || !Number.isFinite(Date.parse(date)) ||
        new Date(date).toISOString().slice(0, 10) !== date)) {
      return res.status(400).json({ message: "Enter an actual payment date in the payroll month." });
    }
    const entry = existing || { month, grossPaise: finance.legacy(member.monthlySalary) };
    const replayed = entry.events?.some(event => event.key === key) || false;
    let event;
    try {
      event = payroll.append(data, member, entry, req.body, payrollContext(req, today, key));
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
    if (!replayed) {
      member.payroll = { ...member.payroll, [month]: entry };
      await writeData(data);
    }
    return res.json({ success: true, event, replayed });
  } catch (error) {
    return res.status(500).json({ message: "Could not save payroll. Retry the same request." });
  }
});

app.post("/api/staff/:id/notes", async (req, res) => {
  try {
    const buildingId = getBuildingId(req);
    const data = await readData();
    const staff = data.staff.find((item) => item.id === req.params.id && (item.buildingId || DEFAULT_BUILDING_ID) === buildingId);

    if (!staff) {
      return res.status(404).json({ message: "Staff member not found." });
    }

    const noteEntry = createNoteEntry(req.body.text, staff.buildingId || buildingId);
    if (noteEntry.error) {
      return res.status(400).json({ message: noteEntry.error });
    }

    staff.notesHistory = Array.isArray(staff.notesHistory) ? staff.notesHistory : [];
    staff.notesHistory.push(noteEntry.note);
    await writeData(data);

    res.status(201).json(staff);
  } catch (error) {
    res.status(500).json({ message: "Could not save staff note." });
  }
});

app.delete("/api/staff/:id", async (req, res) => {
  try {
    const buildingId = getBuildingId(req);
    const data = await readData();
    const member = filterByBuilding(data.staff, buildingId).find(staff => staff.id === req.params.id);
    if (member && (Object.keys(member.payroll || {}).length || finance.legacy(member.advanceTaken) ||
      (member.paymentStatus || member.salaryStatus) === "Paid")) {
      return res.status(409).json({ message: "This staff record contains payroll history and cannot be deleted." });
    }
    const updatedStaff = data.staff.filter(
      (staff) => !(staff.id === req.params.id && (staff.buildingId || DEFAULT_BUILDING_ID) === buildingId)
    );

    if (updatedStaff.length === data.staff.length) {
      return res.status(404).json({ message: "Staff member not found." });
    }

    data.staff = updatedStaff;
    await writeData(data);
    res.json({ message: "Staff deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Could not delete staff." });
  }
});

app.get("/api/ration", async (req, res) => {
  try {
    const data = await readData();
    res.json(filterByBuilding(data.rationInventory, getBuildingId(req)));
  } catch (error) {
    res.status(500).json({ message: "Could not load ration inventory." });
  }
});

app.post("/api/ration", async (req, res) => {
  try {
    const validation = validateRationData(req.body);
    if (validation.error) {
      return res.status(400).json({ message: validation.error });
    }

    const data = await readData();
    const newItem = {
      id: Date.now().toString(),
      buildingId: getBuildingId(req),
      ...validation.rationData
    };

    data.rationInventory.push(newItem);
    await writeData(data);
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ message: "Could not save ration item." });
  }
});

app.put("/api/ration/:id", async (req, res) => {
  try {
    const validation = validateRationData(req.body);
    if (validation.error) {
      return res.status(400).json({ message: validation.error });
    }

    const buildingId = getBuildingId(req);
    const data = await readData();
    const itemIndex = data.rationInventory.findIndex(
      (item) => item.id === req.params.id && (item.buildingId || DEFAULT_BUILDING_ID) === buildingId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ message: "Ration item not found." });
    }

    data.rationInventory[itemIndex] = {
      id: data.rationInventory[itemIndex].id,
      buildingId: data.rationInventory[itemIndex].buildingId || buildingId,
      notesHistory: Array.isArray(data.rationInventory[itemIndex].notesHistory)
        ? data.rationInventory[itemIndex].notesHistory
        : [],
      ...validation.rationData
    };

    await writeData(data);
    res.json(data.rationInventory[itemIndex]);
  } catch (error) {
    res.status(500).json({ message: "Could not update ration item." });
  }
});

app.patch("/api/ration/:id/move-to-storage", async (req, res) => {
  try {
    const buildingId = getBuildingId(req);
    const data = await readData();
    const item = data.rationInventory.find(
      (rationItem) => rationItem.id === req.params.id && (rationItem.buildingId || DEFAULT_BUILDING_ID) === buildingId
    );

    if (!item) {
      return res.status(404).json({ message: "Ration item not found." });
    }

    item.location = "storage";
    item.purchaseStatus = "In Storage";
    await writeData(data);
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: "Could not move ration item." });
  }
});

app.post("/api/ration/:id/notes", async (req, res) => {
  try {
    const buildingId = getBuildingId(req);
    const data = await readData();
    const item = data.rationInventory.find(
      (rationItem) => rationItem.id === req.params.id && (rationItem.buildingId || DEFAULT_BUILDING_ID) === buildingId
    );

    if (!item) {
      return res.status(404).json({ message: "Ration item not found." });
    }

    const noteEntry = createNoteEntry(req.body.text, item.buildingId || buildingId);
    if (noteEntry.error) {
      return res.status(400).json({ message: noteEntry.error });
    }

    item.notesHistory = Array.isArray(item.notesHistory) ? item.notesHistory : [];
    item.notesHistory.push(noteEntry.note);
    await writeData(data);

    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: "Could not save ration note." });
  }
});

app.delete("/api/ration/:id", async (req, res) => {
  try {
    const buildingId = getBuildingId(req);
    const data = await readData();
    const updatedInventory = data.rationInventory.filter(
      (item) => !(item.id === req.params.id && (item.buildingId || DEFAULT_BUILDING_ID) === buildingId)
    );

    if (updatedInventory.length === data.rationInventory.length) {
      return res.status(404).json({ message: "Ration item not found." });
    }

    data.rationInventory = updatedInventory;
    await writeData(data);
    res.json({ message: "Ration item deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Could not delete ration item." });
  }
});

app.get("/api/expenses", async (req, res) => {
  try {
    const data = await readData();
    const buildingId = getBuildingId(req);
    const totalAvailable = filterByBuilding(data.expenses, buildingId).filter(isActiveExpense).length;
    const expenses = filterExpensesForRequest(data.expenses, buildingId, req.query);
    res.json({
      success: true,
      expenses,
      totalAvailable,
      filteredCount: expenses.length,
      dashboard: buildExpenseDashboard(data, buildingId, req.query)
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not load expenses." });
  }
});

app.get("/api/expenses/dashboard", async (req, res) => {
  try {
    const data = await readData();
    const buildingId = getBuildingId(req);
    res.json({ success: true, ...buildExpenseDashboard(data, buildingId, req.query) });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not load expense dashboard." });
  }
});

app.post("/api/expenses", async (req, res) => {
  createExpenseRecord(req, res);
});

app.post("/api/expenses/:id/payroll-link", async (req, res) => {
  try {
    const data = await readData();
    const expenses = filterByBuilding(data.expenses, getBuildingId(req)).filter(isActiveExpense);
    const entry = expenses.find(item => item.id === req.params.id && item.category === "Staff Salary" && !item.payrollRecordId);
    const payment = expenses.find(item => item.id === req.body.transactionId && item.payrollRecordId && item.transactionStatus === "Posted");
    if (!entry || !payment) return res.status(404).json({ message: "Salary expense or payroll payment not found." });
    if (entry.linkedPayrollExpenseId === payment.id) return res.json({ success: true, expense: entry });
    if (entry.linkedPayrollExpenseId || expenses.some(item => item.linkedPayrollExpenseId === payment.id) ||
        finance.paise(entry.amount) !== payment.amountPaise) {
      return res.status(409).json({ message: "Select an unlinked payroll payment with the same exact amount." });
    }
    entry.linkedPayrollExpenseId = payment.id;
    entry.payrollLinkedAt = new Date().toISOString();
    entry.payrollLinkedBy = req.owner.id;
    await writeData(data);
    return res.json({ success: true, expense: entry });
  } catch (error) {
    return res.status(500).json({ message: "Could not link salary expense." });
  }
});

app.put("/api/expenses/:id", async (req, res) => {
  try {
    const data = await readData();
    const buildingId = getBuildingId(req);
    const index = data.expenses.findIndex(
      (expense) => expense.id === req.params.id && (expense.buildingId || DEFAULT_BUILDING_ID) === buildingId
    );

    if (index === -1 || !isActiveExpense(data.expenses[index])) {
      return res.status(404).json({ success: false, message: "Expense not found." });
    }
    if (!payroll.isAccrualExpense(data.expenses[index])) return res.status(409).json({ message: "Manage linked entries from Staff payroll." });

    const title = String(req.body.title || "").trim();
    const category = String(req.body.category || "").trim();
    const amount = Number(req.body.amount);
    const date = String(req.body.date || "").trim();
    const paymentMode = String(req.body.paymentMode || "").trim();
    const notes = String(req.body.notes || "").trim();

    if (!title || !category || !date || !paymentMode || Number.isNaN(amount) || amount <= 0) {
      return res.status(400).json({ success: false, message: "Please fill all required expense details." });
    }

    data.expenses[index] = {
      ...data.expenses[index],
      buildingId,
      title,
      category,
      amount,
      date,
      paymentMode,
      notes,
      updatedAt: getTodayDate()
    };

    await writeData(data);
    res.json({ success: true, expense: data.expenses[index], dashboard: buildExpenseDashboard(data, buildingId, req.query) });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not update expense." });
  }
});

app.delete("/api/expenses/:id", async (req, res) => {
  try {
    const data = await readData();
    const buildingId = getBuildingId(req);
    const expense = data.expenses.find(
      (item) => item.id === req.params.id && (item.buildingId || DEFAULT_BUILDING_ID) === buildingId
    );

    if (!expense || !isActiveExpense(expense)) {
      return res.status(404).json({ success: false, message: "Expense not found." });
    }
    if (!payroll.isAccrualExpense(expense)) return res.status(409).json({ message: "Manage linked entries from Staff payroll." });

    expense.deleted = true;
    expense.deletedAt = getTodayDate();
    await writeData(data);
    res.json({ success: true, expense, dashboard: buildExpenseDashboard(data, buildingId, req.query) });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not delete expense." });
  }
});

app.get("/api/invoices", async (req, res) => {
  try {
    const buildingId = getBuildingId(req);
    const data = await readData();
    const invoices = filterByBuilding(data.invoices, buildingId)
      .slice()
      .sort((a, b) => String(b.billingMonth || "").localeCompare(String(a.billingMonth || "")));

    res.set("Cache-Control", "no-store");
    res.json({
      success: true,
      invoices
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not load invoices." });
  }
});

app.post("/api/invoices/electricity-correction", async (req, res) => {
  try {
    const buildingId = getBuildingId(req);
    const data = await readData();
    const tenant = filterByBuilding(data.tenants, buildingId).find(item => String(item.id) === req.body.tenantId);
    const sources = [...data.roomElectricity, ...data.sharedMeterGroups, ...data.commonMeterEntries];
    const source = filterByBuilding(sources, buildingId).find(item => item.id === req.body.sourceId);
    const allocation = source?.allocations?.find(item => item.id === req.body.tenantId);
    if (!tenant || !allocation?.amountPaise) return res.status(404).json({ message: "Saved electricity allocation not found." });
    const reason = typeof req.body.reason === "string" ? req.body.reason.trim() : "";
    if (req.body.approved !== true || !reason || reason.length > 500) return res.status(400).json({ message: "Approve the separate electricity charge and record a reason." });
    const invoices = getArchiveInvoices(data, tenant, buildingId);
    const existing = invoices.find(invoice => invoice.electricityCorrection?.sourceId === source.id);
    if (existing) return res.json({ success: true, invoice: existing, replayed: true });
    const recurring = invoices.filter(invoice => invoice.billingMonth === source.month);
    if ((!recurring.length && isActiveTenant(tenant)) || recurring.some(invoice =>
      finance.legacy(invoice.electricityBill) || invoice.electricityRoomSourceIds?.includes(source.id) ||
      invoice.commonMeterEntries?.some(entry => entry.id === source.id))) {
      return res.status(409).json({ message: "Invoice generation or manual reconciliation is required. The saved allocation may already be billed." });
    }
    const isCommon = data.commonMeterEntries.includes(source);
    const total = finance.rupees(allocation.amountPaise);
    const invoice = {
      id: require("node:crypto").randomUUID(), type: "electricity-correction", tenantId: tenant.id,
      tenantName: tenant.name, buildingId, room: tenant.room, dueDate: getTodayDate(), calculationMonth: source.month,
      calculationDate: new Date().toISOString(), createdAt: new Date().toISOString(), rentAmount: 0, previousDue: 0,
      roomElectricity: isCommon ? 0 : total, commonMeterShare: isCommon ? total : 0,
      electricityBill: total, finalElectricity: total, totalAmount: total, totalPayable: total, finalInvoiceAmount: total,
      paidAmount: 0, remainingAmount: total, paymentStatus: "Unpaid", payments: [], finalized: true,
      electricityCorrection: { sourceId: source.id, amountPaise: allocation.amountPaise, actorId: req.owner.id, reason }
    };
    data.invoices.push(invoice);
    await writeData(data);
    return res.status(201).json({ success: true, invoice });
  } catch {
    return res.status(500).json({ message: "Could not record the electricity correction." });
  }
});

app.post("/api/invoices/generate", async (req, res) => {
  try {
    console.log("Generating invoices");
    const buildingId = getBuildingId(req);
    const month = req.body && req.body.month ? String(req.body.month) : getCurrentMonth();
    if (!electricity.validMonth(month) || month > getCurrentMonth()) return res.status(400).json({ message: "Enter a valid billing month." });
    const data = await readData();
    const settings = await readSettings();
    const tenants = filterByBuilding(data.tenants, buildingId).filter(isActiveTenant);
    const roomElectricity = filterByBuilding(data.roomElectricity, buildingId);
    const sharedMeterGroups = filterByBuilding(data.sharedMeterGroups, buildingId);
    const commonMeterEntries = filterByBuilding(data.commonMeterEntries, buildingId);
    const useSharedMeterBilling =
      settings.electricityBillingEnabled !== false &&
      settings.electricityTrackingMode !== "tenant" &&
      settings.electricityBillingType === "shared-meter-groups";
    console.log("Latest room electricity:", roomElectricity);
    console.log("Latest shared meter groups:", sharedMeterGroups);
    console.log("Latest common meter entries:", commonMeterEntries);
    const generatedInvoices = [];
    const skippedInvoices = [];
    const electricityReview = [];
    const monthRooms = roomElectricity.filter(entry => entry.month === month);
    const monthShared = sharedMeterGroups.filter(entry => entry.month === month);
    const monthCommon = commonMeterEntries.filter(entry => entry.month === month);
    const legacyCommon = monthCommon.some(entry => !Array.isArray(entry.allocations) && finance.legacy(entry.totalBill) > 0);
    const activeIds = new Set(tenants.map(tenant => String(tenant.id)));
    const corrections = new Set(filterByBuilding(data.invoices, buildingId).filter(invoice => invoice.electricityCorrection)
      .map(invoice => JSON.stringify([String(invoice.tenantId), invoice.electricityCorrection.sourceId])));
    const corrected = (tenantId, sourceId) => corrections.has(JSON.stringify([String(tenantId), sourceId]));
    for (const entry of [...monthRooms, ...monthShared, ...monthCommon]) {
      for (const allocation of entry.allocations || []) {
        if (allocation.amountPaise && !activeIds.has(allocation.id) && !corrected(allocation.id, entry.id)) {
          const prior = filterByBuilding(data.invoices, buildingId).filter(invoice =>
            String(invoice.tenantId) === allocation.id && invoice.billingMonth === month);
          if (prior.some(invoice => invoice.electricityRoomSourceIds?.includes(entry.id) ||
              invoice.commonMeterEntries?.some(item => item.id === entry.id))) continue;
          electricityReview.push({ sourceId: entry.id, tenantId: allocation.id, amountPaise: allocation.amountPaise,
            canCorrect: !prior.some(invoice => finance.legacy(invoice.electricityBill)), reason: "Participant no longer active" });
        }
      }
    }

    tenants.forEach((tenant) => {
      const roomEntry =
        settings.electricityBillingEnabled !== false &&
        settings.electricityTrackingMode !== "tenant" &&
        !useSharedMeterBilling
          ? getLatestRoomElectricityEntry(data.roomElectricity, tenant.room, buildingId, month)
          : null;
      const occupants = getRoomOccupants(tenants, tenant, buildingId);
      const frozenRoom = [...monthRooms, ...monthShared].filter(entry => !corrected(tenant.id, entry.id) &&
        entry.allocations?.some(item => item.id === String(tenant.id)));
      const legacyRoom = roomEntry && !Array.isArray(roomEntry.allocations);
      const sharedForRoom = useSharedMeterBilling && getLatestSharedMeterGroupForRoom(monthShared, tenant.room, buildingId, month);
      if (legacyCommon || (sharedForRoom && !Array.isArray(sharedForRoom.allocations) && finance.legacy(sharedForRoom.totalBill) > 0) ||
          (legacyRoom && !roomEntry.participantTenantIds?.length && finance.legacy(roomEntry.totalBill) > 0)) {
        electricityReview.push({ tenantId: tenant.id, reason: "Historical electricity has no verified participant allocation" });
        return;
      }
      const roomElectricityShare = frozenRoom.length
        ? finance.rupees(frozenRoom.reduce((sum, entry) => sum + (entry.allocations.find(item => item.id === String(tenant.id))?.amountPaise || 0), 0))
        : useSharedMeterBilling
          ? 0
          : legacyRoom
            ? getRoomElectricityShareForEntry(tenant, tenants, roomEntry, buildingId)
            : settings.electricityBillingEnabled !== false && settings.electricityTrackingMode === "tenant"
              ? Number(normalizeElectricityEntries(tenant).find(entry => entry.month === month)?.totalBill || 0)
              : 0;
      const electricitySnapshot = buildElectricitySnapshot(tenant, tenants, {
        buildingId,
        month,
        settings,
        roomElectricity: roomElectricityShare,
        commonMeterEntries: commonMeterEntries.filter(entry => !corrected(tenant.id, entry.id))
      });
      const nextInvoice = buildMonthlyInvoice(tenant, month, buildingId, settings, electricitySnapshot);
      nextInvoice.electricityRoomSourceIds = frozenRoom.map(entry => entry.id);
      console.log("Occupants:", occupants.map((occupant) => ({
        id: occupant.id,
        name: occupant.name,
        room: occupant.room
      })));
      console.log("Electricity share:", nextInvoice.electricityBill);
      console.log("Final invoice total:", nextInvoice.totalAmount);
      const existingInvoice = data.invoices.find(
        (invoice) =>
          invoice.id === nextInvoice.id ||
          (
            invoice.tenantId === nextInvoice.tenantId &&
            invoice.billingMonth === nextInvoice.billingMonth &&
            (invoice.buildingId || DEFAULT_BUILDING_ID) === buildingId
          )
      );

      if (!existingInvoice) {
        data.invoices.push(nextInvoice);
        generatedInvoices.push(nextInvoice);
        return;
      }
      if (finance.legacy(existingInvoice.electricityBill) !== finance.legacy(nextInvoice.electricityBill)) {
        const missing = [...frozenRoom, ...monthCommon.filter(entry => !corrected(tenant.id, entry.id))];
        const safe = !finance.legacy(existingInvoice.electricityBill) && missing.filter(entry =>
          entry.allocations?.some(item => item.id === String(tenant.id) && item.amountPaise));
        if (safe?.length) for (const entry of safe) electricityReview.push({ tenantId: tenant.id,
          sourceId: entry.id, amountPaise: entry.allocations.find(item => item.id === String(tenant.id)).amountPaise,
          canCorrect: true, reason: "Finalized invoice has no electricity charge" });
        else electricityReview.push({ tenantId: tenant.id, invoiceId: existingInvoice.id, reason: "Finalized invoice differs from saved electricity allocation" });
      }

      console.log("Skipping existing invoice", {
        invoiceId: existingInvoice.id,
        tenantId: existingInvoice.tenantId,
        billingMonth: existingInvoice.billingMonth
      });
      console.log("Preventing historical recalculation", {
        type: "invoice-generation",
        invoiceId: existingInvoice.id,
        tenantId: existingInvoice.tenantId,
        billingMonth: existingInvoice.billingMonth
      });
      console.log("Invoice locked from regeneration", {
        invoiceId: existingInvoice.id,
        locked: isInvoiceLockedFromAutomaticUpdates(existingInvoice),
        finalized: existingInvoice.finalized === true,
        paymentStatus: existingInvoice.paymentStatus
      });
      console.log("Invoice electricity locked", {
        invoiceId: existingInvoice.id,
        roomElectricity: existingInvoice.roomElectricity,
        commonMeterShare: existingInvoice.commonMeterShare,
        finalElectricity: existingInvoice.finalElectricity
      });
      skippedInvoices.push(existingInvoice);
    });

    await writeData(data);

    res.status(201).json({
      success: true,
      invoices: generatedInvoices,
      skippedInvoices,
      electricityReview,
      message: electricityReview.length ? `${generatedInvoices.length} invoices generated. ${electricityReview.length} electricity items require review; existing invoices were not changed.` : skippedInvoices.length > 0
        ? `${generatedInvoices.length} invoice${generatedInvoices.length === 1 ? "" : "s"} generated. ${skippedInvoices.length} existing invoice${skippedInvoices.length === 1 ? "" : "s"} skipped.`
        : `${generatedInvoices.length} invoice${generatedInvoices.length === 1 ? "" : "s"} generated.`
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not generate invoices." });
  }
});

async function settleInvoice(req, res, invoiceId, input) {
  try {
    const buildingId = getBuildingId(req);
    const data = await readData();
    const invoice = data.invoices.find(item => item.id === invoiceId && (item.buildingId || DEFAULT_BUILDING_ID) === buildingId);
    if (!invoice) return res.status(404).json({ success: false, message: "Invoice not found." });

    const key = req.get("Idempotency-Key");
    if (!/^[a-zA-Z0-9_-]{16,128}$/.test(key || "")) {
      return res.status(400).json({ success: false, message: "A valid Idempotency-Key is required. Refresh the application and retry." });
    }
    const digest = createHash("sha256").update(JSON.stringify([
      buildingId, invoiceId, input.type, input.amount, input.adjustmentAmount, input.notes, input.paymentId, input.paymentMode
    ])).digest("hex");
    const receipt = data.invoices.flatMap(item => finance.snapshot(item).settlementEvents || [])
      .find(event => event.requestKey === key);
    if (receipt && receipt.requestDigest !== digest) {
      return res.status(409).json({ success: false, message: "This payment request ID has already been used for a different operation." });
    }
    if (!receipt) {
      finance.record(invoice, input, { key, digest, actorId: req.owner.id, date: getTodayDate() });
      await writeData(data);
    } else {
      const events = finance.snapshot(invoice).settlementEvents;
      finance.project(invoice, events.indexOf(receipt) + 1);
    }
    const tenant = data.tenants.find(item => item.id === invoice.tenantId && (item.buildingId || DEFAULT_BUILDING_ID) === buildingId);
    return res.json({ success: true, invoice, tenant, replayed: Boolean(receipt) });
  } catch (error) {
    if (error.financialValidation) return res.status(400).json({ success: false, message: error.message });
    console.error("[invoice settlement] failed", error);
    return res.status(500).json({ success: false, message: "Could not save the settlement. Retry the same request before making another payment." });
  }
}

function handleInvoicePayment(req, res, forceFullPayment = false) {
  const body = req.body || {};
  const paymentId = body.paymentId || body.reversePaymentId;
  if (body.type === "reverse" || body.action === "reverse" || body.reverse === true || paymentId) {
    return reverseInvoicePaymentTransaction(req, res, req.params.id, paymentId);
  }
  return settleInvoice(req, res, req.params.id, {
    type: body.type || (forceFullPayment ? "full" : "partial"),
    amount: body.amount, adjustmentAmount: body.adjustmentAmount, notes: body.notes, paymentMode: body.paymentMode
  });
}

function reverseInvoicePaymentTransaction(req, res, invoiceId, paymentId) {
  return settleInvoice(req, res, invoiceId, { type: "reverse", paymentId, notes: req.body?.notes });
}

app.post("/api/invoices/:id/pay", (req, res) => {
  handleInvoicePayment(req, res, !req.body || req.body.amount === undefined);
});

app.patch("/api/invoices/:id/pay", (req, res) => {
  handleInvoicePayment(req, res, !req.body || req.body.amount === undefined);
});

app.patch("/api/invoices/:id/payment", (req, res) => {
  handleInvoicePayment(req, res, false);
});

app.post("/api/invoices/:id/payments/:paymentId/reverse", async (req, res) => {
  reverseInvoicePaymentTransaction(req, res, req.params.id, req.params.paymentId);
});

app.post("/api/invoices/:id/payments/:paymentId/undo", async (req, res) => {
  reverseInvoicePaymentTransaction(req, res, req.params.id, req.params.paymentId);
});

app.get("/api/staff-dashboard", async (req, res) => {
  try {
    const data = await readData();
    const buildingId = getBuildingId(req);
    const staffList = filterByBuilding(data.staff, buildingId);
    const rationInventory = filterByBuilding(data.rationInventory, buildingId);
    const salary = payroll.summarize(staffList, getTodayDate().slice(0, 7));
    const lowStockItems = rationInventory.filter(
      (item) => Number(item.currentQuantity || 0) < Number(item.minimumRequiredQuantity || 0)
    ).length;
    const itemsToPurchase = rationInventory.filter((item) => item.location === "purchase").length;
    const estimatedRationExpense = rationInventory
      .filter((item) => item.location === "purchase")
      .reduce((sum, item) => sum + Number(item.cost || 0), 0);

    res.json({
      totalStaff: staffList.length,
      ...salary,
      totalInventoryItems: rationInventory.length,
      lowStockItems,
      itemsToPurchase,
      monthlyOperationalExpense: sumMoney([salary.totalSalaryExpense, estimatedRationExpense], amount => amount)
    });
  } catch (error) {
    res.status(500).json({ message: "Could not load staff dashboard." });
  }
});

app.get("/api/dashboard", async (req, res) => {
  try {
    const settings = await readSettings();
    const data = await readData();
    const buildingId = getBuildingId(req);
    const tenants = (settings.dashboardScope === "all" ? data.tenants : filterByBuilding(data.tenants, buildingId)).filter(isActiveTenant);
    const invoices =
      settings.dashboardScope === "all" ? data.invoices : filterByBuilding(data.invoices, buildingId);
    const invoiceStates = tenants.map((tenant) =>
      getTenantInvoiceState(tenant, invoices, settings.dashboardScope === "all" ? "" : buildingId)
    );
    const totalRent = invoiceStates.reduce((sum, state) => sum + state.paidAmount, 0);
    const unpaidTenants = invoiceStates.filter((state) => state.status === "Unpaid" || state.status === "Partial");
    const totalPendingRent = invoiceStates.reduce((sum, state) => sum + state.remainingAmount, 0);
    const scopedCommonMeterEntries =
      settings.dashboardScope === "all" ? data.commonMeterEntries : filterByBuilding(data.commonMeterEntries, buildingId);
    const commonMeterCollection = settings.commonMeterBillingEnabled === true
      ? scopedCommonMeterEntries.reduce((sum, entry) => sum + Number(entry.totalBill || 0), 0)
      : 0;
    const totalElectricityCollection = settings.electricityBillingEnabled === false
      ? 0
      : settings.electricityTrackingMode === "tenant"
        ? tenants.reduce((sum, tenant) => sum + totalElectricityBill(tenant), 0) + commonMeterCollection
        : settings.electricityBillingType === "shared-meter-groups"
          ? (settings.dashboardScope === "all" ? data.sharedMeterGroups : filterByBuilding(data.sharedMeterGroups, buildingId))
              .reduce((sum, group) => sum + Number(group.totalBill || 0), 0) + commonMeterCollection
          : (settings.dashboardScope === "all" ? data.roomElectricity : filterByBuilding(data.roomElectricity, buildingId))
              .reduce((sum, entry) => sum + Number(entry.totalBill || 0), 0) + commonMeterCollection;

    res.json({
      totalTenants: tenants.length,
      totalRent,
      totalPendingRent,
      unpaidTenants: unpaidTenants.length,
      totalElectricityCollection
    });
  } catch (error) {
    res.status(500).json({ message: "Could not load dashboard." });
  }
});

app.get("/api/analytics", async (req, res) => {
  try {
    const data = await readData();
    const settings = await readSettings();
    const buildingId = getBuildingId(req);
    const scopedData = getScopedData(data, settings, buildingId);
    const tenants = scopedData.tenants;
    const staffList = scopedData.staff;
    const rationInventory = scopedData.rationInventory;
    const expenses = scopedData.expenses;
    const invoices = scopedData.invoices;
    const occupiedRooms = new Set(tenants.map((tenant) => String(tenant.room || "").trim()).filter(Boolean)).size;
    const invoiceStates = tenants.map((tenant) =>
      getTenantInvoiceState(tenant, invoices, settings.dashboardScope === "all" ? "" : buildingId)
    );
    const monthlyRentCollected = sumMoney(invoiceStates, state => state.paidAmount);
    const pendingRent = sumMoney(invoiceStates, state => state.remainingAmount);
    const commonMeterBills = settings.commonMeterBillingEnabled === true
      ? scopedData.commonMeterEntries.reduce((sum, entry) => sum + Number(entry.totalBill || 0), 0)
      : 0;
    const monthlyElectricityBills = settings.electricityBillingEnabled === false
      ? 0
      : settings.electricityTrackingMode === "tenant"
        ? tenants.reduce((sum, tenant) => sum + totalElectricityBill(tenant), 0) + commonMeterBills
        : settings.electricityBillingType === "shared-meter-groups"
          ? scopedData.sharedMeterGroups.reduce((sum, group) => sum + Number(group.totalBill || 0), 0) + commonMeterBills
          : scopedData.roomElectricity.reduce((sum, entry) => sum + Number(entry.totalBill || 0), 0) + commonMeterBills;
    const salary = payroll.summarize(staffList, getTodayDate().slice(0, 7));
    const staffExpense = salary.totalSalaryExpense;
    const rationExpense = rationInventory
      .filter((item) => item.location === "purchase")
      .reduce((sum, item) => sum + Number(item.cost || 0), 0);
    const operationalExpenses = sumMoney(expenses.filter(isActiveExpense).filter(payroll.isAccrualExpense), expense => expense.amount || expense.cost);
    const monthlyExpenses = sumMoney([staffExpense, monthlyElectricityBills, rationExpense, operationalExpenses], amount => amount);
    const estimatedMonthlyProfit = finance.rupees(finance.legacy(monthlyRentCollected) - finance.legacy(monthlyExpenses));

    res.json({
      totalTenants: tenants.length,
      occupiedRooms,
      monthlyRentCollected,
      pendingRent,
      monthlyElectricityBills,
      staffExpense,
      payroll: salary,
      legacyPayrollUnlinked: payroll.legacyUnlinked(staffList),
      rationExpense,
      operationalExpenses,
      monthlyExpenses,
      unlinkedSalaryExpenses: expenses.filter(isActiveExpense)
        .filter(expense => expense.category === "Staff Salary" && payroll.isAccrualExpense(expense)).length,
      estimatedMonthlyProfit
    });
  } catch (error) {
    res.status(500).json({ message: "Could not load analytics." });
  }
});

app.get("/api/visual-analytics", async (req, res) => {
  try {
    const data = await readData();
    const settings = await readSettings();
    const buildings = await readBuildings();
    const analytics = buildVisualAnalytics(data, settings, getBuildingId(req), buildings);
    res.set("Cache-Control", "no-store");
    res.json({
      success: true,
      ...analytics
    });
  } catch (error) {
    res.status(500).json({ message: "Could not load visual analytics." });
  }
});

app.get("/api/analytics/occupancy", async (req, res) => {
  const selectedBuildingId = getBuildingId(req);
  console.log("[analytics/occupancy] incoming request", {
    query: req.query,
    selectedBuildingId
  });

  try {
    const data = await readData();
    const settings = await readSettings();
    console.log("[analytics/occupancy] settings loaded", settings);

    const scopedData = getScopedData(data, settings, selectedBuildingId);
    console.log("[analytics/occupancy] scoped data counts", {
      tenants: scopedData.tenants.length,
      staff: scopedData.staff.length,
      ration: scopedData.rationInventory.length,
      expenses: scopedData.expenses.length
    });

    const occupancy = buildRoomAnalytics(scopedData.rooms, scopedData.tenants, scopedData.invoices);
    console.log("[analytics/occupancy] generated room data", occupancy.rooms);

    const responseJson = {
      success: true,
      scope: settings.dashboardScope,
      rooms: occupancy.rooms,
      occupancyPercentage: occupancy.occupancyPercentage,
      occupiedRooms: occupancy.occupiedRooms,
      totalRooms: occupancy.totalRooms
    };
    console.log("[analytics/occupancy] final response", responseJson);

    res.set("Cache-Control", "no-store");
    res.json(responseJson);
  } catch (error) {
    console.error("[analytics/occupancy] failed", error);
    res.status(500).json({
      success: false,
      message: "Could not load occupancy data."
    });
  }
});

app.use("/api", (req, res) => {
  if (req.method === "POST" && req.path === "/expenses") {
    console.log("[api fallback] handling expense create route", req.originalUrl);
    return createExpenseRecord(req, res);
  }

  res.status(404).json({
    success: false,
    message: `API route not found: ${req.method} ${req.originalUrl}`
  });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  const status = Number(error.status);
  res.status(status >= 400 && status < 600 ? status : 500).json({
    success: false,
    message: status === 413 ? 'Request is too large.' : 'The request could not be processed.'
  });
});

if (require.main === module) {
  app.listen(PORT, process.env.PG_HOST || '127.0.0.1', () => {
    process.stdout.write(`PG Management login: http://127.0.0.1:${PORT}/login\n`);
  });
}

module.exports = app;
