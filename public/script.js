const privateDiagnostics = { log() {}, warn() {}, error() {} };
const tenantForm = document.getElementById("tenantForm");
const message = document.getElementById("message");
const tenantTableBody = document.getElementById("tenantTableBody");
const tenantMobileCards = document.getElementById("tenantMobileCards");
const totalTenants = document.getElementById("totalTenants");
const totalRent = document.getElementById("totalRent");
const pendingRent = document.getElementById("pendingRent");
const unpaidTenants = document.getElementById("unpaidTenants");
const electricityCollection = document.getElementById("electricityCollection");
const privacyToggleButtons = document.querySelectorAll(".privacy-toggle");
const tenantModal = document.getElementById("tenantModal");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const personalTabButton = document.getElementById("personalTabButton");
const rentTabButton = document.getElementById("rentTabButton");
const electricityTabButton = document.getElementById("electricityTabButton");
const documentsTabButton = document.getElementById("documentsTabButton");
const notesTabButton = document.getElementById("notesTabButton");
const tenantModalTabs = tenantModal?.querySelector(".modal-tabs");
const tenantModalBody = tenantModal?.querySelector(".modal-body");
const personalPanel = document.getElementById("personalPanel");
const rentPanel = document.getElementById("rentPanel");
const electricityPanel = document.getElementById("electricityPanel");
const documentsPanel = document.getElementById("documentsPanel");
const notesPanel = document.getElementById("notesPanel");
const personalInfoGrid = document.getElementById("personalInfoGrid");
const rentInfoGrid = document.getElementById("rentInfoGrid");
const tenantInvoiceHistory = document.getElementById("tenantInvoiceHistory");
const electricitySummaryGrid = document.getElementById("electricitySummaryGrid");
const documentsInfoGrid = document.getElementById("documentsInfoGrid");
const modalUpdateRentButton = document.getElementById("modalUpdateRentButton");
const toggleReadingForm = document.getElementById("toggleReadingForm");
const readingForm = document.getElementById("readingForm");
const readingRoom = document.getElementById("readingRoom");
const readingRoomLabel = document.getElementById("readingRoomLabel");
const readingMonth = document.getElementById("readingMonth");
const readingPrevious = document.getElementById("readingPrevious");
const readingCurrent = document.getElementById("readingCurrent");
const readingRate = document.getElementById("readingRate");
const readingUnitsPreview = document.getElementById("readingUnitsPreview");
const readingBillPreview = document.getElementById("readingBillPreview");
const readingMessage = document.getElementById("readingMessage");
const roomElectricityOverview = document.getElementById("roomElectricityOverview");
const electricityHistory = document.getElementById("electricityHistory");
const electricityBillingTypeRoom = document.getElementById("electricityBillingTypeRoom");
const electricityBillingTypeShared = document.getElementById("electricityBillingTypeShared");
const sharedMeterSection = document.getElementById("sharedMeterSection");
const toggleSharedMeterForm = document.getElementById("toggleSharedMeterForm");
const sharedMeterForm = document.getElementById("sharedMeterForm");
const sharedGroupName = document.getElementById("sharedGroupName");
const sharedMeterNumber = document.getElementById("sharedMeterNumber");
const sharedLinkedRooms = document.getElementById("sharedLinkedRooms");
const sharedMeterMonth = document.getElementById("sharedMeterMonth");
const sharedPreviousReading = document.getElementById("sharedPreviousReading");
const sharedCurrentReading = document.getElementById("sharedCurrentReading");
const sharedRatePerUnit = document.getElementById("sharedRatePerUnit");
const sharedSplitType = document.getElementById("sharedSplitType");
const sharedUnitsPreview = document.getElementById("sharedUnitsPreview");
const sharedBillPreview = document.getElementById("sharedBillPreview");
const sharedMeterMessage = document.getElementById("sharedMeterMessage");
const sharedMeterGroupsList = document.getElementById("sharedMeterGroupsList");
const commonMeterSection = document.getElementById("commonMeterSection");
const toggleCommonMeterForm = document.getElementById("toggleCommonMeterForm");
const commonMeterForm = document.getElementById("commonMeterForm");
const commonMeterName = document.getElementById("commonMeterName");
const commonMeterMonth = document.getElementById("commonMeterMonth");
const commonPreviousReading = document.getElementById("commonPreviousReading");
const commonCurrentReading = document.getElementById("commonCurrentReading");
const commonRatePerUnit = document.getElementById("commonRatePerUnit");
const commonUnitsPreview = document.getElementById("commonUnitsPreview");
const commonBillPreview = document.getElementById("commonBillPreview");
const commonMeterMessage = document.getElementById("commonMeterMessage");
const commonMeterHistory = document.getElementById("commonMeterHistory");
const tenantNotesForm = document.getElementById("tenantNotesForm");
const tenantNotes = document.getElementById("tenantNotes");
const tenantNotesMessage = document.getElementById("tenantNotesMessage");
const notesModal = document.getElementById("notesModal");
const closeNotesModal = document.getElementById("closeNotesModal");
const notesModalTitle = document.getElementById("notesModalTitle");
const notesHistory = document.getElementById("notesHistory");
const notesHistoryForm = document.getElementById("notesHistoryForm");
const newHistoryNote = document.getElementById("newHistoryNote");
const notesHistoryMessage = document.getElementById("notesHistoryMessage");
const formTitle = document.getElementById("formTitle");
const submitButton = document.getElementById("submitButton");
const cancelEditButton = document.getElementById("cancelEditButton");
const billingCycleDate = document.getElementById("billingCycleDate");
const generateInvoicesButton = document.getElementById("generateInvoicesButton");
const sendPendingInvoicesButton = document.getElementById("sendPendingInvoicesButton");
const invoiceMessage = document.getElementById("invoiceMessage");
const invoiceModal = document.getElementById("invoiceModal");
const closeInvoiceModal = document.getElementById("closeInvoiceModal");
const invoiceModalTitle = document.getElementById("invoiceModalTitle");
const currentInvoiceTabButton = document.getElementById("currentInvoiceTabButton");
const invoiceHistoryTabButton = document.getElementById("invoiceHistoryTabButton");
const currentInvoicePanel = document.getElementById("currentInvoicePanel");
const invoiceHistoryPanel = document.getElementById("invoiceHistoryPanel");
const currentInvoiceContent = document.getElementById("currentInvoiceContent");
const tenantInvoiceModalList = document.getElementById("tenantInvoiceModalList");
const tenantInvoiceModalMessage = document.getElementById("tenantInvoiceModalMessage");
const invoiceStatusFilter = document.getElementById("invoiceStatusFilter");
const invoiceMonthFilter = document.getElementById("invoiceMonthFilter");
const resetInvoiceFilters = document.getElementById("resetInvoiceFilters");
const paymentSettlementModal = document.getElementById("paymentSettlementModal");
const closePaymentSettlementModal = document.getElementById("closePaymentSettlementModal");
const cancelPaymentSettlement = document.getElementById("cancelPaymentSettlement");
const paymentSettlementForm = document.getElementById("paymentSettlementForm");
const paymentSettlementSummary = document.getElementById("paymentSettlementSummary");
const settlementAmount = document.getElementById("settlementAmount");
const settlementAmountGroup = document.getElementById("settlementAmountGroup");
const settlementAdjustment = document.getElementById("settlementAdjustment");
const settlementAdjustmentGroup = document.getElementById("settlementAdjustmentGroup");
const settlementNotes = document.getElementById("settlementNotes");
const settlementNotesGroup = document.getElementById("settlementNotesGroup");
const settlementMessage = document.getElementById("settlementMessage");
const vacateTenantModal = document.getElementById("vacateTenantModal");
const closeVacateTenantModal = document.getElementById("closeVacateTenantModal");
const cancelVacateTenant = document.getElementById("cancelVacateTenant");
const vacateTenantForm = document.getElementById("vacateTenantForm");
const vacateTenantInfo = document.getElementById("vacateTenantInfo");
const vacateDate = document.getElementById("vacateDate");
const vacateReason = document.getElementById("vacateReason");
const vacateExitRemarks = document.getElementById("vacateExitRemarks");
const vacateOtherCharges = document.getElementById("vacateOtherCharges");
const vacateFinalExitNote = document.getElementById("vacateFinalExitNote");
const vacatePendingRent = document.getElementById("vacatePendingRent");
const vacateFinalSettlement = document.getElementById("vacateFinalSettlement");
const vacateTenantMessage = document.getElementById("vacateTenantMessage");
const tenantSearch = document.getElementById("tenantSearch");
const roomFilter = document.getElementById("roomFilter");
const tenantLifecycleFilter = document.getElementById("tenantLifecycleFilter");
const tenantStatusFilter = document.getElementById("tenantStatusFilter");
const resetTenantFilters = document.getElementById("resetTenantFilters");
const tenantsTab = document.getElementById("tenantsTab");
const roomsTab = document.getElementById("roomsTab");
const expensesTab = document.getElementById("expensesTab");
const staffTab = document.getElementById("staffTab");
const tenantsSection = document.getElementById("tenantsSection");
const roomsSection = document.getElementById("roomsSection");
const expensesSection = document.getElementById("expensesSection");
const staffSection = document.getElementById("staffSection");
const salarySubTab = document.getElementById("salarySubTab");
const rationSubTab = document.getElementById("rationSubTab");
const salarySection = document.getElementById("salarySection");
const rationSection = document.getElementById("rationSection");
const totalStaff = document.getElementById("totalStaff");
const totalSalaryExpense = document.getElementById("totalSalaryExpense");
const pendingSalaries = document.getElementById("pendingSalaries");
const totalInventoryItems = document.getElementById("totalInventoryItems");
const lowStockItems = document.getElementById("lowStockItems");
const itemsToPurchaseCount = document.getElementById("itemsToPurchaseCount");
const monthlyOperationalExpense = document.getElementById("monthlyOperationalExpense");
const staffForm = document.getElementById("staffForm");
const staffFormTitle = document.getElementById("staffFormTitle");
const staffSubmitButton = document.getElementById("staffSubmitButton");
const cancelStaffEditButton = document.getElementById("cancelStaffEditButton");
const staffMessage = document.getElementById("staffMessage");
const staffTableBody = document.getElementById("staffTableBody");
const staffSearch = document.getElementById("staffSearch");
const monthlySalary = document.getElementById("monthlySalary");
const advanceTaken = document.getElementById("advanceTaken");
const finalSalaryPreview = document.getElementById("finalSalaryPreview");
const rationForm = document.getElementById("rationForm");
const rationFormTitle = document.getElementById("rationFormTitle");
const rationSubmitButton = document.getElementById("rationSubmitButton");
const cancelRationEditButton = document.getElementById("cancelRationEditButton");
const rationMessage = document.getElementById("rationMessage");
const rationSearch = document.getElementById("rationSearch");
const purchaseTableBody = document.getElementById("purchaseTableBody");
const storageTableBody = document.getElementById("storageTableBody");
const analyticsTotalTenants = document.getElementById("analyticsTotalTenants");
const analyticsOccupiedRooms = document.getElementById("analyticsOccupiedRooms");
const analyticsRentCollected = document.getElementById("analyticsRentCollected");
const analyticsPendingRent = document.getElementById("analyticsPendingRent");
const analyticsMonthlyExpenses = document.getElementById("analyticsMonthlyExpenses");
const analyticsMonthlyProfit = document.getElementById("analyticsMonthlyProfit");
const analyticsStaffExpense = document.getElementById("analyticsStaffExpense");
const analyticsRationExpense = document.getElementById("analyticsRationExpense");
const buildingSelect = document.getElementById("buildingSelect");
const addBuildingButton = document.getElementById("addBuildingButton");
const editBuildingButton = document.getElementById("editBuildingButton");
const currentBuildingName = document.getElementById("currentBuildingName");
const buildingAvatar = document.getElementById("buildingAvatar");
const buildingPhotoMenu = document.getElementById("buildingPhotoMenu");
const buildingPhotoInput = document.getElementById("buildingPhotoInput");
const changeBuildingPhoto = document.getElementById("changeBuildingPhoto");
const removeBuildingPhoto = document.getElementById("removeBuildingPhoto");
const settingsButton = document.getElementById("settingsButton");
const analyticsButton = document.getElementById("analyticsButton");
const reportsButton = document.getElementById("reportsButton");
const settingsModal = document.getElementById("settingsModal");
const closeSettingsModal = document.getElementById("closeSettingsModal");
const settingsForm = document.getElementById("settingsForm");
const dashboardScopeCurrent = document.getElementById("dashboardScopeCurrent");
const dashboardScopeAll = document.getElementById("dashboardScopeAll");
const invoiceReminderGlobal = document.getElementById("invoiceReminderGlobal");
const reminderAudience = document.getElementById("reminderAudience");
const reminderTiming = document.getElementById("reminderTiming");
const electricityBillingEnabled = document.getElementById("electricityBillingEnabled");
const commonMeterBillingEnabled = document.getElementById("commonMeterBillingEnabled");
const commonMeterDistributionMethod = document.getElementById("commonMeterDistributionMethod");
const manageCommonMeterExclusions = document.getElementById("manageCommonMeterExclusions");
const commonMeterExclusionsPanel = document.getElementById("commonMeterExclusionsPanel");
const commonRoomExclusionSearch = document.getElementById("commonRoomExclusionSearch");
const commonRoomExclusionSelect = document.getElementById("commonRoomExclusionSelect");
const addCommonRoomExclusion = document.getElementById("addCommonRoomExclusion");
const commonTenantExclusionSearch = document.getElementById("commonTenantExclusionSearch");
const commonTenantExclusionSelect = document.getElementById("commonTenantExclusionSelect");
const addCommonTenantExclusion = document.getElementById("addCommonTenantExclusion");
const commonExcludedRoomsList = document.getElementById("commonExcludedRoomsList");
const commonExcludedTenantsList = document.getElementById("commonExcludedTenantsList");
const electricityModeRoom = document.getElementById("electricityModeRoom");
const electricityModeTenant = document.getElementById("electricityModeTenant");
const appearanceTheme = document.getElementById("appearanceTheme");
const appearanceAccentColor = document.getElementById("appearanceAccentColor");
const showBuildingEditOption = document.getElementById("showBuildingEditOption");
const tenantInvoiceSettingsList = document.getElementById("tenantInvoiceSettingsList");
const dashboardVisibilitySettings = document.getElementById("dashboardVisibilitySettings");
const settingsMessage = document.getElementById("settingsMessage");
const reportsModal = document.getElementById("reportsModal");
const closeReportsModal = document.getElementById("closeReportsModal");
const reportType = document.getElementById("reportType");
const reportTenantGroup = document.getElementById("reportTenantGroup");
const reportTenantSelect = document.getElementById("reportTenantSelect");
const exportReportPdf = document.getElementById("exportReportPdf");
const printReport = document.getElementById("printReport");
const reportsMessage = document.getElementById("reportsMessage");
const buildingModal = document.getElementById("buildingModal");
const closeBuildingModal = document.getElementById("closeBuildingModal");
const buildingForm = document.getElementById("buildingForm");
const buildingNameInput = document.getElementById("buildingNameInput");
const buildingAddressInput = document.getElementById("buildingAddressInput");
const buildingManagerInput = document.getElementById("buildingManagerInput");
const buildingContactInput = document.getElementById("buildingContactInput");
const buildingNotesInput = document.getElementById("buildingNotesInput");
const deleteBuildingButton = document.getElementById("deleteBuildingButton");
const buildingModalMessage = document.getElementById("buildingModalMessage");
const visualAnalyticsModal = document.getElementById("visualAnalyticsModal");
const closeAnalyticsModal = document.getElementById("closeAnalyticsModal");
const analyticsScopeLabel = document.getElementById("analyticsScopeLabel");
const occupancyCircle = document.getElementById("occupancyCircle");
const occupancyPercent = document.getElementById("occupancyPercent");
const occupancyRooms = document.getElementById("occupancyRooms");
const occupancyGrid = document.getElementById("occupancyGrid");
const occupancyDonutChart = document.getElementById("occupancyDonutChart");
const paymentStatusChart = document.getElementById("paymentStatusChart");
const revenueBarChart = document.getElementById("revenueBarChart");
const highestElectricityRoom = document.getElementById("highestElectricityRoom");
const highestElectricityDetail = document.getElementById("highestElectricityDetail");
const lowestElectricityRoom = document.getElementById("lowestElectricityRoom");
const lowestElectricityDetail = document.getElementById("lowestElectricityDetail");
const totalElectricityBilled = document.getElementById("totalElectricityBilled");
const buildingPerformanceGrid = document.getElementById("buildingPerformanceGrid");
const roomForm = document.getElementById("roomForm");
const roomFormTitle = document.getElementById("roomFormTitle");
const roomNumber = document.getElementById("roomNumber");
const managedRoomType = document.getElementById("managedRoomType");
const totalBedCapacity = document.getElementById("totalBedCapacity");
const roomMonthlyRent = document.getElementById("roomMonthlyRent");
const roomElectricityLinked = document.getElementById("roomElectricityLinked");
const roomSubmitButton = document.getElementById("roomSubmitButton");
const cancelRoomEditButton = document.getElementById("cancelRoomEditButton");
const roomMessage = document.getElementById("roomMessage");
const roomsTableBody = document.getElementById("roomsTableBody");
const roomMobileCards = document.getElementById("roomMobileCards");
const roomSearch = document.getElementById("roomSearch");
const roomStatusFilter = document.getElementById("roomStatusFilter");
const resetRoomFilters = document.getElementById("resetRoomFilters");
const roomReadingModal = document.getElementById("roomReadingModal");
const closeRoomReadingModal = document.getElementById("closeRoomReadingModal");
const roomReadingTitle = document.getElementById("roomReadingTitle");
const roomReadingForm = document.getElementById("roomReadingForm");
const roomReadingPrevious = document.getElementById("roomReadingPrevious");
const roomReadingCurrent = document.getElementById("roomReadingCurrent");
const roomReadingRate = document.getElementById("roomReadingRate");
const roomReadingParticipants = document.getElementById("roomReadingParticipants");
const roomReadingUnits = document.getElementById("roomReadingUnits");
const roomReadingBill = document.getElementById("roomReadingBill");
const roomReadingMessage = document.getElementById("roomReadingMessage");
const roomReadingHistory = document.getElementById("roomReadingHistory");
const cancelRoomReading = document.getElementById("cancelRoomReading");
const expenseForm = document.getElementById("expenseForm");
const expenseFormTitle = document.getElementById("expenseFormTitle");
const expenseTitle = document.getElementById("expenseTitle");
const expenseCategory = document.getElementById("expenseCategory");
const expenseAmount = document.getElementById("expenseAmount");
const expenseDate = document.getElementById("expenseDate");
const expensePaymentMode = document.getElementById("expensePaymentMode");
const expenseNotes = document.getElementById("expenseNotes");
const expenseSubmitButton = document.getElementById("expenseSubmitButton");
const cancelExpenseEditButton = document.getElementById("cancelExpenseEditButton");
const expenseModal = document.getElementById("expenseModal");
const openExpenseModalButton = document.getElementById("openExpenseModalButton");
const closeExpenseModal = document.getElementById("closeExpenseModal");
const expenseMessage = document.getElementById("expenseMessage");
const expenseFilter = document.getElementById("expenseFilter");
const expenseSearch = document.getElementById("expenseSearch");
const expenseCategoryFilter = document.getElementById("expenseCategoryFilter");
const expensePaymentModeFilter = document.getElementById("expensePaymentModeFilter");
const resetExpenseFilters = document.getElementById("resetExpenseFilters");
const expenseStartDate = document.getElementById("expenseStartDate");
const expenseEndDate = document.getElementById("expenseEndDate");
const expenseTableBody = document.getElementById("expenseTableBody");
const expenseTotalExpenses = document.getElementById("expenseTotalExpenses");
const expenseThisMonthExpenses = document.getElementById("expenseThisMonthExpenses");
const expenseCount = document.getElementById("expenseCount");
const expenseTopCategory = document.getElementById("expenseTopCategory");
const expenseSummaryActiveFilter = document.getElementById("expenseSummaryActiveFilter");
const expenseVisibleCount = document.getElementById("expenseVisibleCount");
const expenseVisibleAmount = document.getElementById("expenseVisibleAmount");
const expenseActiveFilter = document.getElementById("expenseActiveFilter");
const expenseHiddenNotice = document.getElementById("expenseHiddenNotice");
let expensePayrollReview = false;

let editingTenantId = null;
let reactivatingTenantId = null;
let activeModalTenantId = null;
let activeInvoiceTenantId = null;
let activeSettlementInvoiceId = null;
let activeVacateTenantId = null;
const processingInvoicePayments = new Set();
let allTenants = [];
let allStaff = [];
let allRationItems = [];
let allInvoices = [];
let allRoomElectricity = [];
let allSharedMeterGroups = [];
let allCommonMeterEntries = [];
let allRooms = [];
let allExpenses = [];
let totalAvailableExpenses = 0;
let allBuildings = [];
let activeBuildingId = localStorage.getItem("activeBuildingId") || "default-building";
let occupancyChartInstance = null;
let paymentStatusChartInstance = null;
let revenueChartInstance = null;
let editingStaffId = null;
let editingRationId = null;
let editingRoomId = null;
let editingExpenseId = null;
let activeNotesTarget = null;
let activeRoomReadingRoom = null;
let activeRoomReadingMonth = "";
let dashboardSettings = {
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
  buildingSettings: {
    showBuildingEditOption: true
  },
  dashboardVisibility: {}
};
let dashboardData = {
  totalRent: 0,
  totalPendingRent: 0,
  totalElectricityCollection: 0
};
let isVisible = localStorage.getItem("showAmounts") === "true";
let appearanceSaveTimer = null;

const dashboardVisibilityOptions = [
  ["totalTenants", "Show Total Tenants"],
  ["occupiedRooms", "Show Occupied Rooms"],
  ["pendingRent", "Show Pending Rent"],
  ["rentCollection", "Show Rent Collection"],
  ["estimatedProfit", "Show Estimated Profit"],
  ["totalExpenses", "Show Total Expenses"]
];

const appearanceThemeOptions = new Set([
  "classic-white",
  "dark-mode",
  "royal-blue",
  "emerald-green",
  "minimal-gray",
  "sunset-orange"
]);

const appearanceThemeAccents = {
  "classic-white": "#2563eb",
  "dark-mode": "#60a5fa",
  "royal-blue": "#1d4ed8",
  "emerald-green": "#059669",
  "minimal-gray": "#52525b",
  "sunset-orange": "#ea580c"
};

function isValidHexColor(value) {
  return /^#[0-9a-fA-F]{6}$/.test(String(value || ""));
}

function getAppearanceSettings() {
  const appearance = dashboardSettings.appearance || {};
  return {
    theme: appearanceThemeOptions.has(appearance.theme) ? appearance.theme : "classic-white",
    accentColor: isValidHexColor(appearance.accentColor) ? appearance.accentColor : "#2563eb"
  };
}

function darkenHexColor(hexColor, amount = 28) {
  const hex = isValidHexColor(hexColor) ? hexColor.slice(1) : "2563eb";
  const channels = [0, 2, 4].map((start) => Math.max(parseInt(hex.slice(start, start + 2), 16) - amount, 0));
  return `#${channels.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

function getCssVariable(name, fallback = "") {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

function applyAppearanceSettings() {
  const appearance = getAppearanceSettings();
  const root = document.documentElement;
  const body = document.body;

  privateDiagnostics.log("Loaded theme:", appearance.theme);
  privateDiagnostics.log("Applying theme globally");
  root.dataset.theme = appearance.theme;
  body?.setAttribute("data-theme", appearance.theme);
  body?.style.setProperty("--primary-color", appearance.accentColor);
  body?.style.setProperty("--primary", appearance.accentColor);
  body?.style.setProperty("--accent", appearance.accentColor);
  body?.style.setProperty("--accent-dark", darkenHexColor(appearance.accentColor));
  root.style.setProperty("--primary-color", appearance.accentColor);
  root.style.setProperty("--primary", appearance.accentColor);
  root.style.setProperty("--accent", appearance.accentColor);
  root.style.setProperty("--accent-dark", darkenHexColor(appearance.accentColor));

  if (revenueChartInstance?.data?.datasets?.[0]) {
    revenueChartInstance.data.datasets[0].backgroundColor = appearance.accentColor;
    revenueChartInstance.update();
  }
}

function updateAppearanceFromForm() {
  dashboardSettings = {
    ...dashboardSettings,
    appearance: getAppearanceSettingsFromForm()
  };
  applyAppearanceSettings();
}

function handleAppearanceAccentChange() {
  updateAppearanceFromForm();
  scheduleAppearanceSave();
}

function scheduleAppearanceSave() {
  window.clearTimeout(appearanceSaveTimer);
  appearanceSaveTimer = window.setTimeout(saveAppearanceSettings, 350);
}

async function saveAppearanceSettings() {
  try {
    const result = await fetchJson("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...dashboardSettings,
        appearance: getAppearanceSettings()
      })
    });
    dashboardSettings = result.settings || result;
    applyAppearanceSettings();
    if (settingsMessage) {
      settingsMessage.textContent = "Appearance saved.";
      settingsMessage.className = "message success";
    }
  } catch (error) {
    privateDiagnostics.error(error);
    if (settingsMessage) {
      settingsMessage.textContent = error.message || "Could not save appearance.";
      settingsMessage.className = "message error";
    }
  }
}

function getAppearanceSettingsFromForm() {
  const theme = appearanceThemeOptions.has(appearanceTheme?.value) ? appearanceTheme.value : "classic-white";
  return {
    theme,
    accentColor: isValidHexColor(appearanceAccentColor?.value)
      ? appearanceAccentColor.value
      : appearanceThemeAccents[theme] || "#2563eb"
  };
}

function updateAppearanceThemeFromForm() {
  const theme = appearanceThemeOptions.has(appearanceTheme?.value) ? appearanceTheme.value : "classic-white";
  if (appearanceAccentColor) {
    appearanceAccentColor.value = appearanceThemeAccents[theme] || "#2563eb";
  }
  updateAppearanceFromForm();
  scheduleAppearanceSave();
}

function getDashboardVisibility() {
  const rawVisibility = dashboardSettings.dashboardVisibility || {};
  const visibility = Object.entries(rawVisibility).reduce((currentVisibility, [key, value]) => {
    currentVisibility[key] = value === false || value === "false" ? false : true;
    return currentVisibility;
  }, {});

  return dashboardVisibilityOptions.reduce((currentVisibility, [key]) => {
    const legacyKey =
      key === "rentCollection" ? "rentCollected" : key === "totalExpenses" ? "monthlyExpenses" : key;
    const currentValue = rawVisibility[key];
    const legacyValue = rawVisibility[legacyKey];
    currentVisibility[key] = currentValue === false || legacyValue === false ? false : true;
    return currentVisibility;
  }, visibility);
}

function getBuildingSettings() {
  return {
    showBuildingEditOption: dashboardSettings.buildingSettings?.showBuildingEditOption !== false
  };
}

function getInvoiceReminderSettings() {
  const settings = dashboardSettings.invoiceReminderSettings || {};

  return {
    audience: ["all", "pending", "partial", "custom"].includes(settings.audience) ? settings.audience : "all",
    timing: ["before-due", "on-due-date", "overdue", "weekly"].includes(settings.timing) ? settings.timing : "on-due-date"
  };
}

function getInvoiceReminderSettingsFromForm() {
  return {
    audience: reminderAudience ? reminderAudience.value : "all",
    timing: reminderTiming ? reminderTiming.value : "on-due-date"
  };
}

function getCommonMeterExclusions() {
  const exclusions = dashboardSettings.commonMeterExclusions || {};
  return {
    excludedRooms: Array.isArray(exclusions.excludedRooms)
      ? [...new Set(exclusions.excludedRooms.map((room) => String(room).trim()).filter(Boolean))]
      : Array.isArray(exclusions.roomNumbers)
        ? [...new Set(exclusions.roomNumbers.map((room) => String(room).trim()).filter(Boolean))]
      : [],
    excludedTenants: Array.isArray(exclusions.excludedTenants)
      ? [...new Set(exclusions.excludedTenants.map((id) => String(id).trim()).filter(Boolean))]
      : Array.isArray(exclusions.tenantIds)
        ? [...new Set(exclusions.tenantIds.map((id) => String(id).trim()).filter(Boolean))]
      : []
  };
}

function applyBuildingEditVisibility() {
  if (!editBuildingButton) {
    return;
  }

  const { showBuildingEditOption: shouldShow } = getBuildingSettings();
  editBuildingButton.classList.toggle("hidden", !shouldShow);
  editBuildingButton.setAttribute("aria-hidden", shouldShow ? "false" : "true");
  editBuildingButton.disabled = !shouldShow;
}

function getDashboardCardVisibilityKey(cardKey) {
  if (cardKey === "rentCollected") {
    return "rentCollection";
  }
  if (cardKey === "monthlyExpenses") {
    return "totalExpenses";
  }
  return cardKey;
}

function getDefaultBuildingOption() {
  return {
    id: "default-building",
    name: "Default Building",
    address: "",
    managerName: "",
    contactNumber: "",
    notes: "",
    profileImage: "",
    createdAt: new Date().toISOString().slice(0, 10)
  };
}

function formatMoney(amount) {
  return `Rs. ${Number(amount).toLocaleString("en-IN")}`;
}

function getActiveBuildingName() {
  return allBuildings.find((building) => building.id === activeBuildingId)?.name || currentBuildingName?.textContent || "Default Building";
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function showMessage(text, type) {
  message.textContent = text;
  message.className = `message ${type}`;
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function appendHighlightedText(container, value, searchText) {
  const text = String(value ?? "");
  const query = String(searchText || "").trim();
  if (!query) {
    container.textContent = text;
    return;
  }

  const pattern = new RegExp(`(${escapeRegExp(query)})`, "ig");
  const parts = text.split(pattern);
  parts.forEach((part) => {
    if (!part) {
      return;
    }
    if (part.toLowerCase() === query.toLowerCase()) {
      const mark = document.createElement("mark");
      mark.className = "match-highlight";
      mark.textContent = part;
      container.appendChild(mark);
      return;
    }
    container.appendChild(document.createTextNode(part));
  });
}

function withBuilding(url) {
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}buildingId=${encodeURIComponent(activeBuildingId)}`;
}

function addBuildingToPayload(payload) {
  return {
    ...payload,
    buildingId: activeBuildingId
  };
}

function normalizeBuildingList(buildings) {
  const source = Array.isArray(buildings) ? buildings : [];
  const normalizedBuildings = source
    .filter((building) => building && building.id && building.name)
    .map((building) => ({
      id: String(building.id),
      name: String(building.name),
      address: String(building.address || ""),
      managerName: String(building.managerName || building.manager || ""),
      contactNumber: String(building.contactNumber || building.phone || building.contact || ""),
      notes: String(building.notes || ""),
      profileImage: String(building.profileImage || ""),
      createdAt: building.createdAt || building.createdDate || building.created || ""
    }));

  if (!normalizedBuildings.some((building) => building.id === "default-building")) {
    normalizedBuildings.unshift(getDefaultBuildingOption());
  }

  return normalizedBuildings;
}

function updateCurrentBuildingLabel() {
  const activeBuilding = allBuildings.find((building) => building.id === activeBuildingId) || allBuildings[0];

  if (activeBuilding) {
    activeBuildingId = activeBuilding.id;
    localStorage.setItem("activeBuildingId", activeBuildingId);
  }

  if (currentBuildingName) {
    currentBuildingName.textContent = activeBuilding ? activeBuilding.name : "Default Building";
  }
  if (deleteBuildingButton) {
    deleteBuildingButton.disabled = activeBuildingId === "default-building";
    deleteBuildingButton.title = activeBuildingId === "default-building" ? "Default Building cannot be deleted." : "";
  }
  renderBuildingAvatar(activeBuilding);
  applyBuildingEditVisibility();
}

function getBuildingInitials(building) {
  const name = String(building?.name || "Default Building").trim();
  const words = name.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase() || "PG";
}

function renderBuildingAvatar(building = getActiveBuilding()) {
  if (!buildingAvatar) {
    return;
  }

  buildingAvatar.style.backgroundImage = "";
  const image = String(building?.profileImage || "");
  if (image.startsWith("data:image/")) {
    buildingAvatar.classList.add("has-image");
    buildingAvatar.style.backgroundImage = `url("${image}")`;
    buildingAvatar.textContent = "";
  } else {
    buildingAvatar.classList.remove("has-image");
    buildingAvatar.textContent = getBuildingInitials(building);
  }

  if (removeBuildingPhoto) {
    removeBuildingPhoto.classList.toggle("hidden", !image);
  }
}

function setBuildingPhotoMenuOpen(isOpen) {
  if (!buildingPhotoMenu) {
    return;
  }

  buildingPhotoMenu.classList.toggle("open", isOpen);
  buildingPhotoMenu.setAttribute("aria-hidden", isOpen ? "false" : "true");
}

function toggleBuildingPhotoMenu() {
  setBuildingPhotoMenuOpen(!buildingPhotoMenu?.classList.contains("open"));
}

function renderBuildingOptions() {
  if (!buildingSelect) {
    return;
  }

  allBuildings = normalizeBuildingList(allBuildings);
  buildingSelect.innerHTML = "";
  allBuildings.forEach((building) => {
    const option = document.createElement("option");
    option.value = building.id;
    option.textContent = building.name;
    buildingSelect.appendChild(option);
  });

  if (!allBuildings.some((building) => building.id === activeBuildingId) && allBuildings.length > 0) {
    activeBuildingId = allBuildings[0].id;
  }

  buildingSelect.value = activeBuildingId;
  updateCurrentBuildingLabel();
}

async function loadBuildings() {
  const cacheBuster = `ts=${Date.now()}`;
  allBuildings = normalizeBuildingList(await fetchJson(`/api/buildings?${cacheBuster}`));
  renderBuildingOptions();
}

function selectBuilding(buildingId) {
  activeBuildingId = buildingId || "default-building";
  localStorage.setItem("activeBuildingId", activeBuildingId);

  if (buildingSelect) {
    buildingSelect.value = activeBuildingId;
  }

  updateCurrentBuildingLabel();
}

async function addBuilding() {
  const name = prompt("Enter building name");
  const buildingName = String(name || "").trim();

  if (!buildingName) {
    return;
  }

  try {
    if (addBuildingButton) {
      addBuildingButton.disabled = true;
    }

    const response = await fetch("/api/buildings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: buildingName })
    });
    const responseText = await response.text();
    const result = responseText ? JSON.parse(responseText) : {};

    if (!response.ok) {
      throw new Error(result.message || "Could not save building.");
    }

    const building = result.building || result;
    const buildings = result.buildings || allBuildings.concat(building);

    if (!building.id || !building.name) {
      throw new Error("Building was saved, but the server returned an invalid building.");
    }

    allBuildings = normalizeBuildingList(buildings);
    renderBuildingOptions();
    selectBuilding(building.id);
    await refreshPage();
    if (staffSection.classList.contains("active-section")) {
      await refreshStaffArea();
    }
    if (visualAnalyticsModal && visualAnalyticsModal.classList.contains("open")) {
      await loadVisualAnalytics();
    }

    if (message) {
      showMessage("Building added successfully.", "success");
    }
  } catch (error) {
    privateDiagnostics.error("Add building failed:", error);
    showMessage(error.message || "Could not add building.", "error");
  } finally {
    if (addBuildingButton) {
      addBuildingButton.disabled = false;
    }
  }
}

function getActiveBuilding() {
  return allBuildings.find((building) => building.id === activeBuildingId) || allBuildings[0] || getDefaultBuildingOption();
}

function openBuildingModal() {
  const building = getActiveBuilding();
  if (buildingNameInput) {
    buildingNameInput.value = building.name || "";
  }
  if (buildingAddressInput) {
    buildingAddressInput.value = building.address || "";
  }
  if (buildingManagerInput) {
    buildingManagerInput.value = building.managerName || "";
  }
  if (buildingContactInput) {
    buildingContactInput.value = building.contactNumber || "";
  }
  if (buildingNotesInput) {
    buildingNotesInput.value = building.notes || "";
  }
  if (buildingModalMessage) {
    buildingModalMessage.textContent = "";
    buildingModalMessage.className = "message";
  }
  updateCurrentBuildingLabel();
  buildingModal?.classList.add("open");
  buildingModal?.setAttribute("aria-hidden", "false");
}

function closeBuildingEditor() {
  buildingModal?.classList.remove("open");
  buildingModal?.setAttribute("aria-hidden", "true");
}

function getBuildingFormPayload() {
  return {
    name: buildingNameInput?.value.trim() || "",
    address: buildingAddressInput?.value.trim() || "",
    managerName: buildingManagerInput?.value.trim() || "",
    contactNumber: buildingContactInput?.value.trim() || "",
    notes: buildingNotesInput?.value.trim() || "",
    profileImage: getActiveBuilding().profileImage || ""
  };
}

async function refreshAfterBuildingChange(buildingIdToSelect = activeBuildingId) {
  await loadBuildings();
  selectBuilding(buildingIdToSelect);
  await refreshPage();
  if (staffSection.classList.contains("active-section")) {
    await refreshStaffArea();
  }
  if (expensesSection && expensesSection.classList.contains("active-section")) {
    await refreshExpensesArea();
  }
  if (visualAnalyticsModal && visualAnalyticsModal.classList.contains("open")) {
    await loadVisualAnalytics();
  }
}

async function saveBuildingDetails(event) {
  event.preventDefault();
  const payload = getBuildingFormPayload();
  if (!payload.name) {
    buildingModalMessage.textContent = "Building name is required.";
    buildingModalMessage.className = "message error";
    return;
  }

  try {
    const result = await fetchJson(`/api/buildings/${encodeURIComponent(activeBuildingId)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    allBuildings = normalizeBuildingList(result.buildings || allBuildings);
    renderBuildingOptions();
    await refreshAfterBuildingChange(result.building?.id || activeBuildingId);
    buildingModalMessage.textContent = "Building updated successfully.";
    buildingModalMessage.className = "message success";
  } catch (error) {
    buildingModalMessage.textContent = error.message || "Could not update building.";
    buildingModalMessage.className = "message error";
  }
}

function resizeBuildingImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement("canvas");
        const size = 320;
        canvas.width = size;
        canvas.height = size;
        const context = canvas.getContext("2d");
        const cropSize = Math.min(image.width, image.height);
        const sourceX = (image.width - cropSize) / 2;
        const sourceY = (image.height - cropSize) / 2;
        context.drawImage(image, sourceX, sourceY, cropSize, cropSize, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      image.onerror = () => reject(new Error("Could not read image file."));
      image.src = reader.result;
    };
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.readAsDataURL(file);
  });
}

async function updateBuildingProfileImage(profileImage) {
  const building = getActiveBuilding();
  if (!building?.id) {
    return;
  }

  const payload = {
    name: building.name,
    address: building.address || "",
    managerName: building.managerName || "",
    contactNumber: building.contactNumber || "",
    notes: building.notes || "",
    profileImage
  };

  const result = await fetchJson(`/api/buildings/${encodeURIComponent(building.id)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  allBuildings = normalizeBuildingList(result.buildings || allBuildings);
  selectBuilding(result.building?.id || building.id);
}

async function handleBuildingPhotoUpload(event) {
  const file = event.target.files?.[0];
  if (!file) {
    return;
  }

  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    showMessage("Please upload a JPG, PNG, or WEBP image.", "error");
    event.target.value = "";
    return;
  }

  try {
    const profileImage = await resizeBuildingImage(file);
    const activeBuilding = getActiveBuilding();
    activeBuilding.profileImage = profileImage;
    renderBuildingAvatar(activeBuilding);
    setBuildingPhotoMenuOpen(false);
    await updateBuildingProfileImage(profileImage);
    showMessage("Building photo updated.", "success");
  } catch (error) {
    showMessage(error.message || "Could not update building photo.", "error");
  } finally {
    event.target.value = "";
  }
}

async function removeBuildingProfileImage() {
  try {
    const activeBuilding = getActiveBuilding();
    activeBuilding.profileImage = "";
    renderBuildingAvatar(activeBuilding);
    setBuildingPhotoMenuOpen(false);
    await updateBuildingProfileImage("");
    showMessage("Building photo removed.", "success");
  } catch (error) {
    showMessage(error.message || "Could not remove building photo.", "error");
  }
}

async function deleteActiveBuilding(force = false) {
  const building = getActiveBuilding();
  if (!building || building.id === "default-building") {
    buildingModalMessage.textContent = "Default Building cannot be deleted. Rename it instead.";
    buildingModalMessage.className = "message error";
    return;
  }

  if (!force && !confirm(`Delete ${building.name}? This action removes the building from the selector but keeps historical records in data files.`)) {
    return;
  }

  try {
    const url = `/api/buildings/${encodeURIComponent(building.id)}${force ? "?force=true" : ""}`;
    const result = await fetchJson(url, { method: "DELETE" });
    allBuildings = normalizeBuildingList(result.buildings || []);
    const nextBuildingId = allBuildings[0]?.id || "default-building";
    closeBuildingEditor();
    await refreshAfterBuildingChange(nextBuildingId);
    showMessage("Building deleted successfully.", "success");
  } catch (error) {
    if (error.message && error.message.includes("active tenant")) {
      const confirmed = confirm(`${error.message}\n\nDelete anyway? Historical records will remain in data files.`);
      if (confirmed) {
        await deleteActiveBuilding(true);
      }
      return;
    }
    buildingModalMessage.textContent = error.message || "Could not delete building.";
    buildingModalMessage.className = "message error";
  }
}

async function initializeBuildingSelector() {
  if (!buildingSelect) {
    return;
  }

  try {
    await loadBuildings();
  } catch (error) {
    allBuildings = [getDefaultBuildingOption()];
    renderBuildingOptions();
  }
}

initializeBuildingSelector();

function renderSettingsForm() {
  if (!dashboardScopeCurrent || !dashboardScopeAll) {
    return;
  }

  dashboardScopeCurrent.checked = dashboardSettings.dashboardScope !== "all";
  dashboardScopeAll.checked = dashboardSettings.dashboardScope === "all";
  if (invoiceReminderGlobal) {
    invoiceReminderGlobal.checked = dashboardSettings.invoiceReminderEnabled !== false;
  }
  const invoiceReminderSettings = getInvoiceReminderSettings();
  if (reminderAudience) {
    reminderAudience.value = invoiceReminderSettings.audience;
  }
  if (reminderTiming) {
    reminderTiming.value = invoiceReminderSettings.timing;
  }
  if (electricityBillingEnabled) {
    electricityBillingEnabled.checked = dashboardSettings.electricityBillingEnabled !== false;
  }
  if (commonMeterBillingEnabled) {
    commonMeterBillingEnabled.checked = dashboardSettings.commonMeterBillingEnabled === true;
  }
  if (commonMeterDistributionMethod) {
    commonMeterDistributionMethod.value =
      dashboardSettings.commonMeterDistributionMethod === "occupied-rooms" ? "occupied-rooms" : "occupied-tenants";
  }
  if (electricityModeRoom) {
    electricityModeRoom.checked = dashboardSettings.electricityTrackingMode !== "tenant";
  }
  if (electricityModeTenant) {
    electricityModeTenant.checked = dashboardSettings.electricityTrackingMode === "tenant";
  }
  if (electricityBillingTypeRoom) {
    electricityBillingTypeRoom.checked = dashboardSettings.electricityBillingType !== "shared-meter-groups";
  }
  if (electricityBillingTypeShared) {
    electricityBillingTypeShared.checked = dashboardSettings.electricityBillingType === "shared-meter-groups";
  }
  const appearance = getAppearanceSettings();
  if (appearanceTheme) {
    appearanceTheme.value = appearance.theme;
  }
  if (appearanceAccentColor) {
    appearanceAccentColor.value = appearance.accentColor;
  }
  if (showBuildingEditOption) {
    showBuildingEditOption.checked = getBuildingSettings().showBuildingEditOption;
  }

  renderDashboardVisibilitySettings();
  applyDashboardVisibility();
  applyBuildingEditVisibility();
  renderCommonMeterExclusions();
  applyElectricityBillingState();
  applyAppearanceSettings();
}

function isElectricityBillingEnabled() {
  return dashboardSettings.electricityBillingEnabled !== false;
}

function isRoomWiseElectricityMode() {
  return dashboardSettings.electricityTrackingMode !== "tenant";
}

function isSharedMeterGroupBilling() {
  return dashboardSettings.electricityBillingType === "shared-meter-groups";
}

function isCommonMeterBillingEnabled() {
  return isElectricityBillingEnabled() && dashboardSettings.commonMeterBillingEnabled === true;
}

function applyElectricityBillingState() {
  const enabled = isElectricityBillingEnabled();
  const roomWise = isRoomWiseElectricityMode();
  const sharedMeterBilling = isSharedMeterGroupBilling();
  const commonMeterBilling = isCommonMeterBillingEnabled();

  electricityTabButton?.classList.toggle("hidden", !enabled);
  readingRoomLabel?.classList.toggle("hidden", !enabled || !roomWise || sharedMeterBilling);
  toggleReadingForm?.classList.toggle("hidden", !enabled || !roomWise || sharedMeterBilling);
  readingForm?.classList.toggle("hidden", !enabled || !roomWise || sharedMeterBilling || readingForm.classList.contains("hidden"));
  roomElectricityOverview?.classList.toggle("hidden", !enabled || !roomWise || sharedMeterBilling);
  sharedMeterSection?.classList.toggle("hidden", !enabled || !roomWise || !sharedMeterBilling);
  commonMeterSection?.classList.toggle("hidden", !enabled || !commonMeterBilling);

  if (!enabled && electricityPanel?.classList.contains("active")) {
    switchModalTab("personal");
  }

  renderSharedLinkedRoomOptions();
  renderSharedMeterGroupsList();
  renderCommonMeterHistory();
}

function renderDashboardVisibilitySettings() {
  if (!dashboardVisibilitySettings) {
    privateDiagnostics.warn("[dashboard-visibility] Settings container not found.");
    return;
  }

  const visibility = getDashboardVisibility();
  const existingInputs = dashboardVisibilitySettings.querySelectorAll("input[data-visibility-key]");
  const existingKeys = new Set(Array.from(existingInputs).map((input) => input.dataset.visibilityKey));

  dashboardVisibilityOptions.forEach(([key, labelText]) => {
    let input = dashboardVisibilitySettings.querySelector(`[data-visibility-key="${key}"]`);
    if (!input) {
      const label = document.createElement("label");
      label.className = "switch-row";

      input = document.createElement("input");
      input.type = "checkbox";
      input.dataset.visibilityKey = key;

      const switchTrack = document.createElement("span");
      switchTrack.className = "toggle-switch";
      switchTrack.setAttribute("aria-hidden", "true");

      const text = document.createElement("span");
      text.textContent = labelText;

      label.appendChild(input);
      label.appendChild(switchTrack);
      label.appendChild(text);
      dashboardVisibilitySettings.appendChild(label);
    }

    input.checked = visibility[key] !== false;
    existingKeys.delete(key);
  });

  existingKeys.forEach((key) => {
    const input = dashboardVisibilitySettings.querySelector(`[data-visibility-key="${key}"]`);
    const row = input ? input.closest(".switch-row") : null;
    row?.remove();
  });

  privateDiagnostics.log("[dashboard-visibility] rendered toggles", dashboardVisibilityOptions.map(([key]) => ({
    key,
    visible: visibility[key] !== false
  })));
}

function getVisibilityFromForm() {
  if (!dashboardVisibilitySettings) {
    return getDashboardVisibility();
  }

  return dashboardVisibilityOptions.reduce((visibility, [key]) => {
    const input = dashboardVisibilitySettings.querySelector(`[data-visibility-key="${key}"]`);
    visibility[key] = input ? input.checked : true;
    return visibility;
  }, {});
}

function updateDashboardVisibilityFromForm() {
  dashboardSettings = {
    ...dashboardSettings,
    dashboardVisibility: getVisibilityFromForm()
  };
  applyDashboardVisibility();
}

function updateBuildingSettingsFromForm() {
  dashboardSettings = {
    ...dashboardSettings,
    buildingSettings: {
      ...(dashboardSettings.buildingSettings || {}),
      showBuildingEditOption: showBuildingEditOption ? showBuildingEditOption.checked : true
    }
  };
  applyBuildingEditVisibility();
}

function applyDashboardVisibility() {
  const visibility = getDashboardVisibility();
  document.querySelectorAll("[data-dashboard-card]").forEach((card) => {
    const key = getDashboardCardVisibilityKey(card.dataset.dashboardCard);
    card.classList.toggle("dashboard-card-hidden", visibility[key] === false);
  });
}

function updateInvoiceReminderSettingsFromForm() {
  dashboardSettings = {
    ...dashboardSettings,
    invoiceReminderSettings: getInvoiceReminderSettingsFromForm()
  };
}

function showSettingsFeedback(text, type = "success") {
  if (!settingsMessage) {
    return;
  }
  settingsMessage.textContent = text;
  settingsMessage.className = `message ${type}`;
}

function getCommonMeterExclusionTenants() {
  return allTenants
    .filter(tenantBelongsToActiveBuilding)
    .filter((tenant) => tenant.status !== "Vacated" && tenant.active !== false)
    .sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
}

function getCommonMeterExclusionRooms() {
  const roomNumbers = new Set();
  allRooms
    .filter(roomBelongsToActiveBuilding)
    .forEach((room) => {
      const roomNumber = String(room.roomNumber || "").trim();
      if (roomNumber) {
        roomNumbers.add(roomNumber);
      }
    });
  allTenants
    .filter(tenantBelongsToActiveBuilding)
    .filter((tenant) => tenant.status !== "Vacated" && tenant.active !== false)
    .forEach((tenant) => {
      const roomNumber = String(tenant.room || "").trim();
      if (roomNumber) {
        roomNumbers.add(roomNumber);
      }
    });

  return [...roomNumbers].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

async function ensureCommonMeterExclusionDataLoaded() {
  const needsRooms = allRooms.filter(roomBelongsToActiveBuilding).length === 0;
  const needsTenants = allTenants.filter(tenantBelongsToActiveBuilding).length === 0;

  if (!needsRooms && !needsTenants) {
    return;
  }

  try {
    const tasks = [];
    if (needsRooms) {
      tasks.push(loadRooms());
    }
    if (needsTenants) {
      tasks.push(loadTenants());
    }
    await Promise.all(tasks);
  } catch (error) {
    privateDiagnostics.error("[common-meter-exclusions] Could not load rooms/tenants", error);
  }
}

function updateCommonMeterExclusions(type, value, checked) {
  const exclusions = getCommonMeterExclusions();
  const key = type === "room" ? "excludedRooms" : "excludedTenants";
  const values = new Set(exclusions[key]);
  if (checked) {
    values.add(String(value));
  } else {
    values.delete(String(value));
  }
  dashboardSettings = {
    ...dashboardSettings,
    commonMeterExclusions: {
      ...exclusions,
      [key]: [...values]
    }
  };
  renderCommonMeterExclusions();
}

function addCommonMeterExclusion(type, value) {
  if (!value) {
    showSettingsFeedback(type === "room" ? "Select a room to exclude." : "Select a tenant to exclude.", "error");
    return;
  }
  const exclusions = getCommonMeterExclusions();
  const key = type === "room" ? "excludedRooms" : "excludedTenants";
  if (exclusions[key].includes(String(value))) {
    showSettingsFeedback(type === "room" ? "Room is already excluded." : "Tenant is already excluded.", "error");
    return;
  }
  updateCommonMeterExclusions(type, value, true);
  if (type === "room") {
    privateDiagnostics.log("Room added to exclusion", value);
    showSettingsFeedback(`Room ${value} added to common meter exclusions.`);
  } else {
    privateDiagnostics.log("Tenant added to exclusion", value);
    const tenant = getCommonMeterExclusionTenants().find((item) => String(item.id) === String(value));
    showSettingsFeedback(`${tenant?.name || "Tenant"} added to common meter exclusions.`);
  }
}

function removeCommonMeterExclusion(type, value) {
  if (!value) {
    return;
  }
  updateCommonMeterExclusions(type, value, false);
  showSettingsFeedback(type === "room" ? `Room ${value} removed from exclusions.` : "Tenant removed from exclusions.");
}

function renderCommonMeterExclusions() {
  if (!commonExcludedRoomsList || !commonExcludedTenantsList) {
    return;
  }

  const exclusions = getCommonMeterExclusions();
  const excludedRooms = new Set(exclusions.excludedRooms);
  const excludedTenants = new Set(exclusions.excludedTenants);
  const rooms = getCommonMeterExclusionRooms();
  const roomSearch = String(commonRoomExclusionSearch?.value || "").trim().toLowerCase();
  const selectableRooms = rooms.filter((room) => !excludedRooms.has(room) && (!roomSearch || room.toLowerCase().includes(roomSearch)));
  const tenants = getCommonMeterExclusionTenants();
  const tenantMap = new Map(tenants.map((tenant) => [String(tenant.id), tenant]));
  const tenantSearch = String(commonTenantExclusionSearch?.value || "").trim().toLowerCase();
  const selectableTenants = tenants.filter((tenant) => {
    if (excludedTenants.has(String(tenant.id))) {
      return false;
    }
    if (!tenantSearch) {
      return true;
    }
    const searchable = [tenant.name, tenant.room, tenant.phone]
      .map((value) => String(value || "").toLowerCase())
      .join(" ");
    return searchable.includes(tenantSearch);
  });

  if (commonRoomExclusionSelect) {
    commonRoomExclusionSelect.innerHTML = selectableRooms.length
      ? selectableRooms.map((room) => `<option value="${escapeHtml(room)}">Room ${escapeHtml(room)}</option>`).join("")
      : '<option value="">No matching rooms</option>';
    commonRoomExclusionSelect.disabled = selectableRooms.length === 0;
  }
  if (addCommonRoomExclusion) {
    addCommonRoomExclusion.disabled = selectableRooms.length === 0;
  }

  if (commonTenantExclusionSelect) {
    commonTenantExclusionSelect.innerHTML = selectableTenants.length
      ? selectableTenants.map((tenant) => `
        <option value="${escapeHtml(tenant.id)}">${escapeHtml(tenant.name || "Tenant")} - Room ${escapeHtml(showValue(tenant.room))}${tenant.phone ? ` - ${escapeHtml(tenant.phone)}` : ""}</option>
      `).join("")
      : '<option value="">No matching tenants</option>';
    commonTenantExclusionSelect.disabled = selectableTenants.length === 0;
  }
  if (addCommonTenantExclusion) {
    addCommonTenantExclusion.disabled = selectableTenants.length === 0;
  }

  commonExcludedRoomsList.innerHTML = exclusions.excludedRooms.length
    ? exclusions.excludedRooms.map((room) => `
      <span class="excluded-tenant-chip">
        Room ${escapeHtml(room)}
        <button type="button" data-remove-common-exclusion-type="room" data-remove-common-exclusion-value="${escapeHtml(room)}" aria-label="Remove Room ${escapeHtml(room)}">&times;</button>
      </span>
    `).join("")
    : '<p class="muted-copy">No excluded rooms.</p>';

  commonExcludedTenantsList.innerHTML = exclusions.excludedTenants.length
    ? exclusions.excludedTenants.map((tenantId) => {
      const tenant = tenantMap.get(String(tenantId));
      const label = tenant ? `${tenant.name || "Tenant"} - Room ${showValue(tenant.room)}` : `Tenant ${tenantId}`;
      return `
        <span class="excluded-tenant-chip">
          ${escapeHtml(label)}
          <button type="button" data-remove-common-exclusion-type="tenant" data-remove-common-exclusion-value="${escapeHtml(tenantId)}" aria-label="Remove ${escapeHtml(label)}">&times;</button>
        </span>
      `;
    }).join("")
    : '<p class="muted-copy">No excluded tenants.</p>';
}

async function loadSettings() {
  dashboardSettings = await fetchJson(withBuilding(`/api/settings?ts=${Date.now()}`));
  privateDiagnostics.log("Loaded dashboard visibility", getDashboardVisibility());
  privateDiagnostics.log("Loaded common meter exclusions", getCommonMeterExclusions());
  privateDiagnostics.log("Exclusions loaded from settings", getCommonMeterExclusions());
  applyAppearanceSettings();
  renderSettingsForm();
  applyDashboardVisibility();
}

async function initializeSettings() {
  try {
    await loadSettings();
  } catch (error) {
    dashboardSettings = {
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
      buildingSettings: {
        showBuildingEditOption: true
      },
      dashboardVisibility: {}
    };
    renderSettingsForm();
  }
}

function openSettingsModal() {
  renderSettingsForm();
  ensureCommonMeterExclusionDataLoaded().then(renderCommonMeterExclusions);
  if (settingsMessage) {
    settingsMessage.textContent = "";
    settingsMessage.className = "message";
  }
  if (settingsModal) {
    settingsModal.classList.add("open");
    settingsModal.setAttribute("aria-hidden", "false");
  }
}

function closeSettings() {
  if (settingsModal) {
    settingsModal.classList.remove("open");
    settingsModal.setAttribute("aria-hidden", "true");
  }
}

async function saveSettings(event) {
  event.preventDefault();

  const dashboardScope = dashboardScopeAll && dashboardScopeAll.checked ? "all" : "current";
  const invoiceReminderEnabled = invoiceReminderGlobal ? invoiceReminderGlobal.checked : true;
  const invoiceReminderSettings = getInvoiceReminderSettingsFromForm();
  const commonMeterExclusions = getCommonMeterExclusions();
  privateDiagnostics.log("Saving common meter exclusions");
  privateDiagnostics.log("Excluded rooms saved:", commonMeterExclusions.excludedRooms);
  privateDiagnostics.log("Excluded tenants saved:", commonMeterExclusions.excludedTenants);
  const electricityBillingEnabledValue = electricityBillingEnabled ? electricityBillingEnabled.checked : true;
  const commonMeterBillingEnabledValue = commonMeterBillingEnabled ? commonMeterBillingEnabled.checked : false;
  const commonMeterDistributionMethodValue =
    commonMeterDistributionMethod && commonMeterDistributionMethod.value === "occupied-rooms"
      ? "occupied-rooms"
      : "occupied-tenants";
  const electricityTrackingMode = electricityModeTenant && electricityModeTenant.checked ? "tenant" : "room";
  const electricityBillingType =
    electricityBillingTypeShared && electricityBillingTypeShared.checked ? "shared-meter-groups" : "individual-room";
  const appearance = getAppearanceSettingsFromForm();
  const buildingSettings = {
    showBuildingEditOption: showBuildingEditOption ? showBuildingEditOption.checked : true
  };
  const dashboardVisibility = getVisibilityFromForm();
  privateDiagnostics.log("Saving dashboard visibility", dashboardVisibility);
  try {
    const result = await fetchJson(withBuilding("/api/settings"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        dashboardScope,
        invoiceReminderEnabled,
        invoiceReminderSettings,
        electricityBillingEnabled: electricityBillingEnabledValue,
        electricityTrackingMode,
        electricityBillingType,
        commonMeterBillingEnabled: commonMeterBillingEnabledValue,
        commonMeterDistributionMethod: commonMeterDistributionMethodValue,
        commonMeterExclusions,
        appearance,
        buildingSettings,
        dashboardVisibility
      })
    });
    dashboardSettings = result.settings || result;
    privateDiagnostics.log("Exclusion settings saved", getCommonMeterExclusions());
    renderSettingsForm();
    applyBuildingEditVisibility();
    if (settingsMessage) {
      settingsMessage.textContent = "Settings saved.";
      settingsMessage.className = "message success";
    }
    await refreshPage();
    if (visualAnalyticsModal && visualAnalyticsModal.classList.contains("open")) {
      await loadVisualAnalytics();
    }
  } catch (error) {
    if (settingsMessage) {
      settingsMessage.textContent = error.message || "Could not save settings.";
      settingsMessage.className = "message error";
    }
  }
}

function openAnalyticsModal() {
  if (visualAnalyticsModal) {
    visualAnalyticsModal.classList.add("open");
    visualAnalyticsModal.setAttribute("aria-hidden", "false");
  }
  loadVisualAnalytics();
}

function closeAnalytics() {
  if (visualAnalyticsModal) {
    visualAnalyticsModal.classList.remove("open");
    visualAnalyticsModal.setAttribute("aria-hidden", "true");
  }
}

function createEmptyAnalyticsMessage(text) {
  const messageElement = document.createElement("p");
  messageElement.className = "empty visual-empty";
  messageElement.textContent = text;
  return messageElement;
}

function getChartConstructor() {
  return window.Chart;
}

function destroyChart(chart) {
  if (chart) {
    chart.destroy();
  }
}

function renderOccupancy(occupancy) {
  const percentage = Number(occupancy?.occupancyPercentage || 0);
  if (occupancyCircle) {
    occupancyCircle.style.setProperty("--occupancy", percentage);
  }
  if (occupancyPercent) {
    occupancyPercent.textContent = `${percentage}%`;
  }
  if (occupancyRooms) {
    occupancyRooms.textContent = `${occupancy?.occupiedRooms || 0} / ${occupancy?.totalRooms || 0} rooms`;
  }
}

function renderOccupancyDonut(occupancy = {}) {
  renderOccupancy(occupancy);
  const Chart = getChartConstructor();
  if (!occupancyDonutChart || !Chart) {
    return;
  }

  destroyChart(occupancyChartInstance);
  occupancyChartInstance = new Chart(occupancyDonutChart, {
    type: "doughnut",
    data: {
      labels: ["Fully Occupied", "Partially Occupied", "Vacant"],
      datasets: [{
        data: [occupancy.fullRooms || 0, occupancy.partialRooms || 0, occupancy.vacantRooms || 0],
        backgroundColor: ["#10b981", "#f59e0b", "#ef4444"],
        borderColor: getCssVariable("--panel", "#ffffff"),
        borderWidth: 4,
        hoverOffset: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "72%",
      plugins: {
        legend: { position: "bottom", labels: { boxWidth: 10, usePointStyle: true } },
        tooltip: { callbacks: { label: (context) => `${context.label}: ${context.raw} rooms` } }
      }
    }
  });
}

function renderPaymentStatusChart(paymentStatus = {}) {
  const Chart = getChartConstructor();
  if (!paymentStatusChart || !Chart) {
    return;
  }

  destroyChart(paymentStatusChartInstance);
  paymentStatusChartInstance = new Chart(paymentStatusChart, {
    type: "doughnut",
    data: {
      labels: ["Paid", "Partial", "Pending", "Awaiting Invoice"],
      datasets: [{
        data: [
          paymentStatus.paid || 0,
          paymentStatus.partial || 0,
          paymentStatus.pending || 0,
          paymentStatus.awaitingInvoice || 0
        ],
        backgroundColor: ["#16a34a", "#f59e0b", "#dc2626", "#94a3b8"],
        borderColor: getCssVariable("--panel", "#ffffff"),
        borderWidth: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "68%",
      plugins: {
        legend: { position: "bottom", labels: { boxWidth: 10, usePointStyle: true } }
      }
    }
  });
}

function formatMonthLabel(month) {
  const [year, monthNumber] = String(month || "").split("-");
  if (!year || !monthNumber) {
    return month || "-";
  }
  return new Date(Number(year), Number(monthNumber) - 1, 1).toLocaleDateString("en-IN", {
    month: "short",
    year: "numeric"
  });
}

function renderRevenueChart(revenue = []) {
  const Chart = getChartConstructor();
  if (!revenueBarChart || !Chart) {
    return;
  }

  destroyChart(revenueChartInstance);
  revenueChartInstance = new Chart(revenueBarChart, {
    type: "bar",
    data: {
      labels: revenue.map((item) => formatMonthLabel(item.month)),
      datasets: [
        { label: "Rent Collected", data: revenue.map((item) => item.rentCollected || 0), backgroundColor: getCssVariable("--accent", "#2563eb"), borderRadius: 8 },
        { label: "Pending Rent", data: revenue.map((item) => item.pendingRent || 0), backgroundColor: "#f59e0b", borderRadius: 8 },
        { label: "Expenses", data: revenue.map((item) => item.expenses || 0), backgroundColor: "#ef4444", borderRadius: 8 },
        { label: "Estimated Profit", data: revenue.map((item) => item.estimatedProfit || 0), backgroundColor: "#10b981", borderRadius: 8 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: { display: false } },
        y: {
          beginAtZero: true,
          ticks: { callback: (value) => `Rs. ${Number(value).toLocaleString("en-IN")}` }
        }
      },
      plugins: {
        legend: { position: "bottom", labels: { boxWidth: 10, usePointStyle: true } },
        tooltip: { callbacks: { label: (context) => `${context.dataset.label}: ${formatMoney(context.raw)}` } }
      }
    }
  });
}

function renderOccupancyGrid(rooms) {
  if (!occupancyGrid) {
    return;
  }

  occupancyGrid.innerHTML = "";
  if (!rooms || rooms.length === 0) {
    occupancyGrid.appendChild(createEmptyAnalyticsMessage("No room data available yet."));
    return;
  }

  rooms.forEach((room) => {
    const tile = document.createElement("div");
    const status = room.status || "vacant";
    const statusLabel = status === "partial" ? "Partially Occupied" : status === "full" ? "Fully Occupied" : "Vacant";
    const roomNumberText = room.roomNumber || room.room || "-";
    tile.className = `room-tile room-${status === "partial" ? "pending" : status === "full" ? "occupied" : "vacant"}`;
    tile.title = `${roomNumberText}: ${statusLabel}`;

    const roomNumber = document.createElement("strong");
    roomNumber.textContent = roomNumberText;

    const statusElement = document.createElement("span");
    statusElement.textContent = statusLabel;

    const bedSummary = document.createElement("small");
    bedSummary.textContent = `${room.occupiedBeds || 0}/${room.capacity || 0} beds`;

    tile.appendChild(roomNumber);
    tile.appendChild(statusElement);
    tile.appendChild(bedSummary);
    occupancyGrid.appendChild(tile);
  });
}

function renderElectricityInsights(insights = {}) {
  const highest = insights.highestUsageRoom;
  const lowest = insights.lowestUsageRoom;

  if (highestElectricityRoom) {
    highestElectricityRoom.textContent = highest ? `Room ${highest.room}` : "-";
  }
  if (highestElectricityDetail) {
    highestElectricityDetail.textContent = highest
      ? `${Number(highest.units || 0).toLocaleString("en-IN")} units · ${formatMoney(highest.amount || 0)}`
      : "No electricity readings yet.";
  }
  if (lowestElectricityRoom) {
    lowestElectricityRoom.textContent = lowest ? `Room ${lowest.room}` : "-";
  }
  if (lowestElectricityDetail) {
    lowestElectricityDetail.textContent = lowest
      ? `${Number(lowest.units || 0).toLocaleString("en-IN")} units · ${formatMoney(lowest.amount || 0)}`
      : "No electricity readings yet.";
  }
  if (totalElectricityBilled) {
    totalElectricityBilled.textContent = formatMoney(insights.totalBilled || 0);
  }
}

function renderBuildingPerformance(performance = []) {
  if (!buildingPerformanceGrid) {
    return;
  }

  buildingPerformanceGrid.innerHTML = "";
  if (!performance || performance.length === 0) {
    buildingPerformanceGrid.appendChild(createEmptyAnalyticsMessage("No building data available yet."));
    return;
  }

  performance.forEach((building) => {
    const card = document.createElement("article");
    card.className = "building-performance-card";
    card.innerHTML = `
      <div>
        <strong>${escapeHtml(building.name || "Building")}</strong>
        <span>${building.occupiedRooms || 0}/${building.totalRooms || 0} rooms occupied</span>
      </div>
      <div class="performance-meter" aria-hidden="true">
        <i style="width: ${Math.min(Math.max(Number(building.occupancyPercentage || 0), 0), 100)}%"></i>
      </div>
      <div class="performance-values">
        <span>${Number(building.occupancyPercentage || 0)}% occupancy</span>
        <span>${formatMoney(building.revenue || 0)} collected</span>
      </div>
    `;
    buildingPerformanceGrid.appendChild(card);
  });
}

async function loadVisualAnalytics() {
  if (!visualAnalyticsModal) {
    return;
  }

  try {
    const analyticsUrl = withBuilding(`/api/visual-analytics?ts=${Date.now()}`);
    const analytics = await fetchJson(analyticsUrl);
    privateDiagnostics.log("[analytics] visual response", analytics);
    if (analytics.success === false) {
      throw new Error(analytics.message || "Could not load analytics.");
    }
    if (analyticsScopeLabel) {
      analyticsScopeLabel.textContent =
        analytics.scope === "all" ? "All Buildings Combined" : "Current Building Only";
    }
    renderOccupancyDonut(analytics.occupancy || {});
    renderPaymentStatusChart(analytics.paymentStatus || {});
    renderRevenueChart(Array.isArray(analytics.revenue) ? analytics.revenue : []);
    renderElectricityInsights(analytics.electricityInsights || {});
    renderOccupancyGrid(Array.isArray(analytics.occupancy?.rooms) ? analytics.occupancy.rooms : []);
    renderBuildingPerformance(Array.isArray(analytics.buildingPerformance) ? analytics.buildingPerformance : []);
  } catch (error) {
    if (occupancyGrid) {
      occupancyGrid.innerHTML = "";
      occupancyGrid.appendChild(createEmptyAnalyticsMessage(error.message || "Could not load analytics."));
    }
  }
}

async function loadDashboard() {
  const response = await fetch(withBuilding("/api/dashboard"));
  const dashboard = await response.json();

  dashboardData = {
    totalRent: dashboard.totalRent,
    totalPendingRent: dashboard.totalPendingRent,
    totalElectricityCollection: dashboard.totalElectricityCollection
  };

  if (totalTenants) {
    totalTenants.textContent = dashboard.totalTenants;
  }

  if (unpaidTenants) {
    unpaidTenants.textContent = dashboard.unpaidTenants;
  }

  updateDashboard();
}

async function loadAnalytics() {
  const analytics = await fetchJson(withBuilding("/api/analytics"));

  analyticsTotalTenants.textContent = analytics.totalTenants;
  analyticsOccupiedRooms.textContent = analytics.occupiedRooms;
  analyticsRentCollected.textContent = formatMoney(analytics.monthlyRentCollected);
  analyticsPendingRent.textContent = formatMoney(analytics.pendingRent);
  analyticsMonthlyExpenses.textContent = formatMoney(analytics.monthlyExpenses);
  analyticsMonthlyProfit.textContent = formatMoney(analytics.estimatedMonthlyProfit) +
    (analytics.unlinkedSalaryExpenses || analytics.legacyPayrollUnlinked ? " (payroll review pending)" : "");
  if (analyticsStaffExpense) {
    analyticsStaffExpense.textContent = formatMoney(analytics.staffExpense);
  }
  if (analyticsRationExpense) {
    analyticsRationExpense.textContent = formatMoney(analytics.rationExpense);
  }
  applyDashboardVisibility();
}

function updateDashboard() {
  const hiddenAmount = "₹ ******";

  if (totalRent) {
    totalRent.textContent = isVisible ? formatMoney(dashboardData.totalRent) : hiddenAmount;
  }

  if (pendingRent) {
    pendingRent.textContent = isVisible ? formatMoney(dashboardData.totalPendingRent) : hiddenAmount;
  }

  if (electricityCollection) {
    electricityCollection.textContent = isVisible
      ? formatMoney(dashboardData.totalElectricityCollection)
      : hiddenAmount;
  }

  privacyToggleButtons.forEach((button) => {
    button.textContent = isVisible ? "◉" : "⊘";
    button.setAttribute("aria-label", isVisible ? "Hide amounts" : "Show amounts");
    button.setAttribute("title", isVisible ? "Hide amounts" : "Show amounts");
  });
  applyDashboardVisibility();
}

function toggleVisibility() {
  isVisible = !isVisible;
  localStorage.setItem("showAmounts", isVisible);
  updateDashboard();
}

window.toggleVisibility = toggleVisibility;

function showAppSection(sectionName) {
  const showStaff = sectionName === "staff";
  const showRooms = sectionName === "rooms";
  const showExpenses = sectionName === "expenses";
  const showTenants = sectionName === "tenants";

  staffTab.classList.toggle("active", showStaff);
  roomsTab?.classList.toggle("active", showRooms);
  expensesTab?.classList.toggle("active", showExpenses);
  tenantsTab.classList.toggle("active", showTenants);
  staffSection.classList.toggle("active-section", showStaff);
  roomsSection?.classList.toggle("active-section", showRooms);
  expensesSection?.classList.toggle("active-section", showExpenses);
  tenantsSection.classList.toggle("active-section", showTenants);

  if (showStaff) {
    refreshStaffArea();
  }

  if (showRooms) {
    loadRooms();
  }

  if (showExpenses) {
    refreshExpensesArea();
  }

  const activeSection = showRooms
    ? roomsSection
    : showExpenses
      ? expensesSection
      : showStaff
        ? staffSection
        : tenantsSection;
  if (window.matchMedia("(max-width: 768px)").matches) {
    requestAnimationFrame(() => {
      activeSection?.scrollIntoView({ block: "start", inline: "nearest", behavior: "auto" });
    });
  }
}

function getTodayInputDate() {
  return new Date().toISOString().slice(0, 10);
}

function getExpenseQueryString() {
  const params = new URLSearchParams();
  params.set("filter", expenseFilter?.value || "all-time");
  if (expenseFilter?.value === "custom") {
    if (expenseStartDate?.value) {
      params.set("startDate", expenseStartDate.value);
    }
    if (expenseEndDate?.value) {
      params.set("endDate", expenseEndDate.value);
    }
  }

  return params.toString();
}

function getExpenseFilterLabel() {
  if (!expenseFilter) {
    return "All Time";
  }

  const selectedLabel = expenseFilter.options[expenseFilter.selectedIndex]?.text || "All Time";
  if (expenseFilter.value === "custom") {
    const start = expenseStartDate?.value ? formatDate(expenseStartDate.value) : "Start";
    const end = expenseEndDate?.value ? formatDate(expenseEndDate.value) : "End";
    return `${selectedLabel}: ${start} - ${end}`;
  }

  return selectedLabel;
}

function updateExpenseFilterVisibility() {
  const showCustom = expenseFilter?.value === "custom";
  document.querySelectorAll(".expense-custom-filter").forEach((element) => {
    element.classList.toggle("hidden", !showCustom);
  });
}

function showExpenseMessage(text, type = "") {
  if (!expenseMessage) {
    return;
  }

  expenseMessage.textContent = text;
  expenseMessage.className = `message ${type}`.trim();
}

function getExpenseFormData() {
  const rawAmount = expenseAmount.value.trim();
  privateDiagnostics.log("[expense] original amount input", rawAmount);
  return {
    title: expenseTitle.value.trim(),
    category: expenseCategory.value,
    amount: rawAmount,
    date: expenseDate.value,
    paymentMode: expensePaymentMode.value,
    notes: expenseNotes.value.trim()
  };
}

function getExpenseAmountValue(value) {
  const normalized = String(value || "").replace(/,/g, "").trim();
  return Number(normalized);
}

function getExpenseCreatedDate(expense) {
  return expense.createdDate || expense.createdAt || expense.date || "";
}

function formatExpenseCreatedAt(expense) {
  const dateLabel = formatDate(getExpenseCreatedDate(expense));
  const timeLabel = String(expense.createdTime || "").trim();
  return timeLabel ? `${dateLabel} ${timeLabel}` : dateLabel;
}

function validateExpenseForm(payload) {
  if (!payload.title || !payload.category || !payload.amount || !payload.date || !payload.paymentMode) {
    showExpenseMessage("Please fill all required expense details.", "error");
    return false;
  }

  if (Number.isNaN(getExpenseAmountValue(payload.amount)) || getExpenseAmountValue(payload.amount) <= 0) {
    showExpenseMessage("Expense amount must be greater than zero.", "error");
    return false;
  }

  return true;
}

function normalizeExpenseAmountInput() {
  if (!expenseAmount) {
    return;
  }

  const originalValue = expenseAmount.value;
  const sanitizedValue = originalValue
    .replace(/[^\d.]/g, "")
    .replace(/(\..*)\./g, "$1");

  if (originalValue !== sanitizedValue) {
    privateDiagnostics.log("[expense] sanitized amount input", { originalValue, sanitizedValue });
    expenseAmount.value = sanitizedValue;
  }
}

function openExpenseEditor() {
  if (!expenseModal) {
    return;
  }

  expenseModal.classList.add("open");
  expenseModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-scroll-lock");
  setTimeout(() => expenseTitle?.focus(), 0);
}

function closeExpenseEditor({ reset = true } = {}) {
  if (expenseModal) {
    expenseModal.classList.remove("open");
    expenseModal.setAttribute("aria-hidden", "true");
  }
  document.body.classList.remove("modal-scroll-lock");
  if (reset) {
    resetExpenseForm();
  }
}

function startNewExpense() {
  resetExpenseForm();
  showExpenseMessage("");
  openExpenseEditor();
}

function resetExpenseForm() {
  editingExpenseId = null;
  expenseForm?.reset();
  if (expenseDate) {
    expenseDate.value = getTodayInputDate();
  }
  if (expenseFormTitle) {
    expenseFormTitle.textContent = "Add Expense";
  }
  if (expenseSubmitButton) {
    expenseSubmitButton.textContent = "Add Expense";
  }
  cancelExpenseEditButton?.classList.add("hidden");
}

function getHighestExpenseCategory(expenses) {
  const totalsByCategory = expenses.reduce((totals, expense) => {
    const category = expense.category || "Uncategorized";
    totals[category] = (totals[category] || 0) + Number(expense.amount || 0);
    return totals;
  }, {});

  const [category, amount] = Object.entries(totalsByCategory)
    .sort((first, second) => second[1] - first[1])[0] || [];

  return category ? `${category} (${formatMoney(amount)})` : "-";
}

function removeLegacyExpenseSummaryCards() {
  const legacyLabels = new Set(["Total Income", "Estimated Profit", "Pending Collection"]);
  document.querySelectorAll(".expense-summary .stat-card").forEach((card) => {
    const label = card.querySelector("span")?.textContent?.trim();
    if (legacyLabels.has(label)) {
      card.remove();
    }
  });
}

function applyExpenseDashboard(dashboard = {}) {
  removeLegacyExpenseSummaryCards();

  const currentMonth = getCurrentMonth();
  const totalExpenses = dashboard.totalExpenses !== undefined
    ? Number(dashboard.totalExpenses || 0)
    : allExpenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
  const thisMonthExpenses = allExpenses
    .filter((expense) => String(expense.date || "").startsWith(currentMonth))
    .reduce((sum, expense) => sum + Number(expense.amount || 0), 0);

  if (expenseTotalExpenses) {
    expenseTotalExpenses.textContent = formatMoney(totalExpenses);
  }
  if (expenseThisMonthExpenses) {
    expenseThisMonthExpenses.textContent = formatMoney(thisMonthExpenses);
  }
  if (expenseCount) {
    expenseCount.textContent = String(allExpenses.length);
  }
  if (expenseTopCategory) {
    expenseTopCategory.textContent = getHighestExpenseCategory(allExpenses);
  }
  if (expenseSummaryActiveFilter) {
    expenseSummaryActiveFilter.textContent = getExpenseFilterLabel();
  }
}

function renderExpenseRows() {
  if (!expenseTableBody) {
    return;
  }

  const searchText = expenseSearch?.value.trim() || "";
  const category = expenseCategoryFilter?.value || "";
  const paymentMode = expensePaymentModeFilter?.value || "";
  const expenses = allExpenses
    .filter((expense) => !category || expense.category === category)
    .filter((expense) => !paymentMode || expense.paymentMode === paymentMode)
    .filter((expense) => {
      if (!searchText) {
        return true;
      }
      const keyword = searchText.toLowerCase();
      return [expense.title, expense.category, expense.paymentMode, expense.notes]
        .some((value) => String(value || "").toLowerCase().includes(keyword));
    });
  const visibleAmount = expenses.reduce((sum, expense) => sum + (expense.linkedPayrollExpenseId ? 0 : Math.round(Number(expense.amount || 0) * 100)), 0) / 100;
  const totalCount = Math.max(Number(totalAvailableExpenses || 0), allExpenses.length, expenses.length);

  if (expenseVisibleCount) {
    expenseVisibleCount.textContent = `Showing ${expenses.length} of ${totalCount} expenses`;
  }
  if (expenseVisibleAmount) {
    expenseVisibleAmount.textContent = formatMoney(visibleAmount);
  }
  if (expenseActiveFilter) {
    expenseActiveFilter.textContent = getExpenseFilterLabel();
  }
  if (expenseTotalExpenses) {
    expenseTotalExpenses.textContent = formatMoney(visibleAmount);
  }
  if (expenseCount) {
    expenseCount.textContent = String(expenses.length);
  }
  if (expenseSummaryActiveFilter) {
    expenseSummaryActiveFilter.textContent = getExpenseFilterLabel();
  }
  if (expenseHiddenNotice) {
    const hiddenCount = Math.max(totalCount - expenses.length, 0);
    expenseHiddenNotice.textContent = hiddenCount > 0
      ? `Filters are hiding ${hiddenCount} expense ${hiddenCount === 1 ? "record" : "records"}.`
      : "No expense records are hidden by filters.";
    if (expensePayrollReview) expenseHiddenNotice.textContent += " Payroll reconciliation pending; cash totals are provisional.";
    expenseHiddenNotice.classList.toggle("warning", hiddenCount > 0 || expensePayrollReview);
  }

  if (expenses.length === 0) {
    expenseTableBody.innerHTML = '<tr><td colspan="6" class="empty">No expenses found for this period.</td></tr>';
    return;
  }

  expenseTableBody.innerHTML = "";
  expenses.forEach((expense) => {
    const row = document.createElement("tr");
    const dateCell = appendTableCell(row, "Date", "");
    dateCell.className = "expense-date-cell";
    const dateStack = document.createElement("div");
    dateStack.className = "expense-date-stack";
    const createdDate = document.createElement("strong");
    createdDate.textContent = formatExpenseCreatedAt(expense);
    const expenseDate = document.createElement("span");
    expenseDate.textContent = `Expense: ${formatDate(expense.date)}`;
    dateStack.appendChild(createdDate);
    dateStack.appendChild(expenseDate);
    dateCell.appendChild(dateStack);

    const titleCell = appendTableCell(row, "Expense Title", "");
    appendHighlightedText(titleCell, showValue(expense.title), searchText);
    const categoryCell = appendTableCell(row, "Category", "");
    appendHighlightedText(categoryCell, showValue(expense.category), searchText);
    const amountCell = appendTableCell(row, "Amount", formatMoney(expense.amount || 0));
    amountCell.classList.add("expense-amount-cell");
    const modeCell = appendTableCell(row, "Payment Mode", "");
    appendHighlightedText(modeCell, showValue(expense.paymentMode), searchText);

    const actionCell = document.createElement("td");
    actionCell.className = "action-cell";
    actionCell.dataset.label = "Actions";
    if (expense.payrollRecordId || expense.linkedPayrollExpenseId) {
      actionCell.textContent = expense.payrollRecordId ? `Payroll · ${expense.transactionStatus}` : "Linked duplicate";
      actionCell.appendChild(createActionButton("View Payroll", "small-button", async () => {
        try {
          const related = expense.payrollRecordId ? expense :
            (await fetchJson(withBuilding("/api/expenses?filter=all-time"))).expenses
              .find(item => item.id === expense.linkedPayrollExpenseId);
          showAppSection("staff");
          await loadStaffList();
          const member = allStaff.find(item => item.id === related?.staffId);
          if (member) showPayrollActions(member);
        } catch (error) { alert(error.message); }
      }));
    } else {
      actionCell.appendChild(createActionButton("Edit", "small-button edit-button", () => editExpense(expense)));
      actionCell.appendChild(createActionButton("Delete", "small-button delete-button", () => deleteExpense(expense.id)));
      if (expense.category === "Staff Salary") {
        actionCell.appendChild(createActionButton("Link Payroll", "small-button", () => linkSalaryExpense(expense)));
      }
    }
    row.appendChild(actionCell);
    expenseTableBody.appendChild(row);
  });
}

function getFilteredExpensesForReport() {
  const searchText = expenseSearch?.value.trim() || "";
  const category = expenseCategoryFilter?.value || "";
  const paymentMode = expensePaymentModeFilter?.value || "";

  return allExpenses
    .filter((expense) => !category || expense.category === category)
    .filter((expense) => !paymentMode || expense.paymentMode === paymentMode)
    .filter((expense) => {
      if (!searchText) {
        return true;
      }
      const keyword = searchText.toLowerCase();
      return [expense.title, expense.category, expense.paymentMode, expense.notes]
        .some((value) => String(value || "").toLowerCase().includes(keyword));
    });
}

async function linkSalaryExpense(expense) {
  try {
    const result = await fetchJson(withBuilding("/api/expenses?filter=all-time"));
    const candidates = result.expenses.filter(item => item.payrollRecordId && item.transactionStatus === "Posted" && item.amount === expense.amount);
    if (!candidates.length) return alert("No matching posted payroll payment in this building.");
    const choice = prompt("Link only if this is the same payment. Linked duplicates are excluded from cash totals.\n" +
      candidates.map((item, index) => `${index + 1}. ${item.staffName} · ${item.date} · ${item.paymentType}`).join("\n"));
    const payment = candidates[Number(choice) - 1];
    if (!payment) return;
    await fetchJson(withBuilding(`/api/expenses/${encodeURIComponent(expense.id)}/payroll-link`), {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transactionId: payment.id })
    });
    await refreshPage();
  } catch (error) { alert(error.message); }
}

function showPayrollActions(staff) {
  const dialog = document.createElement("dialog");
  dialog.className = "panel";
  dialog.style.cssText = "width:min(34rem, calc(100% - 2rem));max-height:85vh;overflow:auto";
  dialog.innerHTML = `<h2></h2><form>
    <label>Type <select name="type"><option value="advance">Advance</option><option value="salary">Salary Payment</option></select></label>
    <label>Amount <input name="amount" inputmode="decimal" required></label>
    <label>Payment Date <input name="date" type="date" required></label>
    <label>Payment Mode <input name="mode"></label>
    <button type="submit">Record Payment</button>
    <button type="button" data-close>Close</button>
    <p role="status"></p></form><div data-history></div>`;
  dialog.querySelector("h2").textContent = `Payroll: ${staff.staffName}`;
  const form = dialog.querySelector("form");
  const date = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
  form.elements.date.value = date;
  const message = dialog.querySelector("[role=status]");
  const send = async payload => {
    if (form.dataset.saving) return;
    form.dataset.saving = "true";
    try {
      await fetchSettlement(withBuilding(`/api/staff/${encodeURIComponent(staff.id)}/payroll`), {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
      });
      dialog.close();
      await refreshStaffArea();
      await refreshPage();
    } catch (error) { message.textContent = error.message; }
    finally { delete form.dataset.saving; }
  };
  form.addEventListener("submit", event => {
    event.preventDefault();
    send({ ...Object.fromEntries(new FormData(form)), month: date.slice(0, 7) });
  });
  dialog.querySelector("[data-close]").onclick = () => dialog.close();
  for (const period of Object.values(staff.payroll || {}).reverse()) {
    for (const event of period.events || []) {
      const line = document.createElement("p");
      const reversed = period.events.some(item => item.reverseId === event.id);
      line.textContent = `${event.date}: ${event.reverseId ? "Reversal" : event.type === "advance" ? "Advance" : "Salary Payment"} · ${formatMoney(event.amountPaise / 100)}${reversed ? " · Reversed" : ""} `;
      if (!event.reverseId && !reversed) line.appendChild(createActionButton("Reverse", "small-button", () => {
        if (confirm("Reverse this payroll payment?")) send({ month: period.month, reverseId: event.id });
      }));
      dialog.querySelector("[data-history]").appendChild(line);
    }
  }
  dialog.addEventListener("close", () => dialog.remove(), { once: true });
  document.body.appendChild(dialog);
  dialog.showModal();
}

async function loadExpenses() {
  const query = getExpenseQueryString();
  const result = await fetchJson(withBuilding(`/api/expenses?${query}`));
  allExpenses = Array.isArray(result.expenses) ? result.expenses : [];
  totalAvailableExpenses = Number(result.totalAvailable ?? allExpenses.length);
  expensePayrollReview = Boolean(result.dashboard?.legacyPayrollUnlinked || result.dashboard?.unlinkedSalaryExpenses);
  applyExpenseDashboard(result.dashboard || {});
  renderExpenseRows();
}

async function refreshExpensesArea() {
  try {
    updateExpenseFilterVisibility();
    await loadExpenses();
    await loadAnalytics();
    await loadDashboard();
  } catch (error) {
    showExpenseMessage(error.message || "Could not load expenses.", "error");
  }
}

function editExpense(expense) {
  editingExpenseId = expense.id;
  expenseTitle.value = expense.title || "";
  expenseCategory.value = expense.category || "";
  expenseAmount.value = expense.amount ?? "";
  expenseDate.value = expense.date || getTodayInputDate();
  expensePaymentMode.value = expense.paymentMode || "";
  expenseNotes.value = expense.notes || "";
  expenseFormTitle.textContent = "Edit Expense";
  expenseSubmitButton.textContent = "Update Expense";
  cancelExpenseEditButton.classList.remove("hidden");
  showExpenseMessage("");
  openExpenseEditor();
}

async function saveExpense(event) {
  event.preventDefault();
  normalizeExpenseAmountInput();
  const payload = getExpenseFormData();
  if (!validateExpenseForm(payload)) {
    return;
  }
  if (payload.category === "Staff Salary" && !confirm(
    "Payments recorded in Staff already appear in Expenses. Save this as a separate entry? You can link it afterward if it represents the same payment."
  )) return;
  payload.amount = getExpenseAmountValue(payload.amount);
  privateDiagnostics.log("[expense] submit payload", payload);

  const query = getExpenseQueryString();
  const url = editingExpenseId ? `/api/expenses/${editingExpenseId}?${query}` : `/api/expenses?${query}`;
  const method = editingExpenseId ? "PUT" : "POST";
  const isEditing = Boolean(editingExpenseId);

  try {
    await fetchJson(withBuilding(url), {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(addBuildingToPayload(payload))
    });
    resetExpenseForm();
    showExpenseMessage(isEditing ? "Expense updated." : "Expense saved.", "success");
    closeExpenseEditor({ reset: false });
    await refreshExpensesArea();
  } catch (error) {
    const message = String(error.message || "");
    if (message.includes("API route not found")) {
      showExpenseMessage("Expense API is not loaded yet. Please restart the local server, then hard refresh this page.", "error");
    } else {
      showExpenseMessage(message || "Could not save expense.", "error");
    }
  }
}

async function deleteExpense(id) {
  const confirmed = confirm("Delete this expense? It will be hidden but kept in history.");
  if (!confirmed) {
    return;
  }

  try {
    await fetchJson(withBuilding(`/api/expenses/${id}?${getExpenseQueryString()}`), { method: "DELETE" });
    showExpenseMessage("Expense deleted.", "success");
    await refreshExpensesArea();
  } catch (error) {
    showExpenseMessage(error.message || "Could not delete expense.", "error");
  }
}

function showStaffSubSection(sectionName) {
  const showRation = sectionName === "ration";

  rationSubTab.classList.toggle("active", showRation);
  salarySubTab.classList.toggle("active", !showRation);
  rationSection.classList.toggle("active-staff-panel", showRation);
  salarySection.classList.toggle("active-staff-panel", !showRation);
}

function showStaffMessage(text, type) {
  staffMessage.textContent = text;
  staffMessage.className = `message ${type}`;
}

async function fetchJson(url, options) {
  privateDiagnostics.log("[fetchJson] request", url, options?.method || "GET");
  const response = await fetch(url, options);
  const responseText = await response.text();
  let data = {};

  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch (error) {
      privateDiagnostics.error("[fetchJson] non-json response", {
        url,
        status: response.status,
        contentType: response.headers.get("content-type"),
        preview: responseText.slice(0, 180)
      });
      throw new Error(`Server returned an unexpected response from ${url}.`);
    }
  }

  if (!response.ok) {
    throw Object.assign(new Error(data.message || "Server request failed."), { status: response.status });
  }

  return data;
}

const paymentRetries = new Map();
async function fetchSettlement(url, options) {
  const fingerprint = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify([url, options.body])));
  const signature = "pending-settlement:" + Array.from(new Uint8Array(fingerprint), byte => byte.toString(16).padStart(2, "0")).join("");
  let attempt = paymentRetries.get(signature);
  if (attempt?.pending) return attempt.pending;
  if (!attempt) {
    let previous;
    try { previous = sessionStorage.getItem(signature); } catch {}
    attempt = { key: previous || crypto.randomUUID() };
    try { sessionStorage.setItem(signature, attempt.key); } catch {}
    paymentRetries.set(signature, attempt);
  }
  const clear = () => {
    paymentRetries.delete(signature);
    try { sessionStorage.removeItem(signature); } catch {}
  };
  attempt.pending = fetchJson(url, {
    ...options,
    headers: { ...options.headers, "Idempotency-Key": attempt.key }
  });
  try {
    const result = await attempt.pending;
    clear();
    return result;
  } catch (error) {
    if ([400, 404, 409].includes(error.status)) clear();
    throw error;
  } finally {
    attempt.pending = null;
  }
}

function showRationMessage(text, type) {
  rationMessage.textContent = text;
  rationMessage.className = `message ${type}`;
}

function updateFinalSalaryPreview() {
  const parsePaise = value => {
    const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(value.trim() || "0");
    return match ? Number(match[1]) * 100 + Number((match[2] || "").padEnd(2, "0")) : NaN;
  };
  const salary = parsePaise(monthlySalary.value);
  const advance = parsePaise(advanceTaken.value);
  finalSalaryPreview.textContent = Number.isSafeInteger(salary) && Number.isSafeInteger(advance)
    ? formatMoney(Math.max(salary - advance, 0) / 100) : "Invalid amount";

  if (salary >= 0 && advance > salary) {
    showStaffMessage("Advance taken cannot exceed monthly salary.", "error");
  } else if (staffMessage.textContent === "Advance taken cannot exceed monthly salary.") {
    showStaffMessage("", "");
  }
}

function getStaffFromForm() {
  return {
    staffName: document.getElementById("staffName").value.trim(),
    role: document.getElementById("staffRole").value.trim(),
    phone: document.getElementById("staffPhone").value.trim(),
    joiningDate: document.getElementById("joiningDate").value,
    monthlySalary: monthlySalary.value,
    advanceTaken: advanceTaken.value,
    confirmPayroll: document.getElementById("confirmStaffPayroll").checked,
    advancePaymentDate: document.getElementById("staffAdvanceDate").value,
    paymentStatus: document.getElementById("paymentStatus").value,
    paymentDate: document.getElementById("paymentDate").value
  };
}

function fillStaffForm(staff) {
  document.getElementById("staffName").value = staff.staffName || "";
  document.getElementById("staffRole").value = staff.role || "";
  document.getElementById("staffPhone").value = staff.phone || "";
  document.getElementById("joiningDate").value = staff.joiningDate || "";
  monthlySalary.value = staff.monthlySalary ?? "";
  advanceTaken.value = staff.advanceTaken ?? "";
  document.getElementById("confirmStaffPayroll").checked = false;
  const recentPayroll = Object.values(staff.payroll || {}).sort((a, b) => b.month.localeCompare(a.month))[0];
  document.getElementById("staffAdvanceDate").value = recentPayroll?.advanceDate || "";
  document.getElementById("paymentStatus").value = staff.paymentStatus || "Pending";
  document.getElementById("paymentDate").value = staff.paymentDate || "";
  updateFinalSalaryPreview();
}

function startEditStaff(staff) {
  editingStaffId = staff.id;
  fillStaffForm(staff);
  staffFormTitle.textContent = "Edit Staff";
  staffSubmitButton.textContent = "Update Staff";
  cancelStaffEditButton.classList.remove("hidden");
  showStaffMessage("Editing staff details.", "success");
  staffForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetStaffForm() {
  editingStaffId = null;
  staffForm.reset();
  updateFinalSalaryPreview();
  staffFormTitle.textContent = "Add Staff";
  staffSubmitButton.textContent = "Add Staff";
  cancelStaffEditButton.classList.add("hidden");
}

function getRationFromForm() {
  return {
    itemName: document.getElementById("itemName").value.trim(),
    category: document.getElementById("itemCategory").value.trim(),
    quantity: document.getElementById("itemQuantity").value,
    unit: document.getElementById("itemUnit").value.trim(),
    cost: document.getElementById("itemCost").value,
    minimumRequiredQuantity: document.getElementById("minimumRequiredQuantity").value,
    currentQuantity: document.getElementById("currentQuantity").value,
    purchaseStatus: document.getElementById("purchaseStatus").value,
    location: document.getElementById("rationLocation").value
  };
}

function fillRationForm(item) {
  document.getElementById("itemName").value = item.itemName || "";
  document.getElementById("itemCategory").value = item.category || "";
  document.getElementById("itemQuantity").value = item.quantity ?? "";
  document.getElementById("itemUnit").value = item.unit || "";
  document.getElementById("itemCost").value = item.cost ?? 0;
  document.getElementById("minimumRequiredQuantity").value = item.minimumRequiredQuantity ?? "";
  document.getElementById("currentQuantity").value = item.currentQuantity ?? "";
  document.getElementById("purchaseStatus").value = item.purchaseStatus || "To Purchase";
  document.getElementById("rationLocation").value = item.location || "purchase";
}

function startEditRation(item) {
  editingRationId = item.id;
  fillRationForm(item);
  rationFormTitle.textContent = "Edit Ration Item";
  rationSubmitButton.textContent = "Update Item";
  cancelRationEditButton.classList.remove("hidden");
  showRationMessage("Editing ration item.", "success");
  rationForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetRationForm() {
  editingRationId = null;
  rationForm.reset();
  rationFormTitle.textContent = "Add Ration Item";
  rationSubmitButton.textContent = "Add Item";
  cancelRationEditButton.classList.add("hidden");
}

function isOverdue(tenant) {
  if (!["Pending", "Unpaid", "Partial"].includes(tenant.rentStatus) || !tenant.dueDate) {
    return false;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = new Date(`${tenant.dueDate}T00:00:00`);
  return dueDate < today;
}

function formatDate(dateText) {
  if (!dateText) {
    return "-";
  }

  return new Date(`${dateText}T00:00:00`).toLocaleDateString("en-IN");
}

function showValue(value) {
  if (value === undefined || value === null || value === "") {
    return "-";
  }

  return value;
}

function getNotesHistory(record) {
  return Array.isArray(record?.notesHistory) ? record.notesHistory : [];
}

function getNoteCount(record) {
  return getNotesHistory(record).length;
}

function formatNoteTimestamp(note) {
  if (note.date && note.time) {
    return `${formatDate(note.date)} at ${note.time}`;
  }

  return "Saved note";
}

function getNotesRecord(type, id) {
  const source = type === "staff" ? allStaff : type === "ration" ? allRationItems : allTenants;
  return source.find((item) => item.id === id) || null;
}

function renderNotesHistory(record) {
  const notes = getNotesHistory(record).slice().reverse();
  notesHistory.innerHTML = "";

  if (notes.length === 0) {
    notesHistory.innerHTML = '<p class="empty-history">No notes added yet.</p>';
    return;
  }

  notes.forEach((note) => {
    const item = document.createElement("article");
    item.className = "note-history-item";

    const timestamp = document.createElement("span");
    timestamp.textContent = formatNoteTimestamp(note);

    const text = document.createElement("p");
    text.textContent = note.text;

    item.appendChild(timestamp);
    item.appendChild(text);
    notesHistory.appendChild(item);
  });
}

function openNotesModal(type, id) {
  const record = getNotesRecord(type, id);
  if (!record) {
    return;
  }

  activeNotesTarget = { type, id };
  const displayName = type === "staff" ? record.staffName : type === "ration" ? record.itemName : record.name;
  notesModalTitle.textContent = `${displayName} Notes`;
  newHistoryNote.value = "";
  notesHistoryMessage.textContent = "";
  notesHistoryMessage.className = "message";
  renderNotesHistory(record);
  notesModal.classList.add("open");
  notesModal.setAttribute("aria-hidden", "false");
}

function closeSharedNotesModal() {
  notesModal.classList.remove("open");
  notesModal.setAttribute("aria-hidden", "true");
  activeNotesTarget = null;
}

function calculateElectricity(previousReading, currentReading, rate) {
  const previousValue = Number(String(previousReading || "").trim() || 0);
  const currentValue = Number(String(currentReading || "").trim() || 0);
  const rateValue = Number(String(rate || "").trim() || 0);
  const unitsUsed = Math.max(currentValue - previousValue, 0);
  const electricityBill = unitsUsed * rateValue;

  return { unitsUsed, electricityBill };
}

function getCurrentMonth() {
  return new Date().toISOString().slice(0, 7);
}

function getNextMonth(month) {
  const [year, monthNumber] = String(month || getCurrentMonth()).split("-").map(Number);
  if (!year || !monthNumber) {
    return getCurrentMonth();
  }
  const nextMonthNumber = monthNumber === 12 ? 1 : monthNumber + 1;
  const nextYear = monthNumber === 12 ? year + 1 : year;
  return `${nextYear}-${String(nextMonthNumber).padStart(2, "0")}`;
}

function normalizeElectricityHistory(tenant) {
  if (Array.isArray(tenant.electricity)) {
    return tenant.electricity;
  }

  if (
    tenant.previousMeterReading !== undefined &&
    tenant.currentMeterReading !== undefined &&
    tenant.ratePerUnit !== undefined
  ) {
    const electricity = calculateElectricity(
      tenant.previousMeterReading,
      tenant.currentMeterReading,
      tenant.ratePerUnit
    );

    return [
      {
        id: `${tenant.id}-electricity`,
        month: tenant.electricityMonth || getCurrentMonth(),
        previousReading: Number(tenant.previousMeterReading || 0),
        currentReading: Number(tenant.currentMeterReading || 0),
        unitsUsed: electricity.unitsUsed,
        rate: Number(tenant.ratePerUnit || 0),
        totalBill: electricity.electricityBill
      }
    ];
  }

  return [];
}

function getLatestElectricityEntry(tenant) {
  const history = normalizeElectricityHistory(tenant);
  return history[history.length - 1] || null;
}

function getRoomElectricityHistory(room) {
  const roomNumber = String(room || "").trim();
  return allRoomElectricity
    .filter((entry) => String(entry.room || "").trim() === roomNumber)
    .sort((a, b) => String(a.month || "").localeCompare(String(b.month || "")));
}

function getLatestRoomElectricityEntry(room) {
  const history = getRoomElectricityHistory(room);
  return history[history.length - 1] || null;
}

function getRoomElectricityEntryForMonth(room, month = getCurrentMonth()) {
  return getRoomElectricityHistory(room).find((entry) => entry.month === month) || null;
}

function getPreviousRoomReading(room, month = getCurrentMonth()) {
  const history = getRoomElectricityHistory(room)
    .filter((entry) => String(entry.month || "") < month)
    .sort((a, b) => String(a.month || "").localeCompare(String(b.month || "")));
  const previousEntry = history[history.length - 1];
  return previousEntry ? Number(previousEntry.currentReading || 0) : 0;
}

function getPreviousRoomReadingState(room, month = getCurrentMonth()) {
  const history = getRoomElectricityHistory(room)
    .filter((entry) => String(entry.month || "") < month)
    .sort((a, b) => String(a.month || "").localeCompare(String(b.month || "")));
  const previousEntry = history[history.length - 1] || null;
  return {
    value: previousEntry ? Number(previousEntry.currentReading || 0) : 0,
    locked: Boolean(previousEntry),
    sourceMonth: previousEntry?.month || ""
  };
}

function getNextOpenRoomElectricityMonth(room) {
  const history = getRoomElectricityHistory(room)
    .sort((a, b) => String(a.month || "").localeCompare(String(b.month || "")));
  const latestEntry = history[history.length - 1];
  if (!latestEntry?.month) {
    return getCurrentMonth();
  }

  const nextMonth = getNextMonth(latestEntry.month);
  return String(nextMonth) > getCurrentMonth() ? nextMonth : getCurrentMonth();
}

function getRoomElectricityStatusForMonth(room, month = getCurrentMonth()) {
  return getRoomElectricityEntryForMonth(room, month) ? "Reading Saved" : "Reading Pending";
}

function getRoomElectricityStatusClass(room, month = getCurrentMonth()) {
  return getRoomElectricityEntryForMonth(room, month) ? "status-paid" : "status-pending";
}

function getActiveRoomTenants(room) {
  const roomNumber = String(room || "").trim();
  return allTenants
    .filter(tenantBelongsToActiveBuilding)
    .filter((tenant) => tenant.status !== "Vacated" && tenant.active !== false)
    .filter((tenant) => String(tenant.room || "").trim() === roomNumber)
    .sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
}

function getRoomOccupants(room) {
  const roomNumber = String(room || "").trim();
  return allTenants.filter((tenant) => String(tenant.room || "").trim() === roomNumber);
}

function getTenantElectricityShare(tenant) {
  if (!isRoomWiseElectricityMode()) {
    return getLatestElectricityBill(tenant);
  }

  const latestRoomEntry = getLatestRoomElectricityEntry(tenant.room);
  if (!latestRoomEntry) {
    return 0;
  }

  const occupants = getRoomOccupants(tenant.room);
  return Number((Number(latestRoomEntry.totalBill || 0) / Math.max(occupants.length, 1)).toFixed(2));
}

function getTotalElectricityBill(tenant) {
  return normalizeElectricityHistory(tenant).reduce((sum, entry) => sum + Number(entry.totalBill || 0), 0);
}

function getLatestElectricityBill(tenant) {
  if (isRoomWiseElectricityMode()) {
    return getTenantElectricityShare(tenant);
  }

  const latestEntry = getLatestElectricityEntry(tenant);
  return latestEntry ? Number(latestEntry.totalBill || 0) : getTotalElectricityBill(tenant);
}

function formatWhatsAppPhone(phone) {
  const digits = String(phone || "").replace(/\D/g, "").replace(/^0+/, "");

  if (digits.length === 10) {
    return `91${digits}`;
  }

  return digits;
}

function getWhatsAppReminderMessage(tenant, reminderType) {
  if (reminderType === "electricity") {
    return `Hello ${tenant.name},

Your electricity bill for this month is ${formatMoney(getLatestElectricityBill(tenant))}.

Please clear the payment at the earliest.

Thank you.`;
  }

  return `Hello ${tenant.name},

This is a reminder that your rent payment of ${formatMoney(getTenantMonthlyRent(tenant))} is pending/ due.

Please make the payment as soon as possible.

Thank you.`;
}

function openWhatsAppReminder(tenant, reminderType) {
  const phone = formatWhatsAppPhone(tenant.phone);

  if (!phone) {
    alert("Phone number is missing for this tenant.");
    return;
  }

  const message = encodeURIComponent(getWhatsAppReminderMessage(tenant, reminderType));
  window.open(`https://wa.me/${phone}?text=${message}`, "_blank", "noopener");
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

function getBillingCycleFromDueDate(dueDate) {
  if (!dueDate) {
    return 1;
  }

  const parsedDate = new Date(dueDate);
  if (Number.isNaN(parsedDate.getTime())) {
    return 1;
  }

  return parsedDate.getUTCDate();
}

function updateBedCapacityFromRoomType() {
  const roomType = document.getElementById("roomType");
  const bedCapacity = document.getElementById("bedCapacity");

  if (!roomType || !bedCapacity || roomType.value === "Custom") {
    return;
  }

  bedCapacity.value = getRoomTypeDefaultCapacity(roomType.value);
}

function getRoomStatusClass(status) {
  if (status === "Fully Occupied") {
    return "status-paid";
  }

  if (status === "Partially Occupied") {
    return "status-partial";
  }

  return "status-pending";
}

function getSelectedRoom() {
  const fields = getTenantFormControls();
  return allRooms.find((room) => String(room.roomNumber || "") === String(fields.room.value || "")) || null;
}

function getRoomBedLabels(room) {
  const capacity = Math.max(Number(room?.totalBedCapacity || room?.bedCapacity || 1) || 1, 1);
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return Array.from({ length: capacity }, (_, index) => index < alphabet.length ? alphabet[index] : `B${index + 1}`);
}

function getTenantBed(tenant) {
  return String(tenant?.bed || tenant?.bedNumber || "").trim();
}

function getRoomOccupants(roomNumber) {
  return allTenants.filter(
    (tenant) =>
      tenantBelongsToActiveBuilding(tenant) &&
      !isTenantArchived(tenant) &&
      String(tenant.room || "").trim() === String(roomNumber || "").trim()
  );
}

function renderTenantBedOptions(selectedBed = "") {
  const fields = getTenantFormControls();
  if (!fields.bed) {
    return;
  }

  const room = getSelectedRoom();
  fields.bed.innerHTML = '<option value="">Select bed</option>';

  if (!room) {
    fields.bed.value = "";
    return;
  }

  const currentTenantId = editingTenantId ? String(editingTenantId) : "";
  const occupants = getRoomOccupants(room.roomNumber);
  const currentBed = selectedBed || fields.bed.value;

  getRoomBedLabels(room).forEach((bedNumber) => {
    const occupant = occupants.find((tenant) => getTenantBed(tenant) === bedNumber);
    const occupiedByOtherTenant = occupant && String(occupant.id) !== currentTenantId;
    const option = document.createElement("option");
    option.value = bedNumber;
    option.textContent = occupiedByOtherTenant
      ? `Bed ${bedNumber} - Occupied by ${occupant.name || "tenant"}`
      : `Bed ${bedNumber} - Vacant`;
    option.disabled = Boolean(occupiedByOtherTenant);
    fields.bed.appendChild(option);
  });

  fields.bed.value = getRoomBedLabels(room).includes(currentBed) ? currentBed : "";
}

function applySelectedRoomToTenantForm() {
  const room = getSelectedRoom();
  if (!room) {
    renderTenantBedOptions();
    return;
  }

  const fields = getTenantFormControls();
  fields.roomType.value = room.roomType || "Single Sharing";
  fields.bedCapacity.value = room.totalBedCapacity || 1;
  if (!fields.monthlyRent.value.trim()) {
    fields.monthlyRent.value = room.monthlyRent || "";
  }
  renderTenantBedOptions(fields.bed.value);
}

function getTenantFormControls() {
  return {
    name: document.getElementById("name"),
    phone: document.getElementById("phone"),
    room: document.getElementById("room"),
    bed: document.getElementById("tenantBed"),
    roomType: document.getElementById("roomType"),
    bedCapacity: document.getElementById("bedCapacity"),
    monthlyRent: document.getElementById("monthlyRent"),
    dueDate: document.getElementById("dueDate"),
    billingCycleDate: document.getElementById("billingCycleDate")
  };
}

function buildTenantPayloadFromVisibleForm() {
  const fields = getTenantFormControls();
  const rent = fields.monthlyRent.value.trim();
  privateDiagnostics.log("Rent entered:", rent);

  return {
    name: fields.name.value.trim(),
    phone: fields.phone.value.trim(),
    room: fields.room.value.trim(),
    bed: fields.bed.value.trim(),
    roomType: fields.roomType.value.trim(),
    bedCapacity: fields.bedCapacity.value.trim(),
    monthlyRent: rent,
    dueDate: fields.dueDate.value.trim(),
    billingCycleDate: fields.billingCycleDate.value.trim()
  };
}

function validateTenantVisibleForm() {
  const fields = getTenantFormControls();

  if (!fields.name.value.trim()) {
    privateDiagnostics.log("Validation failed: name");
    showMessage("Please fill Name.", "error");
    fields.name.focus();
    return false;
  }

  if (!fields.phone.value.trim()) {
    privateDiagnostics.log("Validation failed: phone");
    showMessage("Please fill Phone Number.", "error");
    fields.phone.focus();
    return false;
  }

  if (!fields.room.value.trim()) {
    privateDiagnostics.log("Validation failed: room");
    showMessage("Please fill Room Number.", "error");
    fields.room.focus();
    return false;
  }

  if (!fields.bed.value.trim()) {
    privateDiagnostics.log("Validation failed: bed");
    showMessage("Please select a bed.", "error");
    fields.bed.focus();
    return false;
  }

  if (!fields.roomType.value.trim()) {
    privateDiagnostics.log("Validation failed: roomType");
    showMessage("Please fill Room Type.", "error");
    fields.roomType.focus();
    return false;
  }

  if (!fields.bedCapacity.value.trim()) {
    privateDiagnostics.log("Validation failed: bedCapacity");
    showMessage("Please fill Bed Capacity.", "error");
    fields.bedCapacity.focus();
    return false;
  }

  if (!fields.monthlyRent.value.trim()) {
    privateDiagnostics.log("Validation failed: monthlyRent");
    showMessage("Please fill Monthly Rent.", "error");
    fields.monthlyRent.focus();
    return false;
  }

  if (!fields.dueDate.value.trim()) {
    privateDiagnostics.log("Validation failed: dueDate");
    showMessage("Please fill Due Date.", "error");
    fields.dueDate.focus();
    return false;
  }

  if (!fields.billingCycleDate.value.trim()) {
    privateDiagnostics.log("Validation failed: billingCycleDate");
    showMessage("Please fill Billing Cycle Date.", "error");
    fields.billingCycleDate.focus();
    return false;
  }

  return true;
}

function getTenantMonthlyRent(tenant) {
  return Number(tenant.monthlyRent || 0);
}

function fillTenantForm(tenant) {
  document.getElementById("name").value = tenant.name || "";
  document.getElementById("phone").value = tenant.phone || "";
  document.getElementById("room").value = tenant.room || "";
  document.getElementById("roomType").value = tenant.roomType || "Single Sharing";
  document.getElementById("bedCapacity").value = tenant.bedCapacity || 1;
  document.getElementById("monthlyRent").value = getTenantMonthlyRent(tenant) || "";
  document.getElementById("dueDate").value = tenant.dueDate || "";
  billingCycleDate.value = tenant.billingCycleDate || getBillingCycleFromDueDate(tenant.dueDate);
  applySelectedRoomToTenantForm();
  renderTenantBedOptions(getTenantBed(tenant));
}

function startEditTenant(tenant) {
  privateDiagnostics.log("Edit clicked", tenant?.id);
  editingTenantId = tenant.id;
  reactivatingTenantId = null;
  fillTenantForm(tenant);
  formTitle.textContent = "Edit Tenant";
  submitButton.textContent = "Update Tenant";
  cancelEditButton.classList.remove("hidden");
  showMessage("Editing tenant details.", "success");
  tenantForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

function startReactivateTenant(tenant) {
  privateDiagnostics.log("Reactivate clicked", tenant?.id);
  editingTenantId = tenant.id;
  reactivatingTenantId = tenant.id;
  fillTenantForm(tenant);
  formTitle.textContent = "Reactivate Tenant";
  submitButton.textContent = "Reactivate Tenant";
  cancelEditButton.classList.remove("hidden");
  showMessage("Select the new room/bed details, then save to reactivate this tenant.", "success");
  tenantForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetTenantForm() {
  editingTenantId = null;
  reactivatingTenantId = null;
  tenantForm.reset();
  document.getElementById("roomType").value = "Single Sharing";
  document.getElementById("bedCapacity").value = 1;
  renderTenantBedOptions();
  billingCycleDate.value = 1;
  formTitle.textContent = "Add Tenant";
  submitButton.textContent = "Add Tenant";
  cancelEditButton.classList.add("hidden");
}

function renderInfoGrid(container, items) {
  container.innerHTML = "";

  items.forEach(([label, value]) => {
    const item = document.createElement("div");
    item.className = "modal-info-item";

    const labelElement = document.createElement("span");
    labelElement.textContent = label;

    const valueElement = document.createElement("strong");
    valueElement.textContent = showValue(value);

    item.appendChild(labelElement);
    item.appendChild(valueElement);
    container.appendChild(item);
  });
}

function clearVacatedProfileMode() {
  tenantModal?.classList.remove("archive-profile-mode");
  if (tenantModalTabs) {
    tenantModalTabs.hidden = false;
  }
  [personalPanel, rentPanel, electricityPanel, documentsPanel, notesPanel].forEach((panel) => panel?.classList.remove("hidden"));
  tenantModalBody?.querySelector(".vacated-profile-summary")?.remove();
}

function createArchiveInfoCard(label, value) {
  const card = document.createElement("div");
  card.className = "archive-info-card";
  const labelElement = document.createElement("span");
  labelElement.textContent = label;
  const valueElement = document.createElement("strong");
  valueElement.textContent = value === undefined || value === null || value === "" || value === "-" ? "Not recorded" : String(value);
  card.appendChild(labelElement);
  card.appendChild(valueElement);
  return card;
}

function createArchiveSection(title, className = "") {
  const section = document.createElement("section");
  section.className = `archive-section ${className}`.trim();
  const heading = document.createElement("h3");
  heading.textContent = title;
  section.appendChild(heading);
  return section;
}

function archiveDetails(title, section) {
  const details = document.createElement("details");
  details.className = "archive-section";
  const summary = document.createElement("summary");
  summary.textContent = title;
  details.append(summary, section);
  return details;
}

async function loadArchiveSettlement(tenant, container, overview) {
  const url = withBuilding(`/api/tenants/${encodeURIComponent(tenant.id)}/archive`);
  try {
    const { summary, documents } = await fetchJson(url);
    if (!container.isConnected) return;
    const currency = value => value == null ? "Not recorded" : formatMoney(value);
    overview.replaceChildren(...[
      ["Outstanding Dues", currency(summary.outstanding)], ["Pending Refund", currency(summary.pendingRefund)],
      ["Settlement", summary.status], ["Settlement Date", summary.completionDate || "Not recorded"]
    ].map(([label, value]) => createArchiveInfoCard(label, value)));

    const financial = document.createElement("div");
    financial.className = "archive-detail-grid";
    for (const [label, value] of [
      ["Rent Charged", summary.rentCharged], ["Electricity Charged", summary.electricityCharged],
      ["Other Charges", summary.otherCharges], ["Actual Payments Received", summary.actualPayments],
      ["Deposit Received", summary.received], ["Deposit Deductions", summary.deductions],
      ["Deposit Refunded", summary.refunded], ["Deposit Applied to Dues", summary.offsets]
    ]) financial.appendChild(createArchiveInfoCard(label, currency(value)));
    financial.appendChild(createActionButton("View Invoices", "small-button", () => {
      closeTenantModal();
      openInvoiceModal(tenant);
    }));
    container.replaceChildren(archiveDetails("Financial History", financial));

    const fileList = document.createElement("div");
    if (!documents.length) fileList.textContent = "Not recorded";
    for (const documentInfo of documents) {
      const anchor = document.createElement("a");
      anchor.href = withBuilding(`/api/tenants/${encodeURIComponent(tenant.id)}/archive/documents/${documentInfo.id}`);
      anchor.textContent = documentInfo.label;
      const line = document.createElement("p");
      line.appendChild(anchor);
      fileList.appendChild(line);
    }
    container.appendChild(archiveDetails("Documents", fileList));

    const form = document.createElement("form");
    form.className = "archive-settlement-form";
    form.innerHTML = `<label>Action <select name="type"><option value="receipt">Verify Deposit Actually Received</option>
      <option value="refund">Record Deposit Refund</option><option value="deduction">Record Deposit Deduction</option>
      <option value="offset">Apply Deposit to Invoice</option><option value="complete">Complete Settlement</option></select></label>
      <label data-amount>Amount <input name="amount" inputmode="decimal"></label>
      <label>Date <input name="date" type="date" required></label>
      <label data-mode>Payment Mode <input name="mode"></label>
      <label data-offset>Invoice <select name="invoiceId"></select></label>
      <label data-offset><input type="checkbox" name="approved"> Approve deposit offset</label>
      <label>Reason <input name="reason" maxlength="1000" required></label>
      <button type="submit" class="small-button">Save Settlement Action</button>
      <p role="status"></p>`;
    form.elements.date.value = getTodayInputDate();
    for (const invoice of getTenantInvoices(tenant.id).filter(invoice => getInvoiceRemaining(invoice) > 0)) {
      form.elements.invoiceId.add(new Option(`${getInvoiceMonthLabel(invoice)}: ${formatMoney(getInvoiceRemaining(invoice))}`, invoice.id));
    }
    const updateFields = () => {
      const type = form.elements.type.value;
      for (const [selector, show] of [["[data-amount]", type !== "complete"], ["[data-offset]", type === "offset"], ["[data-mode]", ["receipt", "refund"].includes(type)]]) {
        form.querySelectorAll(selector).forEach(label => label.classList.toggle("hidden", !show));
      }
    };
    form.elements.type.addEventListener("change", updateFields);
    updateFields();
    const send = async (input, source = form) => {
      if (form.dataset.saving) return;
      form.dataset.saving = "true";
      try {
        await fetchSettlement(withBuilding(`/api/tenants/${encodeURIComponent(tenant.id)}/archive/settlement`), {
          method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input)
        });
        await loadInvoices();
        await loadArchiveSettlement(tenant, container, overview);
      } catch (error) { source.querySelector("[role=status]").textContent = error.message; }
      finally { delete form.dataset.saving; }
    };
    form.addEventListener("submit", event => {
      event.preventDefault();
      send({ ...Object.fromEntries(new FormData(form)), approved: form.elements.approved.checked });
    });
    const history = document.createElement("div");
    if (summary.historyPending) {
      const warning = document.createElement("p");
      warning.textContent = "Historical settlement verification required. Refunds, deductions, offsets and completion are blocked until the older records are reviewed.";
      history.appendChild(warning);
      const verify = document.createElement("form");
      verify.className = "archive-settlement-form";
      verify.innerHTML = `<label>Historical Refund <select name="outcome"><option value="unknown">Unknown / Further Review</option>
        <option value="unpaid">Planned but Not Paid</option><option value="partial">Partially Paid</option><option value="full">Fully Paid</option></select></label>
        <label>Actual Refund Amount <input name="amount" inputmode="decimal"></label>
        <label>Historical Payment Date <input name="historicalDate" type="date"></label>
        <label>Payment Mode <input name="mode"></label>
        <label>Historical Deductions <input name="historicalDeduction" inputmode="decimal"></label>
        <label>Historical Invoice Offsets <input name="historicalOffset" inputmode="decimal"></label>
        <label><input name="offsetAlreadyRecorded" type="checkbox"> Historical offsets are already reflected in invoices</label>
        <label><input name="reviewed" type="checkbox"> I reviewed earlier refunds, deductions and offsets</label>
        <label>Notes <input name="reason" maxlength="1000" required></label>
        <label>Evidence Reference <input name="evidence" maxlength="1000"></label>
        <button type="submit" class="small-button">Save Historical Verification</button>
        <p role="status"></p>`;
      verify.addEventListener("submit", async event => {
        event.preventDefault();
        await send({ ...Object.fromEntries(new FormData(verify)), type: "verify-history",
          reviewed: verify.elements.reviewed.checked, offsetAlreadyRecorded: verify.elements.offsetAlreadyRecorded.checked }, verify);
      });
      history.appendChild(archiveDetails("Verify Historical Settlement", verify));
      for (const option of form.elements.type.options) if (option.value !== "receipt") option.disabled = true;
    }
    history.appendChild(form);
    for (const event of summary.events) {
      const row = document.createElement("p");
      row.textContent = `${event.date} · ${event.type} · ${currency(event.amountPaise / 100)} · ${event.mode || "Not recorded"} · ${event.reason}${event.reversed ? " · Reversed" : ""} `;
      if (!event.reversed && !event.reverseId && event.type !== "verify-history") row.appendChild(createActionButton("Reverse", "small-button", () => {
        const reason = prompt("Reason for reversal");
        if (reason?.trim()) send({ type: "reverse", reverseId: event.id, reason });
      }));
      history.appendChild(row);
    }
    container.appendChild(archiveDetails("Settlement Actions and History", history));
  } catch (error) {
    if (container.isConnected) container.textContent = error.message || "Could not load settlement.";
  }
}

function renderPath(container, items, fallback) {
  container.className = "archive-path";
  const pathItems = items.length > 0 ? items : [fallback];
  pathItems.filter(Boolean).forEach((item, index) => {
    const step = document.createElement("span");
    step.textContent = item;
    container.appendChild(step);
    if (index < pathItems.length - 1) {
      const arrow = document.createElement("small");
      arrow.textContent = "↓";
      container.appendChild(arrow);
    }
  });
}

function renderVacatedTenantProfile(tenant) {
  tenantModal?.classList.add("archive-profile-mode");
  if (tenantModalTabs) {
    tenantModalTabs.hidden = true;
  }
  [personalPanel, rentPanel, electricityPanel, documentsPanel, notesPanel].forEach((panel) => panel?.classList.add("hidden"));
  tenantModalBody?.querySelector(".vacated-profile-summary")?.remove();

  const exit = getTenantExitDetails(tenant);
  const moveInDate = tenant.moveInDate || tenant.joiningDate || "";
  const vacatedDate = exit.vacateDate;
  const stayDays = moveInDate && vacatedDate ? `${getDateDiffDays(moveInDate, vacatedDate)} days` : "Not recorded";
  const roomPath = getTenantRoomPath(tenant);
  const bedPath = getTenantBedPath(tenant);
  const notes = getNotesHistory(tenant);

  const profile = document.createElement("article");
  profile.className = "vacated-profile-summary";

  const hero = document.createElement("section");
  hero.className = "archive-profile-hero";
  const avatar = document.createElement("div");
  avatar.className = "archive-tenant-avatar";
  if (tenant.profilePhoto || tenant.profileImage || tenant.photo) {
    const image = document.createElement("img");
    image.src = tenant.profilePhoto || tenant.profileImage || tenant.photo;
    image.alt = `${tenant.name || "Tenant"} profile photo`;
    avatar.appendChild(image);
  } else {
    avatar.textContent = getTenantInitials(tenant);
  }
  const heroText = document.createElement("div");
  heroText.className = "archive-hero-text";
  const titleRow = document.createElement("div");
  titleRow.className = "archive-title-row";
  const title = document.createElement("h3");
  title.textContent = tenant.name || "Vacated Tenant";
  const badge = document.createElement("span");
  badge.className = "status-badge status-vacated";
  badge.textContent = "Vacated";
  titleRow.appendChild(title);
  titleRow.appendChild(badge);
  const subtitle = document.createElement("p");
  subtitle.textContent = `${getTenantBuildingName(tenant)} · Room ${getTenantLastRoom(tenant) || "-"} · Bed ${getTenantLastBed(tenant) || "-"}`;
  heroText.appendChild(titleRow);
  heroText.appendChild(subtitle);
  hero.appendChild(avatar);
  hero.appendChild(heroText);
  profile.appendChild(hero);

  const lifetime = document.createElement("section");
  lifetime.className = "archive-lifetime-grid";
  lifetime.appendChild(createArchiveInfoCard("Outstanding Dues", "Loading"));
  profile.appendChild(lifetime);

  const overview = createArchiveSection("Tenant Overview");
  const overviewGrid = document.createElement("div");
  overviewGrid.className = "archive-detail-grid";
  [
    ["Mobile Number", tenant.phone],
    ["Email", tenant.email],
    ["Emergency Contact", tenant.emergencyContact],
    ["ID Proof Type", tenant.idProofType],
    ["ID Proof Number", tenant.idProofNumber],
    ["Police Verification", tenant.policeVerification],
    ["Reason for Leaving", exit.reasonForLeaving],
    ["Building", getTenantBuildingName(tenant)],
    ["Last Room", getTenantLastRoom(tenant)],
    ["Last Bed", getTenantLastBed(tenant) || "-"],
    ["Move In Date", formatDate(moveInDate)],
    ["Vacated Date", formatDate(vacatedDate)],
    ["Total Stay", stayDays]
  ].forEach(([label, value]) => overviewGrid.appendChild(createArchiveInfoCard(label, value)));
  overview.appendChild(overviewGrid);
  profile.appendChild(archiveDetails("Tenant Information", overview));

  const stay = createArchiveSection("Stay Summary");
  const stayGrid = document.createElement("div");
  stayGrid.className = "archive-detail-grid";
  stayGrid.appendChild(createArchiveInfoCard("Building", getTenantBuildingName(tenant)));
  stayGrid.appendChild(createArchiveInfoCard("Total Stay", stayDays));
  stayGrid.appendChild(createArchiveInfoCard("Room Changes", Math.max(roomPath.length - 1, 0)));
  stayGrid.appendChild(createArchiveInfoCard("Bed Changes", Math.max(bedPath.length - 1, 0)));
  stay.appendChild(stayGrid);
  const roomPathBox = document.createElement("div");
  roomPathBox.className = "archive-path-box";
  const roomPathTitle = document.createElement("span");
  roomPathTitle.textContent = "Room History";
  const roomPathElement = document.createElement("div");
  renderPath(roomPathElement, roomPath.map((room) => `Room ${room}`), tenant.room ? `Room ${tenant.room}` : "-");
  roomPathBox.appendChild(roomPathTitle);
  roomPathBox.appendChild(roomPathElement);
  stay.appendChild(roomPathBox);
  const bedPathBox = document.createElement("div");
  bedPathBox.className = "archive-path-box";
  const bedPathTitle = document.createElement("span");
  bedPathTitle.textContent = "Bed History";
  const bedPathElement = document.createElement("div");
  renderPath(bedPathElement, bedPath.map((bed) => `Bed ${bed}`), getTenantBed(tenant) ? `Bed ${getTenantBed(tenant)}` : "-");
  bedPathBox.appendChild(bedPathTitle);
  bedPathBox.appendChild(bedPathElement);
  stay.appendChild(bedPathBox);
  profile.appendChild(archiveDetails("Stay History", stay));
  const settlementContent = document.createElement("div");
  profile.appendChild(settlementContent);
  overviewGrid.appendChild(createArchiveInfoCard("Exit Remarks", exit.exitRemarks));

  const notesSection = createArchiveSection("Owner Notes");
  if (exit.finalExitNote) {
    const finalNote = document.createElement("div");
    finalNote.className = "archive-final-note";
    finalNote.innerHTML = `<span>Final Exit Note</span><strong>${escapeHtml(exit.finalExitNote)}</strong>`;
    notesSection.appendChild(finalNote);
  }
  const noteList = document.createElement("div");
  noteList.className = "archive-notes-list";
  if (notes.length === 0 && !tenant.notes) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No notes saved for this tenant.";
    noteList.appendChild(empty);
  } else {
    if (tenant.notes) {
      const note = document.createElement("article");
      note.className = "archive-note";
      note.textContent = tenant.notes;
      noteList.appendChild(note);
    }
    notes.slice().reverse().forEach((item) => {
      const note = document.createElement("article");
      note.className = "archive-note";
      const timestamp = document.createElement("span");
      timestamp.textContent = [formatDate(item.date), item.time].filter(Boolean).join(" · ");
      const text = document.createElement("p");
      text.textContent = item.text || "";
      note.appendChild(timestamp);
      note.appendChild(text);
      noteList.appendChild(note);
    });
  }
  notesSection.appendChild(noteList);
  profile.appendChild(archiveDetails("Owner Notes", notesSection));

  tenantModalBody?.prepend(profile);
  loadArchiveSettlement(tenant, settlementContent, lifetime);
}

function getActiveModalTenant() {
  return allTenants.find((tenant) => tenant.id === activeModalTenantId) || null;
}

function openTenantModal(tenant) {
  activeModalTenantId = tenant.id;
  applyElectricityBillingState();
  renderTenantProfile(tenant);
  if (!isTenantArchived(tenant)) {
    switchModalTab("personal");
  }
  resetReadingForm();
  tenantModal.classList.add("open");
  tenantModal.setAttribute("aria-hidden", "false");
}

function openElectricityModule(tenant) {
  if (!isElectricityBillingEnabled()) {
    showMessage("Electricity billing is disabled in settings.", "error");
    return;
  }

  openTenantModal(tenant);
  switchModalTab("electricity");
}

function renderTenantProfile(tenant) {
  clearVacatedProfileMode();
  if (isTenantArchived(tenant)) {
    modalTitle.textContent = `${tenant.name || "Tenant"} Archive`;
    renderVacatedTenantProfile(tenant);
    return;
  }

  const latestReading = isRoomWiseElectricityMode()
    ? getLatestRoomElectricityEntry(tenant.room)
    : getLatestElectricityEntry(tenant);
  const previousReading = latestReading?.previousReading ?? tenant.initialMeterReading ?? "-";
  const currentReading = latestReading?.currentReading ?? tenant.initialMeterReading ?? "-";
  const unitsUsed = latestReading?.unitsUsed ?? 0;
  const rate = latestReading ? formatMoney(latestReading.rate || 0) : "-";
  const totalBill = latestReading ? formatMoney(latestReading.totalBill || 0) : formatMoney(0);
  const tenantShare = getTenantElectricityShare(tenant);

  modalTitle.textContent = tenant.name || "Tenant Profile";

  renderInfoGrid(personalInfoGrid, [
    ["Tenant Name", tenant.name],
    ["Tenant Status", getTenantLifecycleStatus(tenant)],
    ["Phone Number", tenant.phone],
    ["Emergency Contact", tenant.emergencyContact],
    ["Room Number", tenant.room],
    ["Bed Number", getTenantBed(tenant) || "-"],
    ["Room Type", tenant.roomType || "Single Sharing"],
    ["Bed Capacity", tenant.bedCapacity || 1],
    ["Move-In Date", formatDate(tenant.moveInDate || tenant.joiningDate)],
    ["Vacate Date", isTenantArchived(tenant) ? formatDate(tenant.vacateDate) : "-"],
    ["ID Proof Type", tenant.idProofType || "ID Proof"],
    ["ID Proof Number", tenant.idProofNumber]
  ]);

  renderInfoGrid(rentInfoGrid, [
    ["Rent Amount", formatMoney(getTenantMonthlyRent(tenant))],
    ["Security Deposit", tenant.securityDeposit ? formatMoney(tenant.securityDeposit) : "-"],
    ["Invoice Status", getTenantBillingStatus(tenant)],
    ["Due Date", formatDate(tenant.dueDate)],
    ["Billing Cycle Date", tenant.billingCycleDate || getBillingCycleFromDueDate(tenant.dueDate)]
  ]);

  if (isElectricityBillingEnabled()) {
    const summaryItems = [
      ["Tracking Mode", isRoomWiseElectricityMode() ? "Room Wise" : "Tenant Wise"],
      ["Room Number", tenant.room],
      ["Current Reading", currentReading],
      ["Previous Reading", previousReading],
      ["Units Used", unitsUsed],
      ["Rate Per Unit", rate],
      ["Total Bill", totalBill]
    ];

    if (isRoomWiseElectricityMode()) {
      summaryItems.push(["Tenant Share", formatMoney(tenantShare)]);
    }

    renderInfoGrid(electricitySummaryGrid, summaryItems);
  } else {
    electricitySummaryGrid.innerHTML = '<p class="empty">Electricity billing is disabled in settings.</p>';
  }

  renderInfoGrid(documentsInfoGrid, [
    ["Police Verification Status", tenant.policeVerification]
    , ["ID Proof Type", tenant.idProofType || "ID Proof"]
    , ["ID Proof Number", tenant.idProofNumber]
  ]);

  tenantNotes.value = tenant.notes || "";
  tenantNotesMessage.textContent = "";
  tenantNotesMessage.className = "message";
  renderRoomElectricityOverview();
  renderElectricityHistory(tenant);
  renderTenantInvoiceHistory(tenant);
}

function renderTenantInvoiceHistory(tenant) {
  if (!tenantInvoiceHistory) {
    return;
  }

  tenantInvoiceHistory.innerHTML = "";
  const invoices = allInvoices
    .filter((invoice) => invoice.tenantId === tenant.id)
    .slice()
    .sort((a, b) => String(b.billingMonth || "").localeCompare(String(a.billingMonth || "")));

  if (invoices.length === 0) {
    const empty = document.createElement("p");
    empty.className = "muted-copy";
    empty.textContent = "No invoices generated for this tenant yet.";
    tenantInvoiceHistory.appendChild(empty);
    return;
  }

  invoices.forEach((invoice) => {
    const item = document.createElement("div");
    item.className = "invoice-history-item";

    const header = document.createElement("div");
    header.className = "invoice-history-header";

    const title = document.createElement("strong");
    title.textContent = `${getInvoiceMonthLabel(invoice)} Invoice`;

    header.appendChild(title);
    header.appendChild(createInvoiceStatusBadge(invoice));

    const grid = document.createElement("div");
    grid.className = "invoice-history-grid";

    [
      ["Rent", formatMoney(invoice.rentAmount || 0)],
      ["Electricity", formatMoney(invoice.electricityBill || 0)],
      ["Other Charges", formatMoney(invoice.previousDue || 0)],
      ["Total", formatMoney(getInvoiceTotal(invoice))],
      ["Paid", formatMoney(invoice.paidAmount || 0)],
      ["Remaining", formatMoney(getInvoiceRemaining(invoice))],
      ["Payment Date", invoice.paymentDate ? formatDate(invoice.paymentDate) : "-"]
    ].forEach(([label, value]) => {
      const detail = document.createElement("div");
      const labelElement = document.createElement("span");
      const valueElement = document.createElement("strong");
      labelElement.textContent = label;
      valueElement.textContent = value;
      detail.appendChild(labelElement);
      detail.appendChild(valueElement);
      grid.appendChild(detail);
    });

    item.appendChild(header);
    item.appendChild(grid);
    tenantInvoiceHistory.appendChild(item);
  });
}

function closeTenantModal() {
  tenantModal.classList.remove("open");
  tenantModal.setAttribute("aria-hidden", "true");
  clearVacatedProfileMode();
  activeModalTenantId = null;
}

function switchModalTab(tabName) {
  if (tenantModal?.classList.contains("archive-profile-mode")) {
    return;
  }

  const tabs = {
    personal: [personalTabButton, personalPanel],
    rent: [rentTabButton, rentPanel],
    electricity: [electricityTabButton, electricityPanel],
    documents: [documentsTabButton, documentsPanel],
    notes: [notesTabButton, notesPanel]
  };

  Object.entries(tabs).forEach(([name, [button, panel]]) => {
    if (!button || !panel) {
      return;
    }
    const isActive = name === tabName;
    button.classList.toggle("active", isActive);
    panel.classList.toggle("active", isActive);
  });
}

function renderElectricityHistory(tenant) {
  const history = isRoomWiseElectricityMode()
    ? getRoomElectricityHistory(tenant.room)
    : normalizeElectricityHistory(tenant);

  if (history.length === 0) {
    electricityHistory.innerHTML = isRoomWiseElectricityMode()
      ? '<p class="empty-history">No room electricity readings added yet.</p>'
      : '<p class="empty-history">No electricity readings added yet.</p>';
    return;
  }

  electricityHistory.innerHTML = "";

  history
    .slice()
    .reverse()
    .forEach((entry) => {
      const item = document.createElement("div");
      item.className = "history-item";

      const values = [
        ...(isRoomWiseElectricityMode() ? [["Room", entry.room]] : []),
        ["Month", entry.month],
        ["Previous", entry.previousReading],
        ["Current", entry.currentReading],
        ["Units", entry.unitsUsed],
        ["Rate", formatMoney(entry.rate || 0)],
        ["Total Bill", formatMoney(entry.totalBill || 0)]
      ];

      values.forEach(([label, value]) => {
        const detail = document.createElement("div");
        const labelElement = document.createElement("span");
        const valueElement = document.createElement("strong");

        labelElement.textContent = label;
        valueElement.textContent = showValue(value);
        detail.appendChild(labelElement);
        detail.appendChild(valueElement);
        item.appendChild(detail);
      });

      electricityHistory.appendChild(item);
    });
}

function getRoomElectricityStatus(room) {
  const latest = getLatestRoomElectricityEntry(room);
  if (!latest) {
    return "Pending";
  }

  if (latest.month === getCurrentMonth()) {
    return "Updated";
  }

  return "Overdue";
}

function renderRoomElectricityOverview() {
  if (!roomElectricityOverview) {
    return;
  }

  if (!isElectricityBillingEnabled() || !isRoomWiseElectricityMode() || isSharedMeterGroupBilling()) {
    roomElectricityOverview.innerHTML = "";
    return;
  }

  const rooms = Array.from(
    new Set(allTenants.map((tenant) => String(tenant.room || "").trim()).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  if (rooms.length === 0) {
    roomElectricityOverview.innerHTML = '<p class="empty-history">No rooms available for electricity overview.</p>';
    return;
  }

  const rows = rooms
    .map((room) => {
      const latest = getLatestRoomElectricityEntry(room);
      const status = getRoomElectricityStatus(room);
      return `<tr><td>${room}</td><td>${latest ? latest.unitsUsed : 0}</td><td>${formatMoney(latest ? latest.totalBill : 0)}</td><td><span class="status-badge status-${status.toLowerCase()}">${status}</span></td></tr>`;
    })
    .join("");

  roomElectricityOverview.innerHTML = `
    <div class="room-electricity-title">Room Electricity Overview</div>
    <table class="room-electricity-table">
      <thead>
        <tr><th>Room</th><th>Units</th><th>Amount</th><th>Status</th></tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function renderSharedLinkedRoomOptions() {
  if (!sharedLinkedRooms) {
    return;
  }

  const selectedRooms = new Set(
    Array.from(sharedLinkedRooms.selectedOptions || []).map((option) => String(option.value))
  );
  const rooms = allRooms
    .filter(roomBelongsToActiveBuilding)
    .map((room) => String(room.roomNumber || "").trim())
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  sharedLinkedRooms.innerHTML = "";
  rooms.forEach((roomNumber) => {
    const option = document.createElement("option");
    option.value = roomNumber;
    option.textContent = `Room ${roomNumber}`;
    option.selected = selectedRooms.has(roomNumber);
    sharedLinkedRooms.appendChild(option);
  });
}

function updateSharedMeterPreview() {
  if (!sharedUnitsPreview || !sharedBillPreview) {
    return;
  }

  const electricity = calculateElectricity(
    sharedPreviousReading?.value,
    sharedCurrentReading?.value,
    sharedRatePerUnit?.value
  );
  sharedUnitsPreview.textContent = electricity.unitsUsed;
  sharedBillPreview.textContent = formatMoney(electricity.electricityBill);
}

function resetSharedMeterForm() {
  sharedMeterForm?.reset();
  if (sharedMeterMonth) {
    sharedMeterMonth.value = getCurrentMonth();
  }
  if (sharedSplitType) {
    sharedSplitType.value = "equal-room";
  }
  if (sharedMeterMessage) {
    sharedMeterMessage.textContent = "";
    sharedMeterMessage.className = "message";
  }
  renderSharedLinkedRoomOptions();
  updateSharedMeterPreview();
  sharedMeterForm?.classList.add("hidden");
}

function renderSharedMeterGroupsList() {
  if (!sharedMeterGroupsList) {
    return;
  }

  if (!isElectricityBillingEnabled() || !isRoomWiseElectricityMode() || !isSharedMeterGroupBilling()) {
    sharedMeterGroupsList.innerHTML = "";
    return;
  }

  const groups = allSharedMeterGroups
    .filter((group) => (group.buildingId || "default-building") === activeBuildingId)
    .slice()
    .sort((a, b) => String(b.month || "").localeCompare(String(a.month || "")));

  if (groups.length === 0) {
    sharedMeterGroupsList.innerHTML = '<p class="empty-history">No shared meter groups saved yet.</p>';
    return;
  }

  sharedMeterGroupsList.innerHTML = groups
    .map((group) => {
      const linkedRooms = Array.isArray(group.linkedRooms) && group.linkedRooms.length
        ? group.linkedRooms.map((room) => `Room ${escapeHtml(room)}`).join(", ")
        : "No rooms linked";
      const roomCount = Array.isArray(group.linkedRooms) && group.linkedRooms.length ? group.linkedRooms.length : 1;
      const roomShare = Number(group.roomShare || Number(group.totalBill || 0) / roomCount || 0);

      return `
        <article class="shared-meter-card">
          <div class="shared-meter-card-header">
            <div>
              <strong>${escapeHtml(group.groupName || "Shared Meter Group")}</strong>
              <span>Meter ${escapeHtml(group.meterNumber || "-")} · ${escapeHtml(group.month || getCurrentMonth())}</span>
            </div>
            <span class="status-badge status-updated">Equal Room Split</span>
          </div>
          <div class="shared-meter-card-grid">
            <div><span>Linked Rooms</span><strong>${linkedRooms}</strong></div>
            <div><span>Units</span><strong>${showValue(group.unitsUsed)}</strong></div>
            <div><span>Total Bill</span><strong>${formatMoney(group.totalBill || 0)}</strong></div>
            <div><span>Room Share</span><strong>${formatMoney(roomShare)}</strong></div>
          </div>
        </article>
      `;
    })
    .join("");
}

async function loadSharedMeterGroups() {
  if (!isElectricityBillingEnabled() || !isRoomWiseElectricityMode() || !isSharedMeterGroupBilling()) {
    allSharedMeterGroups = [];
    renderSharedMeterGroupsList();
    return;
  }

  const result = await fetchJson(withBuilding(`/api/electricity/shared-groups?ts=${Date.now()}`));
  allSharedMeterGroups = Array.isArray(result.sharedMeterGroups) ? result.sharedMeterGroups : [];
  renderSharedMeterGroupsList();
}

async function saveSharedMeterGroup(event) {
  event.preventDefault();

  if (!sharedMeterMessage) {
    return;
  }

  const linkedRooms = Array.from(sharedLinkedRooms?.selectedOptions || [])
    .map((option) => option.value)
    .filter(Boolean);
  const payload = addBuildingToPayload({
    groupName: sharedGroupName?.value.trim(),
    meterNumber: sharedMeterNumber?.value.trim(),
    linkedRooms,
    month: sharedMeterMonth?.value || getCurrentMonth(),
    previousMeterReading: sharedPreviousReading?.value.trim(),
    currentMeterReading: sharedCurrentReading?.value.trim(),
    ratePerUnit: sharedRatePerUnit?.value.trim(),
    splitType: sharedSplitType?.value || "equal-room"
  });

  privateDiagnostics.log("Saving shared meter group");
  privateDiagnostics.log("Payload:", payload);

  try {
    const result = await fetchJson(withBuilding("/api/electricity/shared-groups"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    allSharedMeterGroups = Array.isArray(result.sharedMeterGroups) ? result.sharedMeterGroups : allSharedMeterGroups;
    renderSharedMeterGroupsList();
    resetSharedMeterForm();
    sharedMeterForm?.classList.remove("hidden");
    sharedMeterMessage.textContent = "Shared meter group saved.";
    sharedMeterMessage.className = "message success";
    await loadDashboard();
    if (visualAnalyticsModal && visualAnalyticsModal.classList.contains("open")) {
      await loadVisualAnalytics();
    }
  } catch (error) {
    privateDiagnostics.error(error);
    sharedMeterMessage.textContent = error.message || "Could not save shared meter group.";
    sharedMeterMessage.className = "message error";
  }
}

function updateCommonMeterPreview() {
  if (!commonUnitsPreview || !commonBillPreview) {
    return;
  }

  const electricity = calculateElectricity(
    commonPreviousReading?.value,
    commonCurrentReading?.value,
    commonRatePerUnit?.value
  );
  commonUnitsPreview.textContent = electricity.unitsUsed;
  commonBillPreview.textContent = formatMoney(electricity.electricityBill);
}

function resetCommonMeterForm() {
  commonMeterForm?.reset();
  if (commonMeterMonth) {
    commonMeterMonth.value = getCurrentMonth();
  }
  if (commonMeterMessage) {
    commonMeterMessage.textContent = "";
    commonMeterMessage.className = "message";
  }
  updateCommonMeterPreview();
  commonMeterForm?.classList.add("hidden");
}

function getCommonMeterDistributionLabel(method) {
  return method === "occupied-rooms" ? "Occupied Rooms" : "Occupied Tenants";
}

function renderCommonMeterHistory() {
  if (!commonMeterHistory) {
    return;
  }

  if (!isCommonMeterBillingEnabled()) {
    commonMeterHistory.innerHTML = "";
    return;
  }

  const entries = allCommonMeterEntries
    .filter((entry) => (entry.buildingId || "default-building") === activeBuildingId)
    .slice()
    .sort((a, b) => String(b.month || "").localeCompare(String(a.month || "")));

  if (entries.length === 0) {
    commonMeterHistory.innerHTML = '<p class="empty-history">No common meter readings saved yet.</p>';
    return;
  }

  commonMeterHistory.innerHTML = entries
    .map((entry) => `
      <article class="shared-meter-card">
        <div class="shared-meter-card-header">
          <div>
            <strong>${escapeHtml(entry.meterName || "Common Meter")}</strong>
            <span>${escapeHtml(entry.month || getCurrentMonth())} - ${getCommonMeterDistributionLabel(entry.distributionMethod)}</span>
          </div>
          <span class="status-badge status-updated">${formatMoney(entry.totalBill || 0)}</span>
        </div>
        <div class="shared-meter-card-grid">
          <div><span>Previous</span><strong>${showValue(entry.previousReading)}</strong></div>
          <div><span>Current</span><strong>${showValue(entry.currentReading)}</strong></div>
          <div><span>Units</span><strong>${showValue(entry.unitsUsed)}</strong></div>
          <div><span>Rate</span><strong>${formatMoney(entry.rate || 0)}</strong></div>
        </div>
      </article>
    `)
    .join("");
}

async function loadCommonMeterEntries() {
  if (!isCommonMeterBillingEnabled()) {
    allCommonMeterEntries = [];
    renderCommonMeterHistory();
    return;
  }

  const result = await fetchJson(withBuilding(`/api/electricity/common-meter?ts=${Date.now()}`));
  allCommonMeterEntries = Array.isArray(result.commonMeterEntries) ? result.commonMeterEntries : [];
  renderCommonMeterHistory();
}

async function saveCommonMeterEntry(event) {
  event.preventDefault();

  if (!commonMeterMessage) {
    return;
  }

  const payload = addBuildingToPayload({
    meterName: commonMeterName?.value.trim(),
    month: commonMeterMonth?.value || getCurrentMonth(),
    previousMeterReading: commonPreviousReading?.value.trim(),
    currentMeterReading: commonCurrentReading?.value.trim(),
    ratePerUnit: commonRatePerUnit?.value.trim(),
    distributionMethod: commonMeterDistributionMethod?.value || "occupied-tenants"
  });

  privateDiagnostics.log("Saving common meter history");
  privateDiagnostics.log("Payload:", payload);

  try {
    const result = await fetchJson(withBuilding("/api/electricity/common-meter"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    allCommonMeterEntries = Array.isArray(result.commonMeterEntries) ? result.commonMeterEntries : allCommonMeterEntries;
    renderCommonMeterHistory();
    resetCommonMeterForm();
    commonMeterForm?.classList.remove("hidden");
    commonMeterMessage.textContent = "Common meter reading saved.";
    commonMeterMessage.className = "message success";
    await loadDashboard();
  } catch (error) {
    privateDiagnostics.error(error);
    commonMeterMessage.textContent = error.message || "Could not save common meter reading.";
    commonMeterMessage.className = "message error";
  }
}

function resetReadingForm() {
  readingForm.reset();
  readingMonth.value = getCurrentMonth();
  const tenant = allTenants.find((item) => item.id === activeModalTenantId);
  if (readingRoom) {
    readingRoom.value = tenant?.room || "";
  }
  updateReadingPreview();
  readingMessage.textContent = "";
  readingMessage.className = "message";
  readingForm.classList.add("hidden");
}

function updateReadingPreview() {
  const electricity = calculateElectricity(readingPrevious.value, readingCurrent.value, readingRate.value);
  readingUnitsPreview.textContent = electricity.unitsUsed;
  readingBillPreview.textContent = formatMoney(electricity.electricityBill);
}

function tenantMatchesSearch(tenant, searchText) {
  const keyword = searchText.toLowerCase();
  const searchableValues = [tenant.name, tenant.room, tenant.phone, getTenantBed(tenant)];

  return searchableValues.some((value) => String(value || "").toLowerCase().includes(keyword));
}

function getTenantBuildingId(tenant) {
  return tenant.buildingId || "default-building";
}

function tenantBelongsToActiveBuilding(tenant) {
  return getTenantBuildingId(tenant) === activeBuildingId;
}

function isTenantArchived(tenant) {
  return tenant?.isActive === false || tenant?.active === false || tenant?.status === "Vacated";
}

function getTenantLifecycleStatus(tenant) {
  return isTenantArchived(tenant) ? "Vacated" : "Active";
}

function getTenantBuildingName(tenant) {
  const buildingId = getTenantBuildingId(tenant);
  return allBuildings.find((building) => building.id === buildingId)?.name || (buildingId === "default-building" ? "Default Building" : buildingId);
}

function getTenantMoveInDate(tenant) {
  if (isTenantArchived(tenant)) return tenant?.moveInDate || tenant?.joiningDate || "";
  if (tenant?.moveInDate || tenant?.joiningDate || tenant?.createdAt) {
    return tenant.moveInDate || tenant.joiningDate || tenant.createdAt;
  }

  const historyDates = [
    ...(Array.isArray(tenant?.roomHistory) ? tenant.roomHistory : []),
    ...(Array.isArray(tenant?.lifecycleHistory) ? tenant.lifecycleHistory : [])
  ]
    .map((entry) => entry.date || String(entry.timestamp || "").slice(0, 10))
    .filter(Boolean)
    .sort();
  if (historyDates.length > 0) {
    return historyDates[0];
  }

  const earliestInvoice = getTenantInvoices(tenant?.id)
    .slice()
    .sort((a, b) => String(a.billingMonth || "").localeCompare(String(b.billingMonth || "")))[0];
  if (earliestInvoice?.billingMonth) {
    return `${earliestInvoice.billingMonth}-01`;
  }

  return "";
}

function getTenantVacateDate(tenant) {
  return tenant?.vacateDate || tenant?.exitDetails?.vacateDate || "";
}

function getTenantLastRoom(tenant) {
  return tenant?.lastRoom || tenant?.exitDetails?.lastRoom || tenant?.room || "";
}

function getTenantLastBed(tenant) {
  return tenant?.lastBed || tenant?.exitDetails?.lastBed || getTenantBed(tenant) || "";
}

function getDateDiffDays(startDate, endDate) {
  if (!startDate || !endDate) {
    return 0;
  }

  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) {
    return 0;
  }

  return Math.max(Math.ceil((end - start) / 86400000), 0);
}

function getTenantStayDays(tenant) {
  const moveInDate = getTenantMoveInDate(tenant);
  const vacateDate = getTenantVacateDate(tenant);
  if (!moveInDate || !vacateDate) return null;
  return getDateDiffDays(moveInDate, vacateDate);
}

function getTenantInitials(tenant) {
  const name = String(tenant?.name || "Tenant").trim();
  const parts = name.split(/\s+/).filter(Boolean);
  return (parts.length > 1 ? `${parts[0][0]}${parts[1][0]}` : name.slice(0, 2)).toUpperCase();
}

function getLatestTenantSettlement(tenant) {
  const settlements = Array.isArray(tenant?.settlementHistory) ? tenant.settlementHistory : [];
  return settlements[settlements.length - 1] || null;
}

function getTenantExitDetails(tenant) {
  const settlement = getLatestTenantSettlement(tenant) || {};
  const exitDetails = tenant?.exitDetails || {};
  return {
    vacateDate: getTenantVacateDate(tenant),
    reasonForLeaving: tenant?.reasonForLeaving || exitDetails.reasonForLeaving || settlement.reasonForLeaving || "Not recorded",
    exitRemarks: tenant?.exitRemarks || exitDetails.exitRemarks || settlement.exitRemarks || "Not recorded",
    finalExitNote: tenant?.finalExitNote || exitDetails.finalExitNote || settlement.finalExitNote || "",
    refundDate: tenant?.refundDate || exitDetails.refundDate || settlement.refundDate || "",
    refundMode: tenant?.refundMode || exitDetails.refundMode || settlement.refundMode || "",
    finalSettlementStatus: tenant?.finalSettlementStatus || exitDetails.finalSettlementStatus || settlement.finalSettlementStatus || "",
    depositRefundAmount: Number(exitDetails.depositRefundAmount ?? settlement.refundAmount ?? 0),
    outstandingBalance: Number(exitDetails.outstandingBalance ?? Math.max(Number(settlement.finalSettlementAmount || 0), 0))
  };
}

function getTenantRoomPath(tenant) {
  const history = Array.isArray(tenant?.roomHistory) ? tenant.roomHistory : [];
  const rooms = history
    .map((entry) => String(entry.room || entry.toRoom || "").trim())
    .filter(Boolean);
  if (tenant?.room) {
    rooms.push(String(tenant.room).trim());
  }

  return rooms.filter((room, index, list) => index === 0 || room !== list[index - 1]);
}

function getTenantBedPath(tenant) {
  const history = Array.isArray(tenant?.roomHistory) ? tenant.roomHistory : [];
  const beds = history
    .map((entry) => String(entry.bed || entry.toBed || "").trim())
    .filter(Boolean);
  const currentBed = getTenantBed(tenant);
  if (currentBed) {
    beds.push(currentBed);
  }

  return beds.filter((bed, index, list) => index === 0 || bed !== list[index - 1]);
}

function getCompletedPaymentAmount(invoice) {
  if (!Array.isArray(invoice?.payments) || invoice.payments.length === 0) {
    return Number(invoice?.paidAmount || 0);
  }

  return invoice.payments.reduce((sum, payment) => {
    if (!payment || payment.status === "Reversed" || payment.type === "reversal") {
      return sum;
    }
    return sum + Number(payment.amount || 0);
  }, 0);
}

function getTenantFinancialSummary(tenant) {
  const vacateMonth = getTenantVacateDate(tenant).slice(0, 7);
  const invoices = getTenantInvoices(tenant.id).filter((invoice) => {
    if (!vacateMonth || !invoice.billingMonth) {
      return true;
    }
    return String(invoice.billingMonth) <= vacateMonth;
  });
  const settlement = getLatestTenantSettlement(tenant) || {};
  let totalRentCollected = 0;
  let totalElectricityCollected = 0;
  let invoiceOtherCharges = 0;
  let totalRentBilled = 0;
  let totalElectricityBilled = 0;
  let totalOtherBilled = 0;
  let outstandingAmount = 0;

  invoices.forEach((invoice) => {
    const paid = Math.max(getCompletedPaymentAmount(invoice), 0);
    const rentAmount = Number(invoice.rentAmount || 0);
    const electricityAmount = Number(invoice.electricityBill || invoice.finalElectricity || 0);
    const otherAmount = Number(invoice.previousDue || 0) + Number(invoice.adjustmentAmount || 0);
    totalRentBilled += rentAmount;
    totalElectricityBilled += electricityAmount;
    totalOtherBilled += Math.max(otherAmount, 0);
    const rentPaid = Math.min(paid, rentAmount);
    const electricityPaid = Math.min(Math.max(paid - rentPaid, 0), electricityAmount);
    const otherPaid = Math.min(Math.max(paid - rentPaid - electricityPaid, 0), Math.max(otherAmount, 0));

    totalRentCollected += rentPaid;
    totalElectricityCollected += electricityPaid;
    invoiceOtherCharges += otherPaid;
    outstandingAmount += getInvoiceRemaining(invoice);
  });

  const settlementOtherCharges = Number(settlement.otherCharges || 0);
  const securityDepositReceived = Number(tenant.securityDeposit || settlement.securityDeposit || 0);
  const securityDepositRefunded = Number(settlement.refundAmount || tenant.exitDetails?.depositRefundAmount || 0);
  const securityDepositDeductions = Number(settlement.securityDepositDeduction || 0);
  const otherCharges = invoiceOtherCharges + settlementOtherCharges;
  const hasSettlement = settlement.finalSettlementAmount !== undefined && settlement.finalSettlementAmount !== null;
  const settlementOutstanding = Math.max(Number(settlement.finalSettlementAmount || 0), 0);
  outstandingAmount = hasSettlement ? settlementOutstanding : Math.max(outstandingAmount, 0);

  return {
    totalRentCollected,
    totalElectricityCollected,
    securityDepositReceived,
    securityDepositRefunded,
    securityDepositDeductions,
    otherCharges,
    outstandingAmount,
    revenueGenerated: totalRentBilled + totalElectricityBilled + totalOtherBilled + settlementOtherCharges
  };
}

function roomBelongsToActiveBuilding(room) {
  return (room.buildingId || "default-building") === activeBuildingId;
}

function renderTenantRoomOptions() {
  const fields = getTenantFormControls();
  if (!fields.room) {
    return;
  }

  const currentValue = fields.room.value;
  const rooms = allRooms.filter(roomBelongsToActiveBuilding);
  fields.room.innerHTML = '<option value="">Select room</option>';

  rooms.forEach((room) => {
    const option = document.createElement("option");
    option.value = room.roomNumber;
    option.textContent = `Room ${room.roomNumber} (${room.vacantBeds} vacant)`;
    fields.room.appendChild(option);
  });

  fields.room.value = rooms.some((room) => room.roomNumber === currentValue) ? currentValue : "";
  renderTenantBedOptions(fields.bed ? fields.bed.value : "");
}

function renderRoomFilterOptions() {
  if (!roomFilter) {
    return;
  }

  const currentValue = roomFilter.value;
  const rooms = allRooms
    .filter(roomBelongsToActiveBuilding)
    .map((room) => String(room.roomNumber || "").trim())
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  roomFilter.innerHTML = '<option value="">All Rooms</option>';
  rooms.forEach((room) => {
    const option = document.createElement("option");
    option.value = room;
    option.textContent = `Room ${room}`;
    roomFilter.appendChild(option);
  });

  roomFilter.value = rooms.includes(currentValue) ? currentValue : "";
}

function renderRoomsTable() {
  if (!roomsTableBody) {
    return;
  }

  const selectedStatus = roomStatusFilter?.value || "";
  const searchText = (roomSearch?.value || "").trim().toLowerCase();
  const rooms = allRooms
    .filter(roomBelongsToActiveBuilding)
    .filter((room) => !searchText || String(room.roomNumber || "").toLowerCase().includes(searchText))
    .filter((room) => !selectedStatus || (room.roomStatus || "Vacant") === selectedStatus);
  const mobileMode = isRoomMobileCardMode();

  if (mobileMode) {
    roomsTableBody.innerHTML = "";
    renderRoomMobileCards(rooms);
    return;
  }

  renderRoomMobileCards([]);

  if (rooms.length === 0) {
    roomsTableBody.innerHTML = `<tr><td colspan="6" class="empty">${selectedStatus || searchText ? "No rooms match this filter." : "No rooms added yet."}</td></tr>`;
    return;
  }

  roomsTableBody.innerHTML = "";
  rooms.forEach((room) => {
    const row = document.createElement("tr");
    const status = room.roomStatus || "Vacant";

    const roomInfoCell = document.createElement("td");
    roomInfoCell.dataset.label = "Room Info";
    const roomInfo = document.createElement("div");
    roomInfo.className = "room-info-cell";
    const roomNumber = document.createElement("strong");
    roomNumber.textContent = room.roomNumber || "-";
    const roomType = document.createElement("span");
    roomType.textContent = room.roomType || "Room";
    const bedGrid = document.createElement("div");
    bedGrid.className = "room-info-beds";
    const beds = Array.isArray(room.beds) && room.beds.length
      ? room.beds
      : getRoomBedLabels(room).map((bedNumber) => ({ bedNumber, status: "Vacant" }));
    beds.forEach((bed) => {
      const chip = document.createElement("span");
      const isOccupied = bed.status === "Occupied";
      chip.className = `bed-mini-chip ${isOccupied ? "occupied" : "vacant"}`;
      chip.textContent = bed.bedNumber;
      chip.title = isOccupied && bed.assignedTenant
        ? `Occupied by ${bed.assignedTenant.name || "tenant"}`
        : "Vacant";
      bedGrid.appendChild(chip);
    });
    roomInfo.appendChild(roomNumber);
    roomInfo.appendChild(roomType);
    roomInfo.appendChild(bedGrid);
    roomInfoCell.appendChild(roomInfo);
    row.appendChild(roomInfoCell);

    [["Occupancy", `${room.occupiedBeds || 0}/${room.totalBedCapacity || 0} · ${room.vacantBeds || 0} vacant`]].forEach(([label, value]) => {
      const cell = document.createElement("td");
      cell.dataset.label = label;
      cell.textContent = value;
      row.appendChild(cell);
    });

    const electricityStatus = getRoomElectricityStatusForMonth(room.roomNumber);
    [["Rent", formatMoney(room.monthlyRent || 0)]].forEach(([label, value]) => {
      const cell = document.createElement("td");
      cell.dataset.label = label;
      cell.textContent = value;
      row.appendChild(cell);
    });

    const electricityCell = document.createElement("td");
    electricityCell.dataset.label = "Electricity";
    const electricityWrap = document.createElement("div");
    electricityWrap.className = "room-electricity-cell";
    const linkText = document.createElement("span");
    linkText.textContent = room.electricityLinked === false ? "Not Linked" : "Linked";
    const readingBadge = document.createElement("span");
    readingBadge.className = `status-badge room-reading-badge ${getRoomElectricityStatusClass(room.roomNumber)}`;
    readingBadge.textContent = room.electricityLinked === false ? "-" : electricityStatus;
    electricityWrap.appendChild(linkText);
    electricityWrap.appendChild(readingBadge);
    electricityCell.appendChild(electricityWrap);
    row.appendChild(electricityCell);

    const badge = document.createElement("span");
    badge.className = `status-badge ${getRoomStatusClass(status)}`;
    badge.textContent = status;

    const statusCell = document.createElement("td");
    statusCell.className = "status-cell";
    statusCell.dataset.label = "Status";
    statusCell.appendChild(badge);
    row.appendChild(statusCell);

    const actionCell = document.createElement("td");
    actionCell.className = "action-cell";
    actionCell.dataset.label = "Actions";
    actionCell.appendChild(createRoomActionsDropdown(room));
    row.appendChild(actionCell);
    roomsTableBody.appendChild(row);
  });
}

function createRoomActionsDropdown(room) {
  const dropdown = document.createElement("div");
  dropdown.className = "action-dropdown room-action-dropdown";
  dropdown.addEventListener("dblclick", (event) => event.stopPropagation());

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "small-button action-dropdown-toggle";
  toggle.textContent = "Actions ▼";
  toggle.setAttribute("aria-expanded", "false");
  toggle.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    privateDiagnostics.log("[rooms] action dropdown tapped", room.roomNumber || room.id || "");
    document.querySelectorAll(".room-action-dropdown.open").forEach((openDropdown) => {
      if (openDropdown !== dropdown) {
        openDropdown.classList.remove("open");
        openDropdown.querySelector(".action-dropdown-toggle")?.setAttribute("aria-expanded", "false");
      }
    });
    const isOpen = dropdown.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      requestAnimationFrame(() => {
        menu.scrollIntoView({ block: "end", inline: "nearest", behavior: "auto" });
      });
    }
  });
  dropdown.appendChild(toggle);

  const menu = document.createElement("div");
  menu.className = "action-dropdown-menu";

  const addItem = (text, className, onClick) => {
    const button = createActionButton(text, `dropdown-item ${className}`, () => {
      onClick();
      dropdown.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
    menu.appendChild(button);
  };

  addItem("Edit Room", "edit-button", () => editRoom(room));
  addItem("Add Reading", "secondary-action", () => openRoomReadingModal(room, "entry"));
  addItem("View History", "secondary-action", () => openRoomReadingModal(room, "history"));

  dropdown.appendChild(menu);
  return dropdown;
}

function isRoomMobileCardMode() {
  return window.matchMedia("(max-width: 768px)").matches;
}

function createRoomBedChip(bed) {
  const chip = document.createElement("span");
  const isOccupied = bed.status === "Occupied";
  chip.className = `bed-chip ${isOccupied ? "occupied" : "vacant"}`;
  chip.textContent = `Bed ${bed.bedNumber}`;
  chip.title = isOccupied && bed.assignedTenant
    ? `Occupied by ${bed.assignedTenant.name || "tenant"}`
    : "Vacant";
  return chip;
}

function renderRoomMobileCards(rooms) {
  if (!roomMobileCards) {
    return;
  }

  roomMobileCards.innerHTML = "";
  if (!rooms.length) {
    const empty = document.createElement("p");
    empty.className = "empty room-card-empty";
    empty.textContent = roomStatusFilter?.value || roomSearch?.value.trim() ? "No rooms match this filter." : "No rooms added yet.";
    roomMobileCards.appendChild(empty);
    return;
  }

  rooms.forEach((room) => {
    const status = room.roomStatus || "Vacant";
    const card = document.createElement("article");
    card.className = "room-mobile-card";

    const header = document.createElement("div");
    header.className = "room-card-header";
    const title = document.createElement("strong");
    title.textContent = `Room ${room.roomNumber || "-"}`;
    const type = document.createElement("span");
    type.textContent = room.roomType || "Room";
    header.appendChild(title);
    header.appendChild(type);

    const details = document.createElement("div");
    details.className = "room-card-details";
    [
      ["Occupancy", `${room.occupiedBeds || 0}/${room.totalBedCapacity || 0}`],
      ["Vacant Beds", room.vacantBeds || 0],
      ["Rent", formatMoney(room.monthlyRent || 0)],
      ["Electricity", room.electricityLinked === false ? "Not Linked" : `Linked · ${getRoomElectricityStatusForMonth(room.roomNumber)}`]
    ].forEach(([label, value]) => {
      const item = document.createElement("div");
      const labelElement = document.createElement("span");
      const valueElement = document.createElement("strong");
      labelElement.textContent = label;
      valueElement.textContent = value;
      item.appendChild(labelElement);
      item.appendChild(valueElement);
      details.appendChild(item);
    });

    const bedSection = document.createElement("div");
    bedSection.className = "room-card-bed-section";
    const bedLabel = document.createElement("span");
    bedLabel.textContent = "Beds";
    const bedGrid = document.createElement("div");
    bedGrid.className = "room-card-bed-grid";
    const beds = Array.isArray(room.beds) && room.beds.length
      ? room.beds
      : getRoomBedLabels(room).map((bedNumber) => ({ bedNumber, status: "Vacant" }));
    beds.forEach((bed) => bedGrid.appendChild(createRoomBedChip(bed)));
    bedSection.appendChild(bedLabel);
    bedSection.appendChild(bedGrid);

    const footer = document.createElement("div");
    footer.className = "room-card-footer";
    const badge = document.createElement("span");
    badge.className = `status-badge ${getRoomStatusClass(status)}`;
    badge.textContent = status;
    footer.appendChild(badge);
    const electricityBadge = document.createElement("span");
    electricityBadge.className = `status-badge ${getRoomElectricityStatusClass(room.roomNumber)}`;
    electricityBadge.textContent = getRoomElectricityStatusForMonth(room.roomNumber);
    footer.appendChild(electricityBadge);
    footer.appendChild(createRoomActionsDropdown(room));

    card.appendChild(header);
    card.appendChild(details);
    card.appendChild(bedSection);
    card.appendChild(footer);
    roomMobileCards.appendChild(card);
  });

}

function closeRoomReading() {
  roomReadingModal?.classList.remove("open");
  roomReadingModal?.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-scroll-lock");
  activeRoomReadingRoom = null;
  activeRoomReadingMonth = "";
}

function renderRoomReadingParticipants(roomNumber) {
  if (!roomReadingParticipants) {
    return;
  }

  const tenants = getActiveRoomTenants(roomNumber);
  if (tenants.length === 0) {
    roomReadingParticipants.innerHTML = '<p class="muted-copy">No active tenants in this room.</p>';
    return;
  }

  roomReadingParticipants.innerHTML = tenants.map((tenant) => `
    <label class="participant-option">
      <input type="checkbox" value="${escapeHtml(tenant.id)}" checked>
      <span>${escapeHtml(tenant.name || "Tenant")}${getTenantBed(tenant) ? ` · Bed ${escapeHtml(getTenantBed(tenant))}` : ""}</span>
    </label>
  `).join("");
}

function renderRoomReadingHistory(roomNumber) {
  if (!roomReadingHistory) {
    return;
  }

  const history = getRoomElectricityHistory(roomNumber);
  if (history.length === 0) {
    roomReadingHistory.innerHTML = '<p class="empty-history">No readings saved for this room yet.</p>';
    return;
  }

  const rows = history.map((entry) => `
    <tr>
      <td>${escapeHtml(formatMonthLabel(entry.month))}</td>
      <td>${escapeHtml(entry.previousReading ?? 0)}</td>
      <td>${escapeHtml(entry.currentReading ?? 0)}</td>
      <td>${escapeHtml(entry.unitsUsed ?? 0)}</td>
      <td>${formatMoney(entry.totalBill || 0)}</td>
    </tr>
  `).join("");

  roomReadingHistory.innerHTML = `
    <table class="room-reading-history-table">
      <thead>
        <tr>
          <th>Month</th>
          <th>Previous</th>
          <th>Current</th>
          <th>Units Used</th>
          <th>Bill Amount</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function updateRoomReadingPreview() {
  if (!roomReadingPrevious || !roomReadingCurrent || !roomReadingRate || !roomReadingUnits || !roomReadingBill) {
    return;
  }

  const ticks = value => {
    const match = /^(\d{1,8})(?:\.(\d{1,6}))?$/.exec(value.trim());
    if (!match) throw new Error();
    return BigInt(match[1]) * 1000000n + BigInt((match[2] || "").padEnd(6, "0"));
  };
  try {
    const previous = ticks(roomReadingPrevious.value);
    const current = ticks(roomReadingCurrent.value);
    const replaced = document.getElementById("roomMeterReplaced").checked;
    const oldUnits = replaced ? ticks(document.getElementById("roomOldMeterClosing").value) - previous : 0n;
    const newUnits = current - (replaced ? ticks(document.getElementById("roomNewMeterOpening").value) : previous);
    if (oldUnits < 0n || newUnits < 0n) throw new Error();
    const units = oldUnits + newUnits;
    const total = (units * ticks(roomReadingRate.value) * 100n + 500000000000n) / 1000000000000n;
    roomReadingUnits.textContent = String(Number(units) / 1000000);
    roomReadingBill.textContent = formatMoney(Number(total) / 100);
  } catch {
    roomReadingUnits.textContent = "-";
    roomReadingBill.textContent = "-";
  }
}

async function openRoomReadingModal(room, mode = "entry") {
  activeRoomReadingRoom = room;
  const roomNumber = String(room.roomNumber || "").trim();

  await loadRoomElectricity(true);

  const month = mode === "history" ? getCurrentMonth() : getNextOpenRoomElectricityMonth(roomNumber);
  activeRoomReadingMonth = month;

  if (roomReadingTitle) {
    roomReadingTitle.textContent = mode === "history"
      ? `Electricity History - Room ${roomNumber}`
      : `Room ${roomNumber} - ${formatMonthLabel(month)}`;
  }

  if (roomReadingForm) {
    roomReadingForm.classList.toggle("hidden", mode === "history");
  }
  if (roomReadingPrevious) {
    const previousState = getPreviousRoomReadingState(roomNumber, month);
    roomReadingPrevious.value = previousState.value;
    roomReadingPrevious.readOnly = previousState.locked;
    roomReadingPrevious.classList.toggle("locked-reading", previousState.locked);
    roomReadingPrevious.title = previousState.locked
      ? `Locked from ${formatMonthLabel(previousState.sourceMonth)} closing reading`
      : "First reading: enter a starting previous reading or keep 0.";
  }
  if (roomReadingCurrent) {
    roomReadingCurrent.value = "";
  }
  if (roomReadingRate) {
    roomReadingRate.value = "";
  }
  if (roomReadingMessage) {
    const currentEntry = getRoomElectricityEntryForMonth(roomNumber, month);
    roomReadingMessage.textContent = currentEntry ? "Reading already saved for this month. Historical records are locked." : "";
    roomReadingMessage.className = currentEntry ? "message error" : "message";
  }

  renderRoomReadingParticipants(roomNumber);
  const count = document.getElementById("roomReadingParticipantCount");
  const checkboxes = roomReadingParticipants.querySelectorAll("input[type=checkbox]");
  count.max = String(checkboxes.length);
  count.value = checkboxes.length ? String(checkboxes.length) : "";
  let explicitCount = false;
  count.onchange = () => {
    explicitCount = Number(count.value) !== checkboxes.length;
    checkboxes.forEach(box => { box.checked = !explicitCount; });
  };
  roomReadingParticipants.onchange = () => {
    if (!explicitCount) count.value = String([...checkboxes].filter(box => box.checked).length);
  };
  document.getElementById("roomMeterReplacement").open = false;
  document.getElementById("roomMeterReplaced").checked = false;
  document.getElementById("roomReadingRosterConfirmed").checked = false;
  for (const id of ["roomOldMeterClosing", "roomNewMeterOpening", "roomMeterReplacementReason"]) document.getElementById(id).value = "";
  renderRoomReadingHistory(roomNumber);
  updateRoomReadingPreview();

  roomReadingModal?.classList.toggle("history-mode", mode === "history");
  roomReadingModal?.classList.add("open");
  roomReadingModal?.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-scroll-lock");
}

async function saveRoomReadingFromModal(event) {
  event.preventDefault();

  if (!activeRoomReadingRoom) {
    return;
  }

  const roomNumber = String(activeRoomReadingRoom.roomNumber || "").trim();
  const month = activeRoomReadingMonth || getNextOpenRoomElectricityMonth(roomNumber);
  const participantTenantIds = Array.from(roomReadingParticipants?.querySelectorAll("input[type='checkbox']:checked") || [])
    .map((input) => input.value)
    .filter(Boolean);

  if (participantTenantIds.length === 0) {
    roomReadingMessage.textContent = "Select at least one participating tenant.";
    roomReadingMessage.className = "message error";
    return;
  }

  const payload = addBuildingToPayload({
    room: roomNumber,
    month,
    previousMeterReading: roomReadingPrevious.value.trim(),
    currentMeterReading: roomReadingCurrent.value.trim(),
    ratePerUnit: roomReadingRate.value.trim(),
    participantTenantIds,
    participantCount: Number(document.getElementById("roomReadingParticipantCount").value),
    rosterConfirmed: document.getElementById("roomReadingRosterConfirmed").checked,
    meterReplacement: document.getElementById("roomMeterReplaced").checked,
    oldMeterClosing: document.getElementById("roomOldMeterClosing").value,
    newMeterOpening: document.getElementById("roomNewMeterOpening").value,
    replacementReason: document.getElementById("roomMeterReplacementReason").value
  });

  try {
    roomReadingMessage.textContent = "Saving reading...";
    roomReadingMessage.className = "message";
    const result = await fetchJson(withBuilding("/api/electricity/rooms"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    allRoomElectricity = Array.isArray(result.roomElectricity) ? result.roomElectricity : allRoomElectricity;
    await fetchJson(withBuilding("/api/invoices/generate"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ month, buildingId: activeBuildingId })
    });
    await loadInvoices();
    await loadDashboard();
    await loadRoomElectricity(true);
    await loadRooms();
    renderTenantRows();
    renderRoomReadingHistory(roomNumber);

    roomReadingForm.classList.add("hidden");
    roomReadingMessage.textContent = "Reading saved. Invoices were refreshed without overwriting existing locked invoices.";
    roomReadingMessage.className = "message success";
  } catch (error) {
    roomReadingMessage.textContent = error.message || "Could not save room reading.";
    roomReadingMessage.className = "message error";
  }
}

function getFilteredRoomsForReport() {
  const selectedStatus = roomStatusFilter?.value || "";
  return allRooms
    .filter(roomBelongsToActiveBuilding)
    .filter((room) => !selectedStatus || (room.roomStatus || "Vacant") === selectedStatus);
}

async function loadRooms() {
  const result = await fetchJson(withBuilding(`/api/rooms?ts=${Date.now()}`));
  allRooms = Array.isArray(result.rooms) ? result.rooms : [];
  renderTenantRoomOptions();
  renderRoomFilterOptions();
  renderRoomsTable();
  renderSharedLinkedRoomOptions();
  if (settingsModal && settingsModal.classList.contains("open")) {
    renderCommonMeterExclusions();
  }
}

async function loadTenants() {
  const response = await fetch(withBuilding(`/api/tenants?includeInactive=true&ts=${Date.now()}`));
  const tenants = await response.json();
  allTenants = Array.isArray(tenants) ? tenants.filter(tenantBelongsToActiveBuilding) : [];
  renderRoomFilterOptions();
  renderTenantBedOptions();
  renderTenantRows();
  if (settingsModal && settingsModal.classList.contains("open")) {
    renderCommonMeterExclusions();
  }
}

async function loadRoomElectricity(force = false) {
  if (!force && (!isElectricityBillingEnabled() || !isRoomWiseElectricityMode() || isSharedMeterGroupBilling())) {
    allRoomElectricity = [];
    return;
  }

  const result = await fetchJson(withBuilding(`/api/electricity/rooms?ts=${Date.now()}`));
  allRoomElectricity = Array.isArray(result.roomElectricity) ? result.roomElectricity : [];
}

function getRoomFormData() {
  return {
    roomNumber: roomNumber.value.trim(),
    roomType: managedRoomType.value,
    totalBedCapacity: totalBedCapacity.value.trim(),
    monthlyRent: roomMonthlyRent.value.trim(),
    electricityLinked: roomElectricityLinked.checked
  };
}

function showRoomMessage(text, type) {
  if (!roomMessage) {
    return;
  }

  roomMessage.textContent = text;
  roomMessage.className = `message ${type}`;
}

function resetRoomForm() {
  editingRoomId = null;
  roomForm?.reset();
  if (managedRoomType) {
    managedRoomType.value = "Single Sharing";
  }
  if (totalBedCapacity) {
    totalBedCapacity.value = 1;
  }
  if (roomElectricityLinked) {
    roomElectricityLinked.checked = true;
  }
  if (roomFormTitle) {
    roomFormTitle.textContent = "Add Room";
  }
  if (roomSubmitButton) {
    roomSubmitButton.textContent = "Add Room";
  }
  cancelRoomEditButton?.classList.add("hidden");
}

function editRoom(room) {
  editingRoomId = room.id;
  roomNumber.value = room.roomNumber || "";
  managedRoomType.value = room.roomType || "Single Sharing";
  totalBedCapacity.value = room.totalBedCapacity || 1;
  roomMonthlyRent.value = room.monthlyRent || "";
  roomElectricityLinked.checked = room.electricityLinked !== false;
  roomFormTitle.textContent = "Edit Room";
  roomSubmitButton.textContent = "Update Room";
  cancelRoomEditButton.classList.remove("hidden");
  roomForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function saveRoom(event) {
  event.preventDefault();

  const payload = addBuildingToPayload(getRoomFormData());
  const url = editingRoomId ? `/api/rooms/${editingRoomId}` : "/api/rooms";
  const method = editingRoomId ? "PUT" : "POST";
  const isEditing = Boolean(editingRoomId);

  try {
    await fetchJson(withBuilding(url), {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    resetRoomForm();
    showRoomMessage(isEditing ? "Room updated successfully." : "Room saved successfully.", "success");
    await refreshPage();
  } catch (error) {
    showRoomMessage(error.message || "Could not save room.", "error");
  }
}

function createVacatedTenantArchiveCard(tenant) {
  const card = document.createElement("article");
  card.className = "vacated-tenant-card";

  const header = document.createElement("div");
  header.className = "vacated-tenant-header";
  const avatar = document.createElement("div");
  avatar.className = "vacated-tenant-avatar";
  if (tenant.profilePhoto || tenant.profileImage || tenant.photo) {
    const image = document.createElement("img");
    image.src = tenant.profilePhoto || tenant.profileImage || tenant.photo;
    image.alt = `${tenant.name || "Tenant"} profile photo`;
    avatar.appendChild(image);
  } else {
    avatar.textContent = getTenantInitials(tenant);
  }

  const identity = document.createElement("div");
  identity.className = "vacated-tenant-identity";
  const name = document.createElement("strong");
  appendHighlightedText(name, tenant.name || "Tenant", tenantSearch.value.trim());
  const phone = document.createElement("span");
  appendHighlightedText(phone, tenant.phone || "-", tenantSearch.value.trim());
  identity.appendChild(name);
  identity.appendChild(phone);

  const status = document.createElement("span");
  status.className = "status-badge status-vacated";
  status.textContent = "Vacated";
  header.appendChild(avatar);
  header.appendChild(identity);
  header.appendChild(status);
  card.appendChild(header);

  const exit = getTenantExitDetails(tenant);
  const stayDays = getTenantStayDays(tenant);
  const details = document.createElement("div");
  details.className = "vacated-tenant-details";
  [
    ["Building", getTenantBuildingName(tenant)],
    ["Last Room", getTenantLastRoom(tenant) || "-"],
    ["Last Bed", getTenantLastBed(tenant) || "-"],
    ["Move In", formatDate(getTenantMoveInDate(tenant))],
    ["Vacated", formatDate(exit.vacateDate)],
    ["Stayed", stayDays === null ? "Not recorded" : `${stayDays} Day${stayDays === 1 ? "" : "s"}`],
    ["Reason", exit.reasonForLeaving || "Not recorded"]
  ].forEach(([label, value]) => {
    const item = document.createElement("div");
    const labelElement = document.createElement("span");
    labelElement.textContent = label;
    const valueElement = document.createElement("strong");
    if (label === "Last Room") {
      appendHighlightedText(valueElement, value, tenantSearch.value.trim());
    } else {
      valueElement.textContent = value === "-" || !value ? "Not recorded" : value;
    }
    item.appendChild(labelElement);
    item.appendChild(valueElement);
    details.appendChild(item);
  });
  card.appendChild(details);

  const actions = document.createElement("div");
  actions.className = "vacated-tenant-actions";
  actions.appendChild(createActionButton("View Profile", "small-button view-button", () => openTenantModal(tenant)));
  card.appendChild(actions);
  return card;
}

function renderVacatedTenantArchiveList(tenants, buildingTenants) {
  const visibleTenants = tenants.filter(isTenantArchived);
  tenantTableBody.innerHTML = "";
  if (tenantMobileCards) {
    tenantMobileCards.innerHTML = "";
  }

  if (buildingTenants.length === 0) {
    tenantTableBody.innerHTML = '<tr><td colspan="5" class="empty">No tenants added yet.</td></tr>';
    renderTenantMobileCards([]);
    return;
  }

  if (visibleTenants.length === 0) {
    tenantTableBody.innerHTML = '<tr><td colspan="5" class="empty">No matching vacated tenants found.</td></tr>';
    renderTenantMobileCards([]);
    return;
  }

  const row = document.createElement("tr");
  row.className = "vacated-tenant-list-row";
  const cell = document.createElement("td");
  cell.colSpan = 5;
  const list = document.createElement("div");
  list.className = "vacated-tenant-list";
  visibleTenants.forEach((tenant) => list.appendChild(createVacatedTenantArchiveCard(tenant)));
  cell.appendChild(list);
  row.appendChild(cell);
  tenantTableBody.appendChild(row);

  if (tenantMobileCards) {
    const mobileList = document.createElement("div");
    mobileList.className = "vacated-tenant-list";
    visibleTenants.forEach((tenant) => mobileList.appendChild(createVacatedTenantArchiveCard(tenant)));
    tenantMobileCards.appendChild(mobileList);
  }
}

function renderTenantRows() {
  const searchText = tenantSearch.value.trim();
  const selectedRoom = roomFilter ? roomFilter.value : "";
  const selectedLifecycle = tenantLifecycleFilter?.value || "active";
  const selectedStatus = tenantStatusFilter?.value || "";
  const buildingTenants = allTenants.filter(tenantBelongsToActiveBuilding);
  const lifecycleTenants = buildingTenants.filter((tenant) => {
    if (selectedLifecycle === "all") {
      return true;
    }
    if (selectedLifecycle === "vacated") {
      return isTenantArchived(tenant);
    }
    return !isTenantArchived(tenant);
  });
  const roomTenants = selectedRoom
    ? lifecycleTenants.filter((tenant) => String(tenant.room || "").trim() === selectedRoom)
    : lifecycleTenants;
  const tenants = roomTenants
    .filter((tenant) => {
      if (isTenantArchived(tenant)) {
        return !selectedStatus || selectedStatus === "Vacated";
      }
      const status = getTenantBillingStatus(tenant);
      if (selectedStatus === "Overdue") {
        return isOverdue({ ...tenant, rentStatus: status });
      }
      return !selectedStatus || status === selectedStatus;
    })
    .filter((tenant) => !searchText || tenantMatchesSearch(tenant, searchText));

  if (selectedLifecycle === "vacated") {
    renderVacatedTenantArchiveList(tenants, buildingTenants);
    return;
  }

  if (buildingTenants.length === 0) {
    tenantTableBody.innerHTML = '<tr><td colspan="5" class="empty">No tenants added yet.</td></tr>';
    renderTenantMobileCards([]);
    return;
  }

  if (tenants.length === 0) {
    tenantTableBody.innerHTML = '<tr><td colspan="5" class="empty">No matching tenants found.</td></tr>';
    renderTenantMobileCards([]);
    return;
  }

  tenantTableBody.innerHTML = "";
  renderTenantMobileCards(tenants);

  tenants.forEach((tenant) => {
    const row = document.createElement("tr");
    const displayStatus = isTenantArchived(tenant) ? "Vacated" : getTenantBillingStatus(tenant);
    row.addEventListener("dblclick", (event) => {
      if (event.target.closest(".action-cell")) {
        return;
      }

      openTenantModal(tenant);
    });

    const values = [
      ["Name", tenant.name],
      ["Room", `${tenant.room || "-"} / Bed ${getTenantBed(tenant) || "-"}`],
      ["Rent", formatMoney(getTenantMonthlyRent(tenant))]
    ];
    privateDiagnostics.log("Rent rendered:", getTenantMonthlyRent(tenant));

    if (isOverdue({ ...tenant, rentStatus: displayStatus })) {
      row.classList.add("overdue");
    }

    values.forEach(([label, value]) => {
      const cell = appendTableCell(row, label, "");
      appendHighlightedText(cell, value, label === "Rent" ? "" : searchText);
    });

    const statusCell = document.createElement("td");
    statusCell.dataset.label = "Status";
    const statusBadge = document.createElement("span");
    statusBadge.className = `status-badge ${getStatusBadgeClass(displayStatus)}`;
    statusBadge.textContent = displayStatus;
    statusCell.appendChild(statusBadge);
    row.appendChild(statusCell);

    const actionCell = document.createElement("td");
    actionCell.className = "action-cell";
    actionCell.dataset.label = "Actions";
    actionCell.addEventListener("click", (event) => {
      event.stopPropagation();
    });
    actionCell.addEventListener("dblclick", (event) => {
      event.stopPropagation();
    });

    actionCell.appendChild(createActionButton("Invoices", "small-button invoice-button", () => openInvoiceModal(tenant)));
    if (!isTenantArchived(tenant)) {
      actionCell.appendChild(createActionButton("Mark Paid", "small-button rent-paid-button", () => openTenantPaymentSettlement(tenant)));
    }
    if (!isTenantArchived(tenant) && isElectricityBillingEnabled()) {
      actionCell.appendChild(createActionButton("Electricity", "small-button secondary-action", () => openElectricityModule(tenant)));
    }
    actionCell.appendChild(createTenantActionsDropdown(tenant));
    row.appendChild(actionCell);
    tenantTableBody.appendChild(row);
  });
}

function getFilteredTenantsForReport() {
  const searchText = tenantSearch.value.trim();
  const selectedRoom = roomFilter ? roomFilter.value : "";
  const selectedLifecycle = tenantLifecycleFilter?.value || "active";
  const selectedStatus = tenantStatusFilter?.value || "";
  const buildingTenants = allTenants.filter(tenantBelongsToActiveBuilding);
  const lifecycleTenants = buildingTenants.filter((tenant) => {
    if (selectedLifecycle === "all") {
      return true;
    }
    if (selectedLifecycle === "vacated") {
      return isTenantArchived(tenant);
    }
    return !isTenantArchived(tenant);
  });
  const roomTenants = selectedRoom
    ? lifecycleTenants.filter((tenant) => String(tenant.room || "").trim() === selectedRoom)
    : lifecycleTenants;

  return roomTenants
    .filter((tenant) => {
      if (isTenantArchived(tenant)) {
        return !selectedStatus || selectedStatus === "Vacated";
      }
      const status = getTenantBillingStatus(tenant);
      if (selectedStatus === "Overdue") {
        return isOverdue({ ...tenant, rentStatus: status });
      }
      return !selectedStatus || status === selectedStatus;
    })
    .filter((tenant) => !searchText || tenantMatchesSearch(tenant, searchText));
}

function getTenantDisplayFields(tenant) {
  const rentStatus = isTenantArchived(tenant) ? "Vacated" : getTenantBillingStatus(tenant);

  return {
    name: showValue(tenant.name),
    phone: showValue(tenant.phone),
    room: showValue(tenant.room),
    bed: getTenantBed(tenant) || "-",
    rent: formatMoney(getTenantMonthlyRent(tenant)),
    rentStatus
  };
}

function getTenantBillingStatus(tenant) {
  const latestInvoice = getLatestTenantInvoice(tenant.id);

  if (latestInvoice) {
    return getInvoiceStatus(latestInvoice);
  }

  return "Awaiting Invoice";
}

function getLatestTenantInvoice(tenantId) {
  return allInvoices
    .filter((invoice) => invoice.tenantId === tenantId)
    .slice()
    .sort((a, b) => {
      const monthCompare = String(b.billingMonth || "").localeCompare(String(a.billingMonth || ""));

      if (monthCompare !== 0) {
        return monthCompare;
      }

      return String(b.createdAt || b.id || "").localeCompare(String(a.createdAt || a.id || ""));
    })[0] || null;
}

function getStatusBadgeClass(status) {
  if (status === "Paid") {
    return "status-paid";
  }

  if (status === "Partial") {
    return "status-partial";
  }

  if (status === "Awaiting Invoice") {
    return "status-awaiting";
  }

  if (status === "Vacated") {
    return "status-vacated";
  }

  return "status-pending";
}

function renderTenantMobileCards(tenants) {
  if (!tenantMobileCards) {
    return;
  }

  tenantMobileCards.innerHTML = "";
  tenantMobileCards.dataset.rendered = "true";
  tenantMobileCards.dataset.cardCount = String(tenants.length);

  if (tenants.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty tenant-card-empty";
    emptyMessage.textContent = allTenants.length === 0 ? "No tenants added yet." : "No matching tenants found.";
    tenantMobileCards.appendChild(emptyMessage);
    return;
  }

  tenants.forEach((tenant) => {
    const tenantSummary = getTenantDisplayFields(tenant);
    const { rentStatus } = tenantSummary;
    const card = document.createElement("article");
    card.className = "tenant-mobile-card";

    if (isOverdue({ ...tenant, rentStatus })) {
      card.classList.add("overdue-card");
    }

    card.addEventListener("click", (event) => {
      if (event.target.closest(".tenant-card-actions")) {
        return;
      }

      openTenantModal(tenant);
    });

    const main = document.createElement("div");
    main.className = "tenant-card-main";

    const identity = document.createElement("div");
    identity.className = "tenant-card-identity";

    const nameElement = document.createElement("strong");
    nameElement.className = "tenant-card-name";
    appendHighlightedText(nameElement, tenantSummary.name, tenantSearch.value.trim());

    const phoneElement = document.createElement("span");
    phoneElement.className = "tenant-card-phone";
    appendHighlightedText(phoneElement, tenantSummary.phone, tenantSearch.value.trim());

    identity.appendChild(nameElement);
    identity.appendChild(phoneElement);

    const summary = document.createElement("div");
    summary.className = "tenant-card-summary";

    const roomElement = document.createElement("span");
    roomElement.className = "tenant-card-room";
    appendHighlightedText(roomElement, `Room ${tenantSummary.room} · Bed ${tenantSummary.bed}`, tenantSearch.value.trim());

    const rentElement = document.createElement("strong");
    rentElement.className = "tenant-card-rent";
    rentElement.textContent = tenantSummary.rent;

    const statusElement = document.createElement("span");
    statusElement.className = `tenant-card-status ${getStatusBadgeClass(rentStatus)}`;
    statusElement.textContent = rentStatus;

    summary.appendChild(roomElement);
    summary.appendChild(rentElement);
    summary.appendChild(statusElement);

    main.appendChild(identity);
    main.appendChild(summary);

    const actions = document.createElement("div");
    actions.className = "tenant-card-actions";
    actions.addEventListener("click", (event) => event.stopPropagation());
    actions.addEventListener("dblclick", (event) => event.stopPropagation());

    actions.appendChild(createActionButton("Invoices", "small-button invoice-button", () => openInvoiceModal(tenant)));
    if (!isTenantArchived(tenant)) {
      actions.appendChild(createActionButton("Mark Paid", "small-button rent-paid-button", () => openTenantPaymentSettlement(tenant)));
    }
    if (!isTenantArchived(tenant) && isElectricityBillingEnabled()) {
      actions.appendChild(createActionButton("Electricity", "small-button secondary-action", () => openElectricityModule(tenant)));
    }
    actions.appendChild(createTenantActionsDropdown(tenant));

    card.appendChild(main);
    card.appendChild(actions);
    tenantMobileCards.appendChild(card);
  });

  assertTenantListIsCompact();
}

function assertTenantListIsCompact() {
  tenantMobileCards.querySelectorAll(".modal-info-grid, .modal-info-item, .modal-card, .history-item").forEach((node) => {
    node.remove();
  });
}

function createActionButton(text, className, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = text;
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    onClick();
  });
  button.addEventListener("dblclick", (event) => {
    event.stopPropagation();
  });
  return button;
}

function createNotesActionButton(record, onClick, className = "small-button notes-button") {
  const count = getNoteCount(record);
  const button = createActionButton("", className, onClick);
  button.classList.toggle("has-notes", count > 0);

  const label = document.createElement("span");
  label.textContent = "Notes";
  button.appendChild(label);

  if (count > 0) {
    const badge = document.createElement("span");
    badge.className = "note-count-badge";
    badge.textContent = count;
    button.appendChild(badge);
  }

  button.setAttribute("aria-label", count > 0 ? `Notes (${count})` : "Notes");
  return button;
}

function createWhatsAppReminderButton(text, tenant, reminderType) {
  const button = createActionButton(text, "small-button whatsapp-button", () => {
    openWhatsAppReminder(tenant, reminderType);
  });

  button.setAttribute("title", `${text} on WhatsApp`);
  button.setAttribute("aria-label", `${text} for ${tenant.name || "tenant"} on WhatsApp`);
  return button;
}

function getLatestInvoiceForTenant(tenant) {
  return getTenantInvoices(tenant.id)[0] || null;
}

function openTenantPaymentSettlement(tenant) {
  const invoice = getLatestInvoiceForTenant(tenant);
  if (!invoice) {
    showInvoiceFeedback("Generate an invoice before recording payment.", "error");
    openInvoiceModal(tenant);
    return;
  }

  openPaymentSettlement(invoice, "full");
}

function updateVacateSettlementPreview() {
  const tenant = allTenants.find(item => item.id === activeVacateTenantId);
  if (!tenant) return;
  const invoicePaise = getTenantInvoices(tenant.id).reduce((sum, invoice) =>
    sum + Math.round(getInvoiceRemaining(invoice) * 100), 0);
  const otherPaise = Math.round(Number(vacateOtherCharges.value || 0) * 100);
  vacatePendingRent.textContent = formatMoney(invoicePaise / 100);
  vacateFinalSettlement.textContent = formatMoney((invoicePaise + otherPaise) / 100);
}

function openVacateTenantModal(tenant) {
  if (!vacateTenantModal || !vacateTenantForm) {
    return;
  }

  activeVacateTenantId = tenant.id;
  vacateTenantForm.reset();
  if (vacateDate) {
    vacateDate.value = getTodayInputDate();
  }
  if (vacateOtherCharges) {
    vacateOtherCharges.value = "0";
  }
  if (vacateReason) {
    vacateReason.value = tenant.reasonForLeaving || tenant.exitDetails?.reasonForLeaving || "";
  }
  if (vacateExitRemarks) {
    vacateExitRemarks.value = tenant.exitRemarks || tenant.exitDetails?.exitRemarks || "";
  }
  if (vacateFinalExitNote) {
    vacateFinalExitNote.value = tenant.finalExitNote || tenant.exitDetails?.finalExitNote || "";
  }
  if (vacateTenantMessage) {
    vacateTenantMessage.textContent = "";
    vacateTenantMessage.className = "message";
  }

  renderInfoGrid(vacateTenantInfo, [
    ["Tenant Name", tenant.name],
    ["Room Number", tenant.room],
    ["Assigned Bed", getTenantBed(tenant) || "-"],
    ["Move-In Date", formatDate(tenant.joiningDate) || "-"],
    ["Vacate Date", vacateDate?.value || "-"]
  ]);
  updateVacateSettlementPreview();
  vacateTenantModal.classList.add("open");
  vacateTenantModal.setAttribute("aria-hidden", "false");
}

function closeVacateModal() {
  activeVacateTenantId = null;
  vacateTenantModal?.classList.remove("open");
  vacateTenantModal?.setAttribute("aria-hidden", "true");
}

async function submitVacateTenant(event) {
  event.preventDefault();
  const tenant = allTenants.find((item) => item.id === activeVacateTenantId);
  if (!tenant) {
    return;
  }

  const payload = {
    vacateDate: vacateDate?.value || getTodayInputDate(),
    reasonForLeaving: vacateReason?.value || "",
    exitRemarks: vacateExitRemarks?.value.trim() || "",
    otherCharges: vacateOtherCharges.value || "0",
    finalExitNote: vacateFinalExitNote?.value.trim() || ""
  };

  try {
    const result = await fetchJson(withBuilding(`/api/tenants/${tenant.id}/vacate`), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    showMessage(`${result.tenant?.name || tenant.name} vacated successfully.`, "success");
    closeVacateModal();
    await refreshPage();
  } catch (error) {
    if (vacateTenantMessage) {
      vacateTenantMessage.textContent = error.message || "Could not vacate tenant.";
      vacateTenantMessage.className = "message error";
    }
  }
}

function createTenantActionsDropdown(tenant) {
  const dropdown = document.createElement("details");
  dropdown.className = "action-dropdown";
  dropdown.addEventListener("click", (event) => event.stopPropagation());
  dropdown.addEventListener("dblclick", (event) => event.stopPropagation());

  const summary = document.createElement("summary");
  summary.className = "small-button action-dropdown-toggle";
  summary.textContent = "Actions v";
  dropdown.appendChild(summary);

  const menu = document.createElement("div");
  menu.className = "action-dropdown-menu";

  const addItem = (text, className, onClick) => {
    const button = createActionButton(text, `dropdown-item ${className}`, () => {
      onClick();
      dropdown.removeAttribute("open");
    });
    menu.appendChild(button);
  };

  if (!isTenantArchived(tenant)) {
    addItem("Rent Reminder", "whatsapp-button", () => openWhatsAppReminder(tenant, "rent"));
    if (isElectricityBillingEnabled()) {
      addItem("Electricity Reminder", "whatsapp-button", () => openWhatsAppReminder(tenant, "electricity"));
    }
  }
  menu.appendChild(createNotesActionButton(tenant, () => {
    openNotesModal("tenant", tenant.id);
    dropdown.removeAttribute("open");
  }, "dropdown-item notes-button"));
  if (isTenantArchived(tenant)) {
    addItem("View Profile", "view-button", () => openTenantModal(tenant));
  } else {
    addItem("Vacate Tenant", "delete-button", () => openVacateTenantModal(tenant));
    addItem("Edit", "edit-button", () => startEditTenant(tenant));
    addItem("Archive", "delete-button", () => deleteTenant(tenant.id));
  }

  dropdown.appendChild(menu);
  return dropdown;
}

function getInvoiceStatus(invoice) {
  const paid = Number(invoice.paidAmount || 0);
  const remaining = getInvoiceRemaining(invoice);

  if (remaining === 0) {
    return "Paid";
  }

  if (paid > 0 && remaining > 0) {
    return "Partial";
  }

  return "Unpaid";
}

function getInvoiceTotal(invoice) {
  return Number(invoice.totalAmount ?? invoice.totalPayable ?? 0);
}

function getInvoiceAdjustment(invoice) {
  return Number(invoice.adjustmentAmount || 0);
}

function getInvoiceRemaining(invoice) {
  if (invoice.remainingAmount !== undefined && invoice.remainingAmount !== null && invoice.remainingAmount !== "") {
    return Math.max(Number(invoice.remainingAmount) || 0, 0);
  }

  return Math.max(getInvoiceTotal(invoice) - Number(invoice.paidAmount || 0), 0);
}

function getInvoiceMonthLabel(invoice) {
  if (invoice.type === "exit-charge") return "Exit Charges";
  if (invoice.type === "electricity-correction") return `Electricity Correction (${formatMonthLabel(invoice.calculationMonth)})`;
  const billingMonth = invoice.billingMonth || "";
  const [year, month] = billingMonth.split("-").map(Number);

  if (!year || !month) {
    return "Monthly Invoice";
  }

  return new Intl.DateTimeFormat("en-IN", {
    month: "long",
    year: "numeric"
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

function createInvoiceStatusBadge(invoice) {
  const status = getInvoiceStatus(invoice);
  const badge = document.createElement("span");
  badge.className = `invoice-status-badge invoice-status-${status.toLowerCase()}`;
  badge.textContent = status;
  return badge;
}

function getInvoiceReminderMessage(invoice) {
  const monthLabel = getInvoiceMonthLabel(invoice);
  const status = getInvoiceStatus(invoice);
  const amountLines = [
    `Rent: Rs. ${Number(invoice.rentAmount || 0).toLocaleString("en-IN")}`
  ];

  if (isElectricityBillingEnabled() || Number(invoice.electricityBill || 0) > 0) {
    amountLines.push(`Electricity: Rs. ${Number(invoice.electricityBill || 0).toLocaleString("en-IN")}`);
  }

  if (Number(invoice.previousDue || 0) > 0) {
    amountLines.push(`Other Charges: Rs. ${Number(invoice.previousDue || 0).toLocaleString("en-IN")}`);
  }

  if (getInvoiceAdjustment(invoice) !== 0) {
    amountLines.push(`Adjustments: Rs. ${getInvoiceAdjustment(invoice).toLocaleString("en-IN")}`);
  }

  if (status === "Paid") {
    return `Hello ${invoice.tenantName || "Tenant"},

Your payment for ${monthLabel} has been received successfully.

Thank you.`;
  }

  return `Hello ${invoice.tenantName || "Tenant"},

Your PG invoice for ${monthLabel} is ready.

${amountLines.join("\n")}

Total Amount: Rs. ${getInvoiceTotal(invoice).toLocaleString("en-IN")}
Paid Amount: Rs. ${Number(invoice.paidAmount || 0).toLocaleString("en-IN")}
Remaining Amount: Rs. ${getInvoiceRemaining(invoice).toLocaleString("en-IN")}

Please clear payment before ${formatDate(invoice.dueDate)}.

Thank you.`;
}

function canSendInvoice(invoice) {
  if (dashboardSettings.invoiceReminderEnabled === false || !getTenantInvoiceReminderEnabled(invoice)) {
    return false;
  }

  const reminderSettings = getInvoiceReminderSettings();
  const status = getInvoiceStatus(invoice);
  if (reminderSettings.audience === "pending") {
    return status === "Unpaid";
  }
  if (reminderSettings.audience === "partial") {
    return status === "Partial";
  }

  return true;
}

function openWhatsAppInvoice(invoice) {
  if (!canSendInvoice(invoice)) {
    alert("Invoice reminders are disabled for this tenant or globally in settings.");
    return;
  }

  const phone = formatWhatsAppPhone(invoice.phone);
  if (!phone) {
    alert("Phone number is missing for this tenant.");
    return;
  }

  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(getInvoiceReminderMessage(invoice))}`, "_blank", "noopener");
}

function getTenantInvoiceReminderEnabled(invoice) {
  return Boolean(invoice && invoice.tenantId);
}

function createInvoiceCard(invoice) {
  const card = document.createElement("article");
  card.className = "invoice-card";

  const details = document.createElement("div");
  details.className = "invoice-card-details";

  const title = document.createElement("strong");
  title.textContent = `${getInvoiceMonthLabel(invoice)} Invoice`;

  const tenantLine = document.createElement("span");
  tenantLine.textContent = `${invoice.tenantName || "Tenant"} - Room ${showValue(invoice.room)}`;

  const meta = document.createElement("span");
  meta.textContent = `Due ${formatDate(invoice.dueDate)}${invoice.paymentDate ? ` - Paid ${formatDate(invoice.paymentDate)}` : ""}`;

  const amounts = document.createElement("span");
  const invoiceParts = [`Rent ${formatMoney(invoice.rentAmount || 0)}`];
  if (isElectricityBillingEnabled() || Number(invoice.electricityBill || 0) > 0) {
    if (Number(invoice.commonMeterShare || 0) > 0 || invoice.roomElectricity !== undefined) {
      invoiceParts.push(`Room Electricity ${formatMoney(invoice.roomElectricity || 0)}`);
      invoiceParts.push(`Common Meter ${formatMoney(invoice.commonMeterShare || 0)}`);
    } else {
      invoiceParts.push(`Electricity ${formatMoney(invoice.electricityBill || 0)}`);
    }
  }
  if (Number(invoice.previousDue || 0) > 0) {
    invoiceParts.push(`Other Charges ${formatMoney(invoice.previousDue || 0)}`);
  }
  if (getInvoiceAdjustment(invoice) !== 0) {
    invoiceParts.push(`Adjustments ${formatMoney(getInvoiceAdjustment(invoice))}`);
  }
  amounts.textContent = invoiceParts.join(" + ");

  const total = document.createElement("strong");
  total.className = "invoice-total";
  total.textContent = `Total ${formatMoney(getInvoiceTotal(invoice))} - Paid ${formatMoney(invoice.paidAmount || 0)} - Remaining ${formatMoney(getInvoiceRemaining(invoice))}`;

  details.appendChild(title);
  details.appendChild(tenantLine);
  details.appendChild(createInvoiceStatusBadge(invoice));
  details.appendChild(meta);
  details.appendChild(amounts);
  details.appendChild(total);

  const actions = createInvoiceActions(invoice);
  card.appendChild(details);
  card.appendChild(actions);
  return card;
}

function createCurrentInvoiceView(invoice) {
  const wrapper = document.createElement("article");
  wrapper.className = "current-invoice-card";

  const header = document.createElement("div");
  header.className = "current-invoice-header";

  const title = document.createElement("h3");
  title.textContent = `${getInvoiceMonthLabel(invoice)} Invoice`;

  header.appendChild(title);
  header.appendChild(createInvoiceStatusBadge(invoice));

  const detailGrid = document.createElement("div");
  detailGrid.className = "current-invoice-grid";

  const detailItems = [
    ["Room Number", showValue(invoice.room)],
    ["Rent Amount", formatMoney(invoice.rentAmount || 0)],
    ["Room Electricity", formatMoney(invoice.roomElectricity ?? invoice.electricityBill ?? 0)],
    ["Common Meter Share", formatMoney(invoice.commonMeterShare || 0)],
    ["Total Electricity", formatMoney(invoice.finalElectricity ?? invoice.electricityBill ?? 0)],
    ["Calculation Month", showValue(invoice.calculationMonth || invoice.billingMonth)],
    ["Other Charges", formatMoney(invoice.previousDue || 0)],
    ["Adjustments", formatMoney(getInvoiceAdjustment(invoice))],
    ["Due Date", formatDate(invoice.dueDate)],
    ["Payment Date", invoice.paymentDate ? formatDate(invoice.paymentDate) : "-"]
  ];

  detailItems.forEach(([label, value]) => {
    const item = document.createElement("div");
    const labelElement = document.createElement("span");
    const valueElement = document.createElement("strong");
    labelElement.textContent = label;
    valueElement.textContent = value;
    item.appendChild(labelElement);
    item.appendChild(valueElement);
    detailGrid.appendChild(item);
  });

  const summary = document.createElement("div");
  summary.className = "invoice-payment-summary";

  [
    ["Total Amount", formatMoney(getInvoiceTotal(invoice)), "summary-total"],
    ["Paid Amount", formatMoney(invoice.paidAmount || 0), ""],
    ["Remaining", formatMoney(getInvoiceRemaining(invoice)), ""]
  ].forEach(([label, value, className]) => {
    const row = document.createElement("div");
    if (className) {
      row.className = className;
    }
    const labelElement = document.createElement("span");
    const valueElement = document.createElement("strong");
    labelElement.textContent = label;
    valueElement.textContent = value;
    row.appendChild(labelElement);
    row.appendChild(valueElement);
    summary.appendChild(row);
  });

  const actions = createInvoiceActions(invoice);

  wrapper.appendChild(header);
  wrapper.appendChild(detailGrid);
  wrapper.appendChild(summary);
  wrapper.appendChild(createPaymentHistoryTable(invoice));
  wrapper.appendChild(actions);
  return wrapper;
}

function createInvoiceActions(invoice) {
  const actions = document.createElement("div");
  actions.className = "invoice-actions";

  const createInvoiceActionButton = (text, className, action) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = text;
    button.dataset.invoiceAction = action;
    button.dataset.invoiceId = invoice.id;
    return button;
  };

  const sendButton = createInvoiceActionButton("Send Invoice", "small-button whatsapp-button invoice-send-button", "send");
  sendButton.disabled = !canSendInvoice(invoice);
  sendButton.title = canSendInvoice(invoice)
    ? "Send invoice on WhatsApp"
    : "Invoice reminders are disabled in settings or for this tenant";

  const recordButton = createInvoiceActionButton("Record Payment", "small-button secondary-action record-payment-btn", "record");
  recordButton.disabled = getInvoiceStatus(invoice) === "Paid";

  const paidButton = createInvoiceActionButton("Mark Paid", "small-button rent-paid-button mark-paid-btn", "paid");
  paidButton.disabled = getInvoiceStatus(invoice) === "Paid";

  actions.appendChild(sendButton);
  actions.appendChild(recordButton);
  actions.appendChild(paidButton);
  return actions;
}

function getPaymentTransactionStatus(payment) {
  if (!payment) {
    return "Completed";
  }

  return payment.status || "Completed";
}

function getPaymentStatusClass(payment) {
  const status = getPaymentTransactionStatus(payment).toLowerCase();
  if (status === "reversed") {
    return "payment-status-reversed";
  }
  if (status === "partial") {
    return "payment-status-partial";
  }
  return "payment-status-completed";
}

function formatPaymentType(payment) {
  if (payment.nonCash) return payment.type === "reversal" ? "Deposit Offset Reversal" : "Deposit Offset";
  const type = payment.type;
  if (type === "custom" && Number(payment.amount || 0) > 0) {
    return Number(payment.adjustmentAmount || 0) === 0 ? "Partial Payment" : "Payment + Adjustment";
  }
  const labels = {
    full: "Full Payment",
    electricity: "Electricity Only",
    rent: "Rent Only",
    partial: "Partial Payment",
    custom: "Custom Adjustment",
    reversal: "Reversal"
  };

  return labels[type] || showValue(type);
}

function createPaymentHistoryTable(invoice) {
  const section = document.createElement("section");
  section.className = "payment-history-section";
  privateDiagnostics.log("[payment-history] rendering", {
    invoiceId: invoice.id,
    paymentCount: Array.isArray(invoice.payments) ? invoice.payments.length : 0
  });

  const title = document.createElement("h4");
  title.textContent = "Payment History";
  section.appendChild(title);

  const payments = Array.isArray(invoice.payments) ? invoice.payments.slice().reverse() : [];
  if (payments.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No payment transactions yet.";
    section.appendChild(empty);
    return section;
  }

  const tableWrapper = document.createElement("div");
  tableWrapper.className = "payment-history-table-wrap";

  const table = document.createElement("table");
  table.className = "payment-history-table";

  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");
  ["Date", "Type", "Amount", "Status", "Action"].forEach((label) => {
    const th = document.createElement("th");
    th.textContent = label;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  payments.forEach((payment) => {
    const row = document.createElement("tr");
    const status = getPaymentTransactionStatus(payment);
    const amount = Number(payment.amount || 0);

    [
      formatDate(payment.date),
      `${formatPaymentType(payment)} · ${payment.paymentMode || "Mode not recorded"}`,
      formatMoney(amount),
      status
    ].forEach((value, index) => {
      const cell = document.createElement("td");
      if (index === 3) {
        const badge = document.createElement("span");
        badge.className = `payment-status-badge ${getPaymentStatusClass(payment)}`;
        badge.textContent = value;
        cell.appendChild(badge);
      } else {
        cell.textContent = value;
      }
      row.appendChild(cell);
    });

    const actionCell = document.createElement("td");
    const canReverse = !payment.nonCash && status !== "Reversed" && payment.type !== "reversal" &&
      (amount > 0 || Number(payment.adjustmentAmount || 0) !== 0);
    if (canReverse) {
      const reverseButton = document.createElement("button");
      reverseButton.type = "button";
      reverseButton.className = "small-button delete-button reverse-payment-btn";
      reverseButton.textContent = "Undo Payment";
      reverseButton.dataset.invoiceId = String(invoice.id || "");
      reverseButton.dataset.paymentId = String(payment.id || "");
      reverseButton.setAttribute("aria-label", `Undo ${formatPaymentType(payment)}`);
      privateDiagnostics.log("[payment-history] undo button created", {
        invoiceId: reverseButton.dataset.invoiceId,
        paymentId: reverseButton.dataset.paymentId,
        status,
        amount
      });
      actionCell.appendChild(reverseButton);
    } else {
      actionCell.textContent = "-";
    }
    row.appendChild(actionCell);
    tbody.appendChild(row);
  });

  table.appendChild(tbody);
  tableWrapper.appendChild(table);
  section.appendChild(tableWrapper);
  return section;
}

function renderSettlementSummary(invoice) {
  if (!paymentSettlementSummary) {
    return;
  }

  paymentSettlementSummary.innerHTML = "";
  [
    ["Rent Amount", formatMoney(invoice.rentAmount || 0)],
    ["Room Electricity", formatMoney(invoice.roomElectricity ?? invoice.electricityBill ?? 0)],
    ["Common Meter Share", formatMoney(invoice.commonMeterShare || 0)],
    ["Total Electricity", formatMoney(invoice.finalElectricity ?? invoice.electricityBill ?? 0)],
    ["Other Charges", formatMoney(invoice.previousDue || 0)],
    ["Adjustments", formatMoney(getInvoiceAdjustment(invoice))],
    ["Total Amount", formatMoney(getInvoiceTotal(invoice))],
    ["Paid Amount", formatMoney(invoice.paidAmount || 0)],
    ["Remaining", formatMoney(getInvoiceRemaining(invoice))]
  ].forEach(([label, value]) => {
    const row = document.createElement("div");
    const labelElement = document.createElement("span");
    const valueElement = document.createElement("strong");
    labelElement.textContent = label;
    valueElement.textContent = value;
    row.appendChild(labelElement);
    row.appendChild(valueElement);
    paymentSettlementSummary.appendChild(row);
  });
}

function updateSettlementFields() {
  const invoice = getInvoiceById(activeSettlementInvoiceId);
  if (!invoice || !settlementAmount || !settlementAdjustment) {
    return;
  }

  const selectedTypeInput = paymentSettlementForm?.querySelector('input[name="settlementType"]:checked');
  const type = selectedTypeInput ? selectedTypeInput.value : "full";
  const showAmount = type === "partial" || type === "custom";
  const showCustom = type === "custom";
  settlementAmountGroup?.classList.toggle("hidden", !showAmount);
  settlementAdjustmentGroup?.classList.toggle("hidden", !showCustom);
  settlementNotesGroup?.classList.toggle("hidden", !showCustom);
  settlementAmount.readOnly = !showAmount;
  settlementAdjustment.disabled = !showCustom;
}

function openPaymentSettlement(invoiceOrId, preferredType = "full") {
  const invoice = resolveInvoice(invoiceOrId);
  if (!invoice) {
    showInvoiceFeedback("Invoice not found.", "error");
    return;
  }

  activeSettlementInvoiceId = invoice.id;
  settlementAmount.value = "";
  settlementAdjustment.value = "";
  renderSettlementSummary(invoice);
  const preferredInput = paymentSettlementForm?.querySelector(`input[name="settlementType"][value="${preferredType}"]`);
  if (preferredInput) {
    preferredInput.checked = true;
  }
  settlementNotes.value = "";
  document.getElementById("settlementPaymentMode").value = "";
  settlementMessage.textContent = "";
  settlementMessage.className = "message";
  updateSettlementFields();
  paymentSettlementModal.classList.add("open");
  paymentSettlementModal.setAttribute("aria-hidden", "false");
}

function closePaymentSettlement() {
  paymentSettlementModal?.classList.remove("open");
  paymentSettlementModal?.setAttribute("aria-hidden", "true");
  activeSettlementInvoiceId = null;
}

function createInvoiceHistoryEntry(invoice) {
  const item = document.createElement("article");
  item.className = "invoice-history-entry";

  const header = document.createElement("div");
  header.className = "invoice-history-header";

  const title = document.createElement("strong");
  title.textContent = getInvoiceMonthLabel(invoice);

  header.appendChild(title);
  header.appendChild(createInvoiceStatusBadge(invoice));

  const grid = document.createElement("div");
  grid.className = "invoice-history-grid";

  [
    ["Rent", formatMoney(invoice.rentAmount || 0)],
    ["Room Electricity", formatMoney(invoice.roomElectricity ?? invoice.electricityBill ?? 0)],
    ["Common Meter", formatMoney(invoice.commonMeterShare || 0)],
    ["Total Electricity", formatMoney(invoice.finalElectricity ?? invoice.electricityBill ?? 0)],
    ["Other Charges", formatMoney(invoice.previousDue || 0)],
    ["Adjustments", formatMoney(getInvoiceAdjustment(invoice))],
    ["Total", formatMoney(getInvoiceTotal(invoice))],
    ["Paid", formatMoney(invoice.paidAmount || 0)],
    ["Remaining", formatMoney(getInvoiceRemaining(invoice))],
    ["Payment Date", invoice.paymentDate ? formatDate(invoice.paymentDate) : "-"]
  ].forEach(([label, value]) => {
    const detail = document.createElement("div");
    const labelElement = document.createElement("span");
    const valueElement = document.createElement("strong");
    labelElement.textContent = label;
    valueElement.textContent = value;
    detail.appendChild(labelElement);
    detail.appendChild(valueElement);
    grid.appendChild(detail);
  });

  item.appendChild(header);
  item.appendChild(grid);
  return item;
}

function getTenantInvoices(tenantId) {
  return allInvoices
    .filter((invoice) => invoice.tenantId === tenantId)
    .slice()
    .sort((a, b) => String(b.billingMonth || "").localeCompare(String(a.billingMonth || "")));
}

function getCurrentInvoiceMonth() {
  return new Date().toISOString().slice(0, 7);
}

function invoiceMatchesActiveFilters(invoice) {
  const selectedStatus = invoiceStatusFilter?.value || "";
  const selectedMonth = invoiceMonthFilter?.value || "";
  const status = getInvoiceStatus(invoice);

  if (selectedStatus && status !== selectedStatus) {
    return false;
  }

  if (selectedMonth === "current" && invoice.billingMonth !== getCurrentInvoiceMonth()) {
    return false;
  }

  return true;
}

function getInvoiceById(invoiceId) {
  return allInvoices.find((invoice) => invoice.id === invoiceId) || null;
}

function resolveInvoice(invoiceOrId) {
  if (typeof invoiceOrId === "string") {
    return getInvoiceById(invoiceOrId);
  }

  return invoiceOrId || null;
}

function renderInvoiceModal() {
  if (!currentInvoiceContent || !tenantInvoiceModalList || !activeInvoiceTenantId) {
    return;
  }

  currentInvoiceContent.innerHTML = "";
  tenantInvoiceModalList.innerHTML = "";
  const tenant = allTenants.find((item) => item.id === activeInvoiceTenantId);
  const allTenantInvoices = getTenantInvoices(activeInvoiceTenantId);
  const tenantInvoices = allTenantInvoices.filter(invoiceMatchesActiveFilters);

  if (invoiceModalTitle) {
    invoiceModalTitle.textContent = tenant ? `${tenant.name || "Tenant"} Invoices` : "Tenant Invoices";
  }

  if (allTenantInvoices.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No invoices generated for this tenant yet.";
    currentInvoiceContent.appendChild(empty.cloneNode(true));
    tenantInvoiceModalList.appendChild(empty);
    return;
  }

  if (tenantInvoices.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No invoices match the selected filters.";
    currentInvoiceContent.appendChild(empty.cloneNode(true));
    tenantInvoiceModalList.appendChild(empty);
    return;
  }

  const [currentInvoice, ...historyInvoices] = tenantInvoices;
  currentInvoiceContent.appendChild(createCurrentInvoiceView(currentInvoice));

  if (historyInvoices.length === 0) {
    const emptyHistory = document.createElement("p");
    emptyHistory.className = "empty";
    emptyHistory.textContent = "No previous invoices for this tenant yet.";
    tenantInvoiceModalList.appendChild(emptyHistory);
    return;
  }

  historyInvoices.forEach((invoice) => tenantInvoiceModalList.appendChild(createInvoiceHistoryEntry(invoice)));
}

function resetInvoiceModalFilters() {
  if (invoiceStatusFilter) {
    invoiceStatusFilter.value = "";
  }
  if (invoiceMonthFilter) {
    invoiceMonthFilter.value = "";
  }
  renderInvoiceModal();
}

function switchInvoiceTab(tabName) {
  const showCurrent = tabName === "current";

  currentInvoiceTabButton?.classList.toggle("active", showCurrent);
  invoiceHistoryTabButton?.classList.toggle("active", !showCurrent);
  currentInvoicePanel?.classList.toggle("active", showCurrent);
  invoiceHistoryPanel?.classList.toggle("active", !showCurrent);
}

function openInvoiceModal(tenant) {
  activeInvoiceTenantId = tenant.id;
  if (invoiceStatusFilter) {
    invoiceStatusFilter.value = "";
  }
  if (invoiceMonthFilter) {
    invoiceMonthFilter.value = "";
  }
  if (tenantInvoiceModalMessage) {
    tenantInvoiceModalMessage.textContent = "";
    tenantInvoiceModalMessage.className = "message";
  }
  switchInvoiceTab("current");
  renderInvoiceModal();
  if (invoiceModal) {
    invoiceModal.classList.add("open");
    invoiceModal.setAttribute("aria-hidden", "false");
  }
}

function closeInvoices() {
  if (invoiceModal) {
    invoiceModal.classList.remove("open");
    invoiceModal.setAttribute("aria-hidden", "true");
  }
  activeInvoiceTenantId = null;
}

async function loadInvoices() {
  const result = await fetchJson(withBuilding(`/api/invoices?ts=${Date.now()}`));
  allInvoices = Array.isArray(result.invoices) ? result.invoices : [];
  if (tenantTableBody) {
    renderTenantRows();
  }
  const activeTenant = getActiveModalTenant();
  if (activeTenant) {
    renderTenantInvoiceHistory(activeTenant);
  }
  renderInvoiceModal();
}

async function markInvoicePaid(invoiceOrId) {
  const invoice = resolveInvoice(invoiceOrId);

  if (!invoice || !invoice.id) {
    showInvoiceFeedback("Invoice not found.", "error");
    privateDiagnostics.log("Mark Paid invoice missing", invoiceOrId);
    return;
  }

  if (processingInvoicePayments.has(invoice.id)) {
    return;
  }

  processingInvoicePayments.add(invoice.id);

  try {
    showInvoiceFeedback("Marking invoice as paid...");
    privateDiagnostics.log("Calling payment API");
    privateDiagnostics.log(invoice.id);
    const result = await fetchSettlement(withBuilding(`/api/invoices/${encodeURIComponent(invoice.id)}/pay`), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({})
    });
    privateDiagnostics.log("Payment API response", result);

    if (result.invoice) {
      const invoiceIndex = allInvoices.findIndex((item) => item.id === result.invoice.id);
      if (invoiceIndex !== -1) {
        allInvoices[invoiceIndex] = result.invoice;
      }
    }

    if (result.tenant) {
      const tenantIndex = allTenants.findIndex((tenant) => tenant.id === result.tenant.id);
      if (tenantIndex !== -1) {
        allTenants[tenantIndex] = result.tenant;
      }
    }

    renderInvoiceModal();
    renderTenantRows();
    showInvoiceFeedback("Invoice marked as paid.", "success");
    await refreshPage();
    if (result.tenant && activeModalTenantId === result.tenant.id) {
      renderTenantProfile(result.tenant);
    }
  } catch (error) {
    showInvoiceFeedback(error.message || "Could not mark invoice paid.", "error");
  } finally {
    processingInvoicePayments.delete(invoice.id);
  }
}

async function recordInvoicePayment(invoiceOrId) {
  const invoice = resolveInvoice(invoiceOrId);

  if (!invoice || !invoice.id) {
    showInvoiceFeedback("Invoice not found.", "error");
    return;
  }

  const remainingAmount = getInvoiceRemaining(invoice);
  const value = prompt(`Enter payment amount. Remaining: ${formatMoney(remainingAmount)}`);
  const amount = value?.trim();

  if (value === null) {
    return;
  }

  if (!/^\d+(?:\.\d{1,2})?$/.test(amount || "") || Number(amount) <= 0) {
    alert("Please enter a valid payment amount.");
    return;
  }

  privateDiagnostics.log("paymentAmount", amount);

  try {
    const result = await fetchSettlement(withBuilding(`/api/invoices/${encodeURIComponent(invoice.id)}/pay`), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount })
    });

    if (result.invoice) {
      const invoiceIndex = allInvoices.findIndex((item) => item.id === result.invoice.id);
      if (invoiceIndex !== -1) {
        allInvoices[invoiceIndex] = result.invoice;
      }
    }

    if (result.tenant) {
      const tenantIndex = allTenants.findIndex((tenant) => tenant.id === result.tenant.id);
      if (tenantIndex !== -1) {
        allTenants[tenantIndex] = result.tenant;
      }
    }

    renderInvoiceModal();
    renderTenantRows();
    showInvoiceFeedback("Payment recorded.", "success");
    await refreshPage();
    if (result.tenant && activeModalTenantId === result.tenant.id) {
      renderTenantProfile(result.tenant);
    }
  } catch (error) {
    showInvoiceFeedback(error.message || "Could not record payment.", "error");
  }
}

async function reverseInvoicePayment(invoiceId, paymentId) {
  privateDiagnostics.log("[undo-payment] handler called", { invoiceId, paymentId });
  if (!invoiceId || !paymentId) {
    privateDiagnostics.error("[undo-payment] missing transaction identifiers", { invoiceId, paymentId });
    showInvoiceFeedback("Payment transaction not found.", "error");
    alert("Payment transaction not found. Please reopen the invoice and try again.");
    return;
  }

  const confirmed = confirm("Reverse this payment? The original transaction will stay in history and be marked Reversed.");
  if (!confirmed) {
    privateDiagnostics.log("[undo-payment] cancelled by user", { invoiceId, paymentId });
    return;
  }

  try {
    showInvoiceFeedback("Reversing payment...");
    const encodedInvoiceId = encodeURIComponent(invoiceId);
    const encodedPaymentId = encodeURIComponent(paymentId);
    const undoRequests = [
      {
        label: "reverse route",
        url: withBuilding(`/api/invoices/${encodedInvoiceId}/payments/${encodedPaymentId}/reverse`),
        options: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "reverse", paymentId, reversePaymentId: paymentId })
        }
      },
      {
        label: "undo route",
        url: withBuilding(`/api/invoices/${encodedInvoiceId}/payments/${encodedPaymentId}/undo`),
        options: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "reverse", paymentId, reversePaymentId: paymentId })
        }
      },
      {
        label: "payment fallback route",
        url: withBuilding(`/api/invoices/${encodedInvoiceId}/pay`),
        options: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "reverse",
            action: "reverse",
            reverse: true,
            paymentId,
            reversePaymentId: paymentId
          })
        }
      }
    ];

    let result;
    let lastError;
    for (const request of undoRequests) {
      try {
        privateDiagnostics.log("[undo-payment] fetch started", {
          label: request.label,
          url: request.url,
          invoiceId,
          paymentId,
          body: request.options.body ? JSON.parse(request.options.body) : {}
        });
        result = await fetchSettlement(request.url, request.options);
        privateDiagnostics.log("[undo-payment] fetch succeeded", { label: request.label, result });
        break;
      } catch (requestError) {
        lastError = requestError;
        privateDiagnostics.error("[undo-payment] route failed", {
          label: request.label,
          url: request.url,
          error: requestError
        });

        const message = String(requestError.message || "");
        const canTryNextRoute =
          message.includes("API route not found") ||
          message.includes("Payment amount must be greater than zero") ||
          message.includes("Invalid payment settlement type");

        if (!canTryNextRoute) {
          throw requestError;
        }
      }
    }

    if (!result) {
      throw lastError || new Error("Could not reverse payment.");
    }
    privateDiagnostics.log("[undo-payment] fetch response", result);

    if (result.invoice) {
      const invoiceIndex = allInvoices.findIndex((item) => item.id === result.invoice.id);
      if (invoiceIndex !== -1) {
        allInvoices[invoiceIndex] = result.invoice;
      }
    }

    if (result.tenant) {
      const tenantIndex = allTenants.findIndex((tenant) => tenant.id === result.tenant.id);
      if (tenantIndex !== -1) {
        allTenants[tenantIndex] = result.tenant;
      }
    }

    renderInvoiceModal();
    renderTenantRows();
    showInvoiceFeedback("Payment reversed.", "success");
    await refreshPage();
    if (result.tenant && activeModalTenantId === result.tenant.id) {
      renderTenantProfile(result.tenant);
    }
  } catch (error) {
    privateDiagnostics.error("[undo-payment] fetch error", error);
    showInvoiceFeedback(error.message || "Could not reverse payment.", "error");
    alert(error.message || "Could not reverse payment. Please try again.");
  }
}

async function submitPaymentSettlement(event) {
  event.preventDefault();
  if (paymentSettlementForm.dataset.saving === "true") return;

  const invoice = getInvoiceById(activeSettlementInvoiceId);
  if (!invoice) {
    settlementMessage.textContent = "Invoice not found.";
    settlementMessage.className = "message error";
    return;
  }

  const type = paymentSettlementForm?.querySelector('input[name="settlementType"]:checked')?.value || "full";
  const payload = {
    type,
    amount: type === "partial" || type === "custom" ? settlementAmount.value : "",
    paymentMode: document.getElementById("settlementPaymentMode").value.trim(),
    adjustmentAmount: type === "custom" ? settlementAdjustment.value : "",
    notes: type === "custom" ? settlementNotes.value : ""
  };
  privateDiagnostics.log("[payment-settlement] entered amount", settlementAmount.value);
  privateDiagnostics.log("[payment-settlement] payload", payload);

  const submitButton = paymentSettlementForm.querySelector('[type="submit"]');
  paymentSettlementForm.dataset.saving = "true";
  if (submitButton) submitButton.disabled = true;
  try {
    const result = await fetchSettlement(withBuilding(`/api/invoices/${encodeURIComponent(invoice.id)}/pay`), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    privateDiagnostics.log("[payment-settlement] saved invoice response", {
      invoiceId: result.invoice?.id,
      paidAmount: result.invoice?.paidAmount,
      remainingAmount: result.invoice?.remainingAmount,
      latestPaymentAmount: Array.isArray(result.invoice?.payments)
        ? result.invoice.payments[result.invoice.payments.length - 1]?.amount
        : undefined
    });

    if (result.invoice) {
      const invoiceIndex = allInvoices.findIndex((item) => item.id === result.invoice.id);
      if (invoiceIndex !== -1) {
        allInvoices[invoiceIndex] = result.invoice;
      }
    }

    if (result.tenant) {
      const tenantIndex = allTenants.findIndex((tenant) => tenant.id === result.tenant.id);
      if (tenantIndex !== -1) {
        allTenants[tenantIndex] = result.tenant;
      }
    }

    closePaymentSettlement();
    renderInvoiceModal();
    renderTenantRows();
    showInvoiceFeedback("Payment settlement saved.", "success");
    await refreshPage();
  } catch (error) {
    settlementMessage.textContent = error.message || "Could not save settlement.";
    settlementMessage.className = "message error";
  } finally {
    delete paymentSettlementForm.dataset.saving;
    if (submitButton) submitButton.disabled = false;
  }
}

function showInvoiceFeedback(text, type = "") {
  const target = activeInvoiceTenantId && tenantInvoiceModalMessage ? tenantInvoiceModalMessage : invoiceMessage;
  if (!target) {
    return;
  }

  target.textContent = text;
  target.className = `message ${type}`.trim();
}

function sendAllPendingInvoices() {
  const pendingInvoices = allInvoices.filter((invoice) => {
    const status = getInvoiceStatus(invoice);
    return status !== "Paid" && canSendInvoice(invoice);
  });

  if (pendingInvoices.length === 0) {
    showInvoiceFeedback("No pending invoices are eligible for WhatsApp reminders.");
    return;
  }

  pendingInvoices.forEach((invoice) => openWhatsAppInvoice(invoice));
  showInvoiceFeedback(`Opened ${pendingInvoices.length} pending invoice reminder${pendingInvoices.length === 1 ? "" : "s"}.`, "success");
}

async function generateMonthlyInvoices() {
  if (!generateInvoicesButton) {
    return;
  }

  generateInvoicesButton.disabled = true;
  showInvoiceFeedback("");

  try {
    const result = await fetchJson(withBuilding("/api/invoices/generate"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ month: getCurrentMonth(), buildingId: activeBuildingId })
    });
    const generatedCount = Array.isArray(result.invoices) ? result.invoices.length : 0;
    const skippedCount = Array.isArray(result.skippedInvoices) ? result.skippedInvoices.length : 0;
    await loadInvoices();
    renderElectricityInvoiceReview(result.electricityReview || []);
    showInvoiceFeedback(
      result.message ||
        `Generated ${generatedCount} invoice${generatedCount === 1 ? "" : "s"} for this month.${skippedCount ? ` ${skippedCount} existing invoice${skippedCount === 1 ? "" : "s"} skipped.` : ""}`,
      "success"
    );
  } catch (error) {
    showInvoiceFeedback(error.message || "Could not generate invoices.", "error");
  } finally {
    generateInvoicesButton.disabled = false;
  }
}

function renderElectricityInvoiceReview(items) {
  document.getElementById("electricityInvoiceReview")?.remove();
  if (!items.length || !invoiceMessage) return;
  const details = document.createElement("details");
  details.id = "electricityInvoiceReview";
  const title = document.createElement("summary");
  title.textContent = `Electricity review (${items.length})`;
  details.appendChild(title);
  const reviewedBuilding = activeBuildingId;
  for (const item of items) {
    const row = document.createElement("p");
    const tenantName = allTenants.find(tenant => String(tenant.id) === String(item.tenantId))?.name || "Tenant";
    row.textContent = `${tenantName}: ${item.reason}${item.amountPaise ? ` · ${formatMoney(item.amountPaise / 100)}` : ""} `;
    if (item.canCorrect) row.appendChild(createActionButton("Issue Separate Charge", "small-button", async () => {
      if (reviewedBuilding !== activeBuildingId) return alert("Generate the review again for the active building.");
      const reason = prompt(`Issue a separate electricity charge of ${formatMoney(item.amountPaise / 100)}? Enter the reason to approve.`);
      if (!reason?.trim()) return;
      try {
        await fetchJson(withBuilding("/api/invoices/electricity-correction"), {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ tenantId: String(item.tenantId), sourceId: item.sourceId, approved: true, reason })
        });
        row.textContent = `${tenantName}: Separate electricity charge saved.`;
        await loadInvoices();
      } catch (error) { alert(error.message); }
    }));
    details.appendChild(row);
  }
  invoiceMessage.after(details);
}

function appendTableCell(row, label, value) {
  const cell = document.createElement("td");
  cell.dataset.label = label;
  cell.textContent = value;
  row.appendChild(cell);
  return cell;
}

function resetTenantListFilters() {
  if (tenantSearch) {
    tenantSearch.value = "";
  }
  if (roomFilter) {
    roomFilter.value = "";
  }
  if (tenantLifecycleFilter) {
    tenantLifecycleFilter.value = "active";
  }
  if (tenantStatusFilter) {
    tenantStatusFilter.value = "";
  }
  renderTenantRows();
}

function resetRoomListFilters() {
  if (roomSearch) {
    roomSearch.value = "";
  }
  if (roomStatusFilter) {
    roomStatusFilter.value = "";
  }
  renderRoomsTable();
}

function handleRoomResponsiveModeChange() {
  renderRoomsTable();
}

function resetExpenseListFilters() {
  if (expenseSearch) {
    expenseSearch.value = "";
  }
  if (expenseCategoryFilter) {
    expenseCategoryFilter.value = "";
  }
  if (expensePaymentModeFilter) {
    expensePaymentModeFilter.value = "";
  }
  if (expenseFilter) {
    expenseFilter.value = "all-time";
  }
  if (expenseStartDate) {
    expenseStartDate.value = "";
  }
  if (expenseEndDate) {
    expenseEndDate.value = "";
  }
  refreshExpensesArea();
}

function getReportGeneratedDate() {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date());
}

function getReportFilterSummary() {
  const filters = [];
  if (roomFilter?.value) {
    filters.push(`Room ${roomFilter.value}`);
  }
  if (tenantLifecycleFilter?.value && tenantLifecycleFilter.value !== "active") {
    filters.push(`Tenant Type: ${tenantLifecycleFilter.options[tenantLifecycleFilter.selectedIndex]?.text || tenantLifecycleFilter.value}`);
  }
  if (tenantStatusFilter?.value) {
    filters.push(`Tenant Status: ${tenantStatusFilter.value}`);
  }
  if (roomStatusFilter?.value) {
    filters.push(`Room Status: ${roomStatusFilter.value}`);
  }
  if (expenseFilter?.value) {
    filters.push(`Expense Month: ${expenseFilter.options[expenseFilter.selectedIndex]?.text || expenseFilter.value}`);
  }
  if (expenseCategoryFilter?.value) {
    filters.push(`Expense Category: ${expenseCategoryFilter.value}`);
  }
  if (expensePaymentModeFilter?.value) {
    filters.push(`Payment Mode: ${expensePaymentModeFilter.value}`);
  }
  if (invoiceStatusFilter?.value) {
    filters.push(`Invoice Status: ${invoiceStatusFilter.value}`);
  }
  if (invoiceMonthFilter?.value === "current") {
    filters.push("Invoices: Current Month");
  }
  return filters.length ? filters.join(" | ") : "No filters applied";
}

function buildReportTable(headers, rows) {
  const headerHtml = headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("");
  const bodyHtml = rows.length
    ? rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")
    : `<tr><td colspan="${headers.length}" class="empty">No records found.</td></tr>`;
  return `<table><thead><tr>${headerHtml}</tr></thead><tbody>${bodyHtml}</tbody></table>`;
}

function buildReportSummary(items) {
  return `<section class="summary-grid">${items.map(([label, value]) => `
    <div><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>
  `).join("")}</section>`;
}

function buildRentCollectionReport() {
  const tenants = getFilteredTenantsForReport();
  const rows = tenants.map((tenant) => {
    const invoice = getLatestTenantInvoice(tenant.id);
    return [
      tenant.name || "-",
      tenant.room || "-",
      getTenantBed(tenant) || "-",
      formatMoney(invoice ? invoice.rentAmount || 0 : getTenantMonthlyRent(tenant)),
      formatMoney(invoice ? invoice.electricityBill || 0 : 0),
      formatMoney(invoice ? invoice.paidAmount || 0 : 0),
      formatMoney(invoice ? getInvoiceRemaining(invoice) : 0),
      getTenantBillingStatus(tenant)
    ];
  });
  const totalPaid = tenants.reduce((sum, tenant) => {
    const invoice = getLatestTenantInvoice(tenant.id);
    return sum + Number(invoice?.paidAmount || 0);
  }, 0);
  const totalRemaining = tenants.reduce((sum, tenant) => {
    const invoice = getLatestTenantInvoice(tenant.id);
    return sum + (invoice ? getInvoiceRemaining(invoice) : 0);
  }, 0);

  return {
    title: "Monthly Rent Collection Report",
    summary: [
      ["Tenants", tenants.length],
      ["Paid Amount", formatMoney(totalPaid)],
      ["Remaining Amount", formatMoney(totalRemaining)]
    ],
    headers: ["Tenant Name", "Room", "Bed", "Rent Amount", "Electricity Amount", "Paid Amount", "Remaining Amount", "Status"],
    rows
  };
}

function buildExpenseReport() {
  const expenses = getFilteredExpensesForReport();
  const total = expenses.reduce((sum, expense) => sum + (expense.linkedPayrollExpenseId ? 0 : Math.round(Number(expense.amount || 0) * 100)), 0) / 100;
  return {
    title: "Expense Report",
    summary: [
      ["Expenses", expenses.length],
      ["Net Cash Expenses", formatMoney(total)],
      ["Payroll Reconciliation", expensePayrollReview ? "Pending; cash total is provisional" : "No unresolved payroll links flagged for this range"],
      ["Unlinked Salary Entries", expenses.filter(item => item.category === "Staff Salary" && !item.payrollRecordId && !item.linkedPayrollExpenseId).length]
    ],
    headers: ["Date", "Category", "Title", "Amount", "Payment Mode"],
    rows: expenses.map((expense) => [
      formatDate(expense.date),
      expense.category || "-",
      (expense.title || "-") + (expense.linkedPayrollExpenseId ? " (linked duplicate; not in total)" : ""),
      formatMoney(expense.amount || 0),
      expense.paymentMode || "-"
    ])
  };
}

function buildOccupancyReport() {
  const rooms = getFilteredRoomsForReport();
  const totalCapacity = rooms.reduce((sum, room) => sum + Number(room.totalBedCapacity || 0), 0);
  const totalOccupied = rooms.reduce((sum, room) => sum + Number(room.occupiedBeds || 0), 0);
  return {
    title: "Occupancy Report",
    summary: [
      ["Rooms", rooms.length],
      ["Total Beds", totalCapacity],
      ["Occupied Beds", totalOccupied],
      ["Vacant Beds", Math.max(totalCapacity - totalOccupied, 0)]
    ],
    headers: ["Room Number", "Capacity", "Occupied Beds", "Vacant Beds", "Occupancy Percentage"],
    rows: rooms.map((room) => {
      const capacity = Number(room.totalBedCapacity || 0);
      const occupied = Number(room.occupiedBeds || 0);
      const percentage = capacity ? `${Math.round((occupied / capacity) * 100)}%` : "0%";
      return [room.roomNumber || "-", capacity, occupied, room.vacantBeds || 0, percentage];
    })
  };
}

function buildTenantLedgerReport() {
  const tenantId = reportTenantSelect?.value || activeInvoiceTenantId || allTenants[0]?.id;
  const tenant = allTenants.find((item) => item.id === tenantId);
  const invoices = tenant ? getTenantInvoices(tenant.id).filter(invoiceMatchesActiveFilters) : [];
  const rows = [];
  invoices.forEach((invoice) => {
    rows.push([
      getInvoiceMonthLabel(invoice),
      "Invoice",
      formatMoney(invoice.rentAmount || 0),
      formatMoney(invoice.electricityBill || 0),
      formatMoney(getInvoiceAdjustment(invoice)),
      formatMoney(invoice.paidAmount || 0),
      formatMoney(getInvoiceRemaining(invoice)),
      getInvoiceStatus(invoice)
    ]);
    (Array.isArray(invoice.payments) ? invoice.payments : []).forEach((payment) => {
      rows.push([
        payment.date || "-",
        payment.type || "Payment",
        "-",
        "-",
        payment.adjustmentAmount ? formatMoney(payment.adjustmentAmount) : "-",
        formatMoney(payment.amount || 0),
        "-",
        payment.status || "Completed"
      ]);
    });
  });
  const totalRemaining = invoices.reduce((sum, invoice) => sum + getInvoiceRemaining(invoice), 0);
  return {
    title: `Tenant Ledger Report${tenant ? ` - ${tenant.name || "Tenant"}` : ""}`,
    summary: [
      ["Tenant", tenant?.name || "-"],
      ["Room / Bed", tenant ? `${tenant.room || "-"} / ${getTenantBed(tenant) || "-"}` : "-"],
      ["Invoices", invoices.length],
      ["Remaining Balance", formatMoney(totalRemaining)]
    ],
    headers: ["Date / Month", "Type", "Rent", "Electricity", "Adjustments", "Paid", "Remaining", "Status"],
    rows
  };
}

function buildSelectedReport() {
  const type = reportType?.value || "rent";
  const report = type === "expense"
    ? buildExpenseReport()
    : type === "occupancy"
      ? buildOccupancyReport()
      : type === "ledger"
        ? buildTenantLedgerReport()
        : buildRentCollectionReport();
  report.table = buildReportTable(report.headers, report.rows);
  return report;
}

function buildPrintableReportHtml(report) {
  return `<!DOCTYPE html>
  <html>
  <head>
    <title>${escapeHtml(report.title)}</title>
    <style>
      body { font-family: Arial, sans-serif; margin: 28px; color: #0f172a; }
      header { border-bottom: 2px solid #e2e8f0; margin-bottom: 18px; padding-bottom: 14px; }
      h1 { margin: 6px 0; font-size: 24px; }
      .meta { color: #64748b; font-size: 13px; display: grid; gap: 4px; }
      .summary-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin: 18px 0; }
      .summary-grid div { border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px; background: #f8fafc; }
      .summary-grid span { display: block; color: #64748b; font-size: 12px; margin-bottom: 4px; }
      .summary-grid strong { font-size: 16px; }
      table { width: 100%; border-collapse: collapse; font-size: 12px; }
      th, td { border: 1px solid #e2e8f0; padding: 8px; text-align: left; vertical-align: top; }
      th { background: #f1f5f9; color: #334155; }
      .empty { text-align: center; color: #64748b; }
      @media print { body { margin: 14mm; } button { display: none; } .summary-grid { grid-template-columns: repeat(2, 1fr); } }
      @media (max-width: 720px) { .summary-grid { grid-template-columns: 1fr; } table { font-size: 11px; } }
    </style>
  </head>
  <body>
    <header>
      <div class="meta">
        <strong>${escapeHtml(getActiveBuildingName())}</strong>
        <span>Date Generated: ${escapeHtml(getReportGeneratedDate())}</span>
        <span>Filters: ${escapeHtml(getReportFilterSummary())}</span>
      </div>
      <h1>${escapeHtml(report.title)}</h1>
    </header>
    ${buildReportSummary(report.summary)}
    ${report.table}
  </body>
  </html>`;
}

function openPrintableReportWindow(report) {
  const reportWindow = window.open("", "_blank", "width=1100,height=800");
  if (!reportWindow) {
    if (reportsMessage) {
      reportsMessage.textContent = "Please allow popups to preview reports.";
      reportsMessage.className = "message error";
    }
    return null;
  }

  reportWindow.document.open();
  reportWindow.document.write(buildPrintableReportHtml(report));
  reportWindow.document.close();
  return reportWindow;
}

function printSelectedReport() {
  privateDiagnostics.log("Print clicked");
  const report = buildSelectedReport();
  const existingRoot = document.getElementById("reportPrintRoot");
  const existingStyle = document.getElementById("reportPrintStyle");
  existingRoot?.remove();
  existingStyle?.remove();

  const style = document.createElement("style");
  style.id = "reportPrintStyle";
  style.textContent = `
    #reportPrintRoot { display: none; }
    @media print {
      body > *:not(#reportPrintRoot) { display: none !important; }
      #reportPrintRoot { display: block !important; padding: 0; color: #0f172a; font-family: Arial, sans-serif; }
      #reportPrintRoot header { border-bottom: 2px solid #e2e8f0; margin-bottom: 18px; padding-bottom: 14px; }
      #reportPrintRoot h1 { margin: 6px 0; font-size: 24px; }
      #reportPrintRoot .meta { color: #64748b; font-size: 13px; display: grid; gap: 4px; }
      #reportPrintRoot .summary-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin: 18px 0; }
      #reportPrintRoot .summary-grid div { border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px; background: #f8fafc; }
      #reportPrintRoot .summary-grid span { display: block; color: #64748b; font-size: 12px; margin-bottom: 4px; }
      #reportPrintRoot table { width: 100%; border-collapse: collapse; font-size: 12px; }
      #reportPrintRoot th, #reportPrintRoot td { border: 1px solid #e2e8f0; padding: 8px; text-align: left; vertical-align: top; }
      #reportPrintRoot th { background: #f1f5f9; color: #334155; }
    }
  `;

  const root = document.createElement("section");
  root.id = "reportPrintRoot";
  root.innerHTML = `
    <header>
      <div class="meta">
        <strong>${escapeHtml(getActiveBuildingName())}</strong>
        <span>Date Generated: ${escapeHtml(getReportGeneratedDate())}</span>
        <span>Filters: ${escapeHtml(getReportFilterSummary())}</span>
      </div>
      <h1>${escapeHtml(report.title)}</h1>
    </header>
    ${buildReportSummary(report.summary)}
    ${report.table}
  `;

  document.head.appendChild(style);
  document.body.appendChild(root);
  const cleanup = () => {
    root.remove();
    style.remove();
    window.removeEventListener("afterprint", cleanup);
  };
  window.addEventListener("afterprint", cleanup);
  window.print();
  setTimeout(cleanup, 1500);
}

function sanitizePdfText(value) {
  return String(value ?? "")
    .replace(/[^\x09\x0A\x0D\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapPdfText(value, maxLength = 86) {
  const words = String(value ?? "").replace(/\s+/g, " ").trim().split(" ");
  const lines = [];
  let current = "";
  words.forEach((word) => {
    if ((current + " " + word).trim().length > maxLength) {
      if (current) {
        lines.push(current);
      }
      current = word;
      return;
    }
    current = (current + " " + word).trim();
  });
  if (current) {
    lines.push(current);
  }
  return lines.length ? lines : [""];
}

function createPdfObject(content) {
  return `${content}\n`;
}

function buildReportPdfBlob(report) {
  const pageWidth = 595;
  const pageHeight = 842;
  const left = 42;
  const top = 800;
  const lineHeight = 14;
  const pages = [];
  let commands = [];
  let y = top;

  const newPage = () => {
    if (commands.length) {
      pages.push(commands.concat("ET").join("\n"));
    }
    commands = ["BT", "/F1 10 Tf"];
    y = top;
  };

  const writeLine = (text, size = 10, x = left) => {
    if (y < 48) {
      newPage();
    }
    commands.push(`/F1 ${size} Tf`);
    commands.push(`1 0 0 1 ${x} ${y} Tm (${sanitizePdfText(text)}) Tj`);
    y -= size + 6;
  };

  newPage();
  writeLine(getActiveBuildingName(), 13);
  writeLine(report.title, 18);
  writeLine(`Date Generated: ${getReportGeneratedDate()}`, 10);
  wrapPdfText(`Filters: ${getReportFilterSummary()}`, 92).forEach((line) => writeLine(line, 9));
  y -= 6;
  report.summary.forEach(([label, value]) => writeLine(`${label}: ${value}`, 11));
  y -= 8;
  writeLine(report.headers.join(" | "), 9);
  writeLine("-".repeat(110), 9);
  report.rows.forEach((row) => {
    wrapPdfText(row.join(" | "), 100).forEach((line) => writeLine(line, 8));
    y -= 2;
  });
  pages.push(commands.concat("ET").join("\n"));

  const objects = [];
  objects.push(createPdfObject("<< /Type /Catalog /Pages 2 0 R >>"));
  objects.push(createPdfObject(`<< /Type /Pages /Kids ${pages.map((_, index) => `${3 + index * 2} 0 R`).join(" ")} /Count ${pages.length} >>`));
  pages.forEach((page, index) => {
    const pageObjectNumber = 3 + index * 2;
    const streamObjectNumber = pageObjectNumber + 1;
    objects.push(createPdfObject(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >> >> /Contents ${streamObjectNumber} 0 R >>`));
    objects.push(createPdfObject(`<< /Length ${page.length} >>\nstream\n${page}\nendstream`));
  });

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}endobj\n`;
  });
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

function downloadPdfReport() {
  privateDiagnostics.log("Export PDF clicked");
  const report = buildSelectedReport();
  const blob = buildReportPdfBlob(report);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const fileName = `${report.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "report"}.pdf`;
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  if (reportsMessage) {
    reportsMessage.textContent = "PDF downloaded successfully.";
    reportsMessage.className = "message success";
  }
}

function populateReportTenantOptions() {
  if (!reportTenantSelect) {
    return;
  }

  const currentValue = reportTenantSelect.value;
  const tenants = allTenants.filter(tenantBelongsToActiveBuilding);
  reportTenantSelect.innerHTML = "";
  tenants.forEach((tenant) => {
    const option = document.createElement("option");
    option.value = tenant.id;
    option.textContent = `${tenant.name || "Tenant"} - Room ${tenant.room || "-"} / Bed ${getTenantBed(tenant) || "-"}`;
    reportTenantSelect.appendChild(option);
  });
  reportTenantSelect.value = tenants.some((tenant) => tenant.id === currentValue) ? currentValue : tenants[0]?.id || "";
}

function updateReportFormVisibility() {
  reportTenantGroup?.classList.toggle("hidden", reportType?.value !== "ledger");
}

function openReportsModal() {
  populateReportTenantOptions();
  updateReportFormVisibility();
  if (reportsMessage) {
    reportsMessage.textContent = "";
    reportsMessage.className = "message";
  }
  reportsModal?.classList.add("open");
  reportsModal?.setAttribute("aria-hidden", "false");
}

function closeReports() {
  reportsModal?.classList.remove("open");
  reportsModal?.setAttribute("aria-hidden", "true");
}

async function deleteTenant(id) {
  const confirmed = confirm("Archive this tenant record? The tenant will leave the active list, but history will be preserved.");
  if (!confirmed) {
    return;
  }

  try {
    const response = await fetch(withBuilding(`/api/tenants/${id}`), {
      method: "DELETE"
    });
    const result = await response.json();

    if (!response.ok) {
      showMessage(result.message || "Could not archive tenant.", "error");
      return;
    }

    if (editingTenantId === id) {
      resetTenantForm();
    }

    showMessage(result.message || "Tenant archived successfully.", "success");
    await refreshPage();
  } catch (error) {
    showMessage("Could not connect to the server.", "error");
  }
}

async function saveElectricityReading(event) {
  event.preventDefault();
  privateDiagnostics.log("Saving electricity reading");

  if (!isElectricityBillingEnabled()) {
    readingMessage.textContent = "Electricity billing is disabled in settings.";
    readingMessage.className = "message error";
    return;
  }

  if (isRoomWiseElectricityMode() && isSharedMeterGroupBilling()) {
    readingMessage.textContent = "Shared meter billing is enabled. Use Shared Meter Groups to save readings.";
    readingMessage.className = "message error";
    return;
  }

  if (!activeModalTenantId) {
    return;
  }

  try {
    const roomWise = isRoomWiseElectricityMode();
    const url = withBuilding(roomWise ? "/api/electricity/rooms" : `/api/tenants/${activeModalTenantId}/electricity`);
    const payload = addBuildingToPayload({
      room: readingRoom ? readingRoom.value.trim() : "",
      month: readingMonth.value,
      previousMeterReading: readingPrevious.value.trim(),
      currentMeterReading: readingCurrent.value.trim(),
      ratePerUnit: readingRate.value.trim()
    });

    privateDiagnostics.log("Payload:", payload);
    privateDiagnostics.log("Fetch URL:", url);

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });
    privateDiagnostics.log("Response:", response);

    const responseText = await response.text();
    let result = {};
    try {
      result = responseText ? JSON.parse(responseText) : {};
    } catch (parseError) {
      privateDiagnostics.error(parseError);
      throw new Error(`Server returned an unexpected response from ${url}`);
    }

    privateDiagnostics.log("Electricity save response body:", result);

    if (!response.ok) {
      readingMessage.textContent = result.message || "Could not save reading.";
      readingMessage.className = "message error";
      return;
    }

    if (roomWise) {
      allRoomElectricity = Array.isArray(result.roomElectricity) ? result.roomElectricity : allRoomElectricity;
      if (Array.isArray(result.invoices)) {
        result.invoices.forEach((invoice) => {
          const invoiceIndex = allInvoices.findIndex((item) => item.id === invoice.id);
          if (invoiceIndex !== -1) {
            allInvoices[invoiceIndex] = invoice;
          } else {
            allInvoices.push(invoice);
          }
        });
      }
    } else {
      const tenantIndex = allTenants.findIndex((tenant) => tenant.id === result.id);
      if (tenantIndex !== -1) {
        allTenants[tenantIndex] = result;
      }
    }

    const activeTenant = getActiveModalTenant();
    if (activeTenant) {
      renderTenantProfile(activeTenant);
    }
    renderTenantRows();
    renderInvoiceModal();
    await loadDashboard();
    readingMessage.textContent = "Electricity reading saved.";
    readingMessage.className = "message success";
    switchModalTab("electricity");
  } catch (error) {
    privateDiagnostics.error(error);
    readingMessage.textContent = error.message || "Could not connect to the server.";
    readingMessage.className = "message error";
  }
}

async function saveTenantNotes(event) {
  event.preventDefault();

  if (!activeModalTenantId) {
    return;
  }

  try {
    const result = await fetchJson(withBuilding(`/api/tenants/${activeModalTenantId}/notes`), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(addBuildingToPayload({ notes: tenantNotes.value }))
    });

    const tenantIndex = allTenants.findIndex((tenant) => tenant.id === result.id);
    if (tenantIndex !== -1) {
      allTenants[tenantIndex] = result;
    }

    tenantNotesMessage.textContent = "Notes saved.";
    tenantNotesMessage.className = "message success";
  } catch (error) {
    tenantNotesMessage.textContent = error.message || "Could not save notes.";
    tenantNotesMessage.className = "message error";
  }
}

async function saveHistoryNote(event) {
  event.preventDefault();

  if (!activeNotesTarget) {
    return;
  }

  const noteText = newHistoryNote.value.trim();
  if (!noteText) {
    notesHistoryMessage.textContent = "Please enter a note.";
    notesHistoryMessage.className = "message error";
    return;
  }

  try {
    const notesResource =
      activeNotesTarget.type === "staff" ? "staff" : activeNotesTarget.type === "ration" ? "ration" : "tenants";
    const result = await fetchJson(withBuilding(`/api/${notesResource}/${activeNotesTarget.id}/notes`), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(addBuildingToPayload({ text: noteText }))
    });

    const source = activeNotesTarget.type === "staff" ? allStaff : activeNotesTarget.type === "ration" ? allRationItems : allTenants;
    const index = source.findIndex((item) => item.id === result.id);
    if (index !== -1) {
      source[index] = result;
    }

    newHistoryNote.value = "";
    notesHistoryMessage.textContent = "Note added.";
    notesHistoryMessage.className = "message success";
    renderNotesHistory(result);

    if (activeNotesTarget.type === "staff") {
      renderStaffRows();
    } else if (activeNotesTarget.type === "ration") {
      renderRationRows();
    } else {
      renderTenantRows();
    }
  } catch (error) {
    notesHistoryMessage.textContent = error.message || "Could not save note.";
    notesHistoryMessage.className = "message error";
  }
}

async function loadStaffDashboard() {
  const summary = await fetchJson(withBuilding("/api/staff-dashboard"));

  totalStaff.textContent = summary.totalStaff;
  totalSalaryExpense.textContent = formatMoney(summary.totalSalaryExpense);
  pendingSalaries.textContent = formatMoney(summary.pendingSalaries);
  document.getElementById("salaryCashSummary").textContent =
    `Paid: ${formatMoney(summary.totalSalaryPayments)} (advances: ${formatMoney(summary.confirmedAdvances)})`;
  document.getElementById("salaryReviewSummary").textContent = summary.salaryRecordsNeedingReview
    ? `${summary.salaryRecordsNeedingReview} to reconcile (${formatMoney(summary.unresolvedSalaryGross)} gross)` : "";
  totalInventoryItems.textContent = summary.totalInventoryItems;
  lowStockItems.textContent = summary.lowStockItems;
  itemsToPurchaseCount.textContent = summary.itemsToPurchase;
  monthlyOperationalExpense.textContent = formatMoney(summary.monthlyOperationalExpense);
}

async function loadStaffList() {
  const staffList = await fetchJson(withBuilding("/api/staff"));
  allStaff = Array.isArray(staffList) ? staffList.filter(staffBelongsToActiveBuilding) : [];
  renderStaffRows();
}

function getStaffBuildingId(staff) {
  return staff.buildingId || "default-building";
}

function staffBelongsToActiveBuilding(staff) {
  return getStaffBuildingId(staff) === activeBuildingId;
}

function renderStaffRows() {
  const searchText = staffSearch.value.trim().toLowerCase();
  const buildingStaff = allStaff.filter(staffBelongsToActiveBuilding);
  const staffList = searchText
    ? buildingStaff.filter((staff) =>
        [staff.staffName, staff.role].some((value) => String(value || "").toLowerCase().includes(searchText))
      )
    : buildingStaff;

  if (buildingStaff.length === 0) {
    staffTableBody.innerHTML = '<tr><td colspan="10" class="empty">No staff added yet.</td></tr>';
    return;
  }

  if (staffList.length === 0) {
    staffTableBody.innerHTML = '<tr><td colspan="10" class="empty">No matching staff found.</td></tr>';
    return;
  }

  staffTableBody.innerHTML = "";

  staffList.forEach((staff) => {
    const row = document.createElement("tr");
    const values = [
      ["Name", staff.staffName],
      ["Role", staff.role],
      ["Phone", staff.phone],
      ["Joining", formatDate(staff.joiningDate)],
      ["Monthly", formatMoney(staff.monthlySalary)],
      ["Advance", formatMoney(staff.advanceTaken)],
      ["Final", formatMoney(staff.finalPayableSalary)],
      ["Payment Date", staff.paymentDate ? formatDate(staff.paymentDate) : "-"]
    ];

    values.slice(0, 7).forEach(([label, value]) => {
      appendTableCell(row, label, value);
    });

    const statusCell = document.createElement("td");
    statusCell.dataset.label = "Status";
    const statusBadge = document.createElement("span");
    statusBadge.className = `status-badge ${staff.paymentStatus === "Paid" ? "status-paid" : "status-pending"}`;
    statusBadge.textContent = staff.paymentStatus;
    statusCell.appendChild(statusBadge);
    row.appendChild(statusCell);

    const paymentDateCell = document.createElement("td");
    paymentDateCell.dataset.label = "Payment Date";
    paymentDateCell.textContent = values[7][1];
    row.appendChild(paymentDateCell);

    const actionCell = document.createElement("td");
    actionCell.className = "action-cell";
    actionCell.dataset.label = "Actions";
    actionCell.appendChild(createNotesActionButton(staff, () => openNotesModal("staff", staff.id)));
    actionCell.appendChild(createActionButton("Edit", "small-button edit-button", () => startEditStaff(staff)));
    actionCell.appendChild(createActionButton("Payroll", "small-button", () => showPayrollActions(staff)));
    actionCell.appendChild(createActionButton("Delete", "small-button delete-button", () => deleteStaff(staff.id)));
    row.appendChild(actionCell);
    staffTableBody.appendChild(row);
  });
}

async function loadRationList() {
  const response = await fetch(withBuilding("/api/ration"));
  const rationItems = await response.json();
  allRationItems = Array.isArray(rationItems) ? rationItems.filter(rationBelongsToActiveBuilding) : [];
  renderRationRows();
}

function getRationBuildingId(item) {
  return item.buildingId || "default-building";
}

function rationBelongsToActiveBuilding(item) {
  return getRationBuildingId(item) === activeBuildingId;
}

function renderRationRows() {
  const searchText = rationSearch.value.trim().toLowerCase();
  const buildingRationItems = allRationItems.filter(rationBelongsToActiveBuilding);
  const rationItems = searchText
    ? buildingRationItems.filter((item) => String(item.itemName || "").toLowerCase().includes(searchText))
    : buildingRationItems;
  const purchaseItems = rationItems.filter((item) => item.location === "purchase");
  const storageItems = rationItems.filter((item) => item.location === "storage");

  renderRationTable(purchaseTableBody, purchaseItems, "purchase");
  renderRationTable(storageTableBody, storageItems, "storage");
}

function renderRationTable(tableBody, items, location) {
  if (items.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="9" class="empty">No items ${location === "purchase" ? "to purchase" : "in storage"}.</td></tr>`;
    return;
  }

  tableBody.innerHTML = "";

  items.forEach((item) => {
    const row = document.createElement("tr");
    const lowStock = Number(item.currentQuantity || 0) < Number(item.minimumRequiredQuantity || 0);
    const values = [
      ["Item", item.itemName],
      ["Category", item.category],
      ["Quantity", `${item.quantity} ${item.unit}`],
      ["Cost", formatMoney(item.cost || 0)],
      ["Current", `${item.currentQuantity} ${item.unit}`],
      ["Minimum", `${item.minimumRequiredQuantity} ${item.unit}`],
      ["Status", item.purchaseStatus]
    ];

    values.forEach(([label, value]) => {
      appendTableCell(row, label, value);
    });

    const warningCell = document.createElement("td");
    warningCell.dataset.label = "Warning";
    const warningBadge = document.createElement("span");
    warningBadge.className = `warning-badge ${lowStock ? "warning-low" : "warning-ok"}`;
    warningBadge.textContent = lowStock ? "LOW STOCK" : "OK";
    warningCell.appendChild(warningBadge);
    row.appendChild(warningCell);

    const actionCell = document.createElement("td");
    actionCell.className = "action-cell";
    actionCell.dataset.label = "Actions";
    if (item.location === "purchase") {
      actionCell.appendChild(createActionButton("Move", "small-button", () => moveRationToStorage(item.id)));
    }
    actionCell.appendChild(createNotesActionButton(item, () => openNotesModal("ration", item.id)));
    actionCell.appendChild(createActionButton("Edit", "small-button edit-button", () => startEditRation(item)));
    actionCell.appendChild(createActionButton("Delete", "small-button delete-button", () => deleteRation(item.id)));
    row.appendChild(actionCell);
    tableBody.appendChild(row);
  });
}

async function saveStaff(event) {
  event.preventDefault();

  const staff = getStaffFromForm();
  const url = editingStaffId ? `/api/staff/${editingStaffId}` : "/api/staff";
  const method = editingStaffId ? "PUT" : "POST";
  const isEditing = Boolean(editingStaffId);

  const salary = Number(staff.monthlySalary);
  const advance = Number(staff.advanceTaken);

  if (Number.isNaN(salary) || salary < 0) {
    showStaffMessage("Monthly salary cannot be negative.", "error");
    return;
  }

  if (Number.isNaN(advance) || advance < 0) {
    showStaffMessage("Advance taken cannot be negative.", "error");
    return;
  }

  if (advance > salary) {
    showStaffMessage("Advance taken cannot exceed monthly salary.", "error");
    return;
  }

  try {
    await (staff.confirmPayroll ? fetchSettlement : fetchJson)(withBuilding(url), {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(addBuildingToPayload(staff))
    });

    resetStaffForm();
    showStaffMessage(isEditing ? "Staff updated successfully." : "Staff added successfully.", "success");
    await refreshStaffArea();
  } catch (error) {
    showStaffMessage(error.message || "Could not save staff. Please check the server.", "error");
  }
}

async function deleteStaff(id) {
  if (!confirm("Are you sure?")) {
    return;
  }

  try {
    await fetchJson(withBuilding(`/api/staff/${id}`), { method: "DELETE" });

    if (editingStaffId === id) {
      resetStaffForm();
    }

    showStaffMessage("Staff deleted successfully.", "success");
    await refreshStaffArea();
  } catch (error) {
    showStaffMessage(error.message || "Could not delete staff. Please check the server.", "error");
  }
}

async function saveRation(event) {
  event.preventDefault();

  const item = getRationFromForm();
  const url = editingRationId ? `/api/ration/${editingRationId}` : "/api/ration";
  const method = editingRationId ? "PUT" : "POST";
  const isEditing = Boolean(editingRationId);

  try {
    const response = await fetch(withBuilding(url), {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(addBuildingToPayload(item))
    });
    const result = await response.json();

    if (!response.ok) {
      showRationMessage(result.message || "Could not save ration item.", "error");
      return;
    }

    resetRationForm();
    showRationMessage(isEditing ? "Ration item updated successfully." : "Ration item added successfully.", "success");
    await refreshStaffArea();
  } catch (error) {
    showRationMessage("Could not connect to the server.", "error");
  }
}

async function deleteRation(id) {
  if (!confirm("Are you sure?")) {
    return;
  }

  try {
    const response = await fetch(withBuilding(`/api/ration/${id}`), { method: "DELETE" });
    const result = await response.json();

    if (!response.ok) {
      showRationMessage(result.message || "Could not delete ration item.", "error");
      return;
    }

    if (editingRationId === id) {
      resetRationForm();
    }

    showRationMessage("Ration item deleted successfully.", "success");
    await refreshStaffArea();
  } catch (error) {
    showRationMessage("Could not connect to the server.", "error");
  }
}

async function moveRationToStorage(id) {
  try {
    const response = await fetch(withBuilding(`/api/ration/${id}/move-to-storage`), { method: "PATCH" });
    const result = await response.json();

    if (!response.ok) {
      showRationMessage(result.message || "Could not move ration item.", "error");
      return;
    }

    showRationMessage("Item moved to storage.", "success");
    await refreshStaffArea();
  } catch (error) {
    showRationMessage("Could not connect to the server.", "error");
  }
}

async function refreshStaffArea() {
  try {
    await loadAnalytics();
    await loadStaffDashboard();
    await loadStaffList();
    await loadRationList();
  } catch (error) {
    showStaffMessage(error.message || "Could not load staff data. Please check the server.", "error");
  }
}

async function refreshPage() {
  await loadSettings();
  await loadAnalytics();
  await loadDashboard();
  await loadRoomElectricity();
  await loadRooms();
  await loadTenants();
  await loadSharedMeterGroups();
  await loadCommonMeterEntries();
  await loadInvoices();
  if (expensesSection && expensesSection.classList.contains("active-section")) {
    await loadExpenses();
  }
  applyDashboardVisibility();
}

tenantForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const fields = getTenantFormControls();
  privateDiagnostics.log("Monthly Rent input element", fields.monthlyRent);
  privateDiagnostics.log("Monthly Rent visible value", fields.monthlyRent.value);

  if (!validateTenantVisibleForm()) {
    return;
  }

  const tenant = buildTenantPayloadFromVisibleForm();
  privateDiagnostics.log("Submitting tenant update", tenant);
  privateDiagnostics.log("Before submit:", tenant.monthlyRent);

  const url = editingTenantId ? `/api/tenants/${editingTenantId}` : "/api/tenants";
  const method = editingTenantId ? "PUT" : "POST";
  const payload = addBuildingToPayload({
    ...tenant,
    reactivate: Boolean(editingTenantId && reactivatingTenantId === editingTenantId)
  });
  const requestUrl = withBuilding(url);
  privateDiagnostics.log("Tenant save request", {
    url: requestUrl,
    method,
    payload
  });

  try {
    const response = await fetch(requestUrl, {
      method,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const responseBody = await response.text();
    privateDiagnostics.log("Tenant save response", {
      status: response.status,
      body: responseBody
    });
    const result = responseBody ? JSON.parse(responseBody) : {};

    if (!response.ok) {
      showMessage(result.message || "Something went wrong.", "error");
      return;
    }

    const successMessage = editingTenantId ? "Tenant updated successfully." : "Tenant added successfully.";
    resetTenantForm();
    showMessage(successMessage, "success");
    await refreshPage();
    privateDiagnostics.log("Tenant save refresh complete", {
      tenantCount: allTenants.length,
      dashboardData
    });
  } catch (error) {
    privateDiagnostics.error(error);
    showMessage("Could not connect to the server.", "error");
  }
});

tenantsTab.addEventListener("click", () => showAppSection("tenants"));
roomsTab?.addEventListener("click", () => showAppSection("rooms"));
expensesTab?.addEventListener("click", () => showAppSection("expenses"));
staffTab.addEventListener("click", () => showAppSection("staff"));
salarySubTab.addEventListener("click", () => showStaffSubSection("salary"));
rationSubTab.addEventListener("click", () => showStaffSubSection("ration"));
monthlySalary.addEventListener("input", updateFinalSalaryPreview);
advanceTaken.addEventListener("input", updateFinalSalaryPreview);
staffForm.addEventListener("submit", saveStaff);
cancelStaffEditButton.addEventListener("click", () => {
  resetStaffForm();
  showStaffMessage("Edit cancelled.", "success");
});
staffSearch.addEventListener("input", renderStaffRows);
rationForm.addEventListener("submit", saveRation);
cancelRationEditButton.addEventListener("click", () => {
  resetRationForm();
  showRationMessage("Edit cancelled.", "success");
});
rationSearch.addEventListener("input", renderRationRows);
expenseForm?.addEventListener("submit", saveExpense);
openExpenseModalButton?.addEventListener("click", startNewExpense);
closeExpenseModal?.addEventListener("click", () => closeExpenseEditor());
expenseModal?.addEventListener("click", (event) => {
  if (event.target === expenseModal) {
    closeExpenseEditor();
  }
});
expenseAmount?.addEventListener("input", normalizeExpenseAmountInput);
expenseAmount?.addEventListener("wheel", (event) => {
  event.preventDefault();
  expenseAmount.blur();
});
cancelExpenseEditButton?.addEventListener("click", () => {
  closeExpenseEditor();
});
expenseFilter?.addEventListener("change", refreshExpensesArea);
expenseStartDate?.addEventListener("change", refreshExpensesArea);
expenseEndDate?.addEventListener("change", refreshExpensesArea);
expenseSearch?.addEventListener("input", renderExpenseRows);
expenseCategoryFilter?.addEventListener("change", renderExpenseRows);
expensePaymentModeFilter?.addEventListener("change", renderExpenseRows);
resetExpenseFilters?.addEventListener("click", resetExpenseListFilters);

cancelEditButton.addEventListener("click", () => {
  resetTenantForm();
  showMessage("Edit cancelled.", "success");
});

tenantSearch.addEventListener("input", renderTenantRows);
if (roomFilter) {
  roomFilter.addEventListener("change", renderTenantRows);
}
tenantLifecycleFilter?.addEventListener("change", renderTenantRows);
tenantStatusFilter?.addEventListener("change", renderTenantRows);
resetTenantFilters?.addEventListener("click", resetTenantListFilters);
roomSearch?.addEventListener("input", renderRoomsTable);
roomStatusFilter?.addEventListener("change", renderRoomsTable);
resetRoomFilters?.addEventListener("click", resetRoomListFilters);
document.addEventListener("click", (event) => {
  if (event.target?.closest?.(".room-action-dropdown")) {
    return;
  }
  document.querySelectorAll(".room-action-dropdown.open").forEach((dropdown) => {
    dropdown.classList.remove("open");
    dropdown.querySelector(".action-dropdown-toggle")?.setAttribute("aria-expanded", "false");
  });
});
invoiceStatusFilter?.addEventListener("change", renderInvoiceModal);
invoiceMonthFilter?.addEventListener("change", renderInvoiceModal);
resetInvoiceFilters?.addEventListener("click", resetInvoiceModalFilters);
window.matchMedia("(max-width: 767px)").addEventListener("change", handleRoomResponsiveModeChange);
document.getElementById("roomType").addEventListener("change", updateBedCapacityFromRoomType);
document.getElementById("room").addEventListener("change", applySelectedRoomToTenantForm);
managedRoomType?.addEventListener("change", () => {
  if (managedRoomType.value !== "Custom") {
    totalBedCapacity.value = getRoomTypeDefaultCapacity(managedRoomType.value);
  }
});
roomForm?.addEventListener("submit", saveRoom);
cancelRoomEditButton?.addEventListener("click", () => {
  resetRoomForm();
  showRoomMessage("Edit cancelled.", "success");
});
if (buildingSelect) {
  buildingSelect.addEventListener("change", async () => {
    selectBuilding(buildingSelect.value);
    resetTenantForm();
    resetRoomForm();
    resetExpenseForm();
    resetStaffForm();
    resetRationForm();
    closeTenantModal();
    closeSharedNotesModal();
    await refreshPage();
    if (staffSection.classList.contains("active-section")) {
      await refreshStaffArea();
    }
    if (expensesSection && expensesSection.classList.contains("active-section")) {
      await refreshExpensesArea();
    }
    if (visualAnalyticsModal && visualAnalyticsModal.classList.contains("open")) {
      await loadVisualAnalytics();
    }
  });
}
if (addBuildingButton) {
  addBuildingButton.addEventListener("click", addBuilding);
}
editBuildingButton?.addEventListener("click", openBuildingModal);
buildingAvatar?.addEventListener("click", (event) => {
  event.stopPropagation();
  toggleBuildingPhotoMenu();
});
changeBuildingPhoto?.addEventListener("click", (event) => {
  event.stopPropagation();
  buildingPhotoInput?.click();
});
buildingPhotoInput?.addEventListener("change", handleBuildingPhotoUpload);
removeBuildingPhoto?.addEventListener("click", (event) => {
  event.stopPropagation();
  removeBuildingProfileImage();
});
document.addEventListener("click", (event) => {
  if (!buildingPhotoMenu?.classList.contains("open")) {
    return;
  }
  const target = event.target instanceof Element ? event.target : null;
  if (target && (target.closest(".building-avatar-wrap") || target === buildingAvatar)) {
    return;
  }
  setBuildingPhotoMenuOpen(false);
});
closeBuildingModal?.addEventListener("click", closeBuildingEditor);
buildingForm?.addEventListener("submit", saveBuildingDetails);
deleteBuildingButton?.addEventListener("click", () => deleteActiveBuilding(false));
if (settingsButton) {
  settingsButton.addEventListener("click", openSettingsModal);
}
reportsButton?.addEventListener("click", openReportsModal);
closeReportsModal?.addEventListener("click", closeReports);
reportType?.addEventListener("change", updateReportFormVisibility);
exportReportPdf?.addEventListener("click", downloadPdfReport);
printReport?.addEventListener("click", printSelectedReport);
if (analyticsButton) {
  analyticsButton.addEventListener("click", openAnalyticsModal);
}
if (generateInvoicesButton) {
  generateInvoicesButton.addEventListener("click", generateMonthlyInvoices);
}
if (sendPendingInvoicesButton) {
  sendPendingInvoicesButton.addEventListener("click", sendAllPendingInvoices);
}
if (closeSettingsModal) {
  closeSettingsModal.addEventListener("click", closeSettings);
}
if (closeAnalyticsModal) {
  closeAnalyticsModal.addEventListener("click", closeAnalytics);
}
if (settingsForm) {
  settingsForm.addEventListener("submit", saveSettings);
}
if (dashboardVisibilitySettings) {
  dashboardVisibilitySettings.addEventListener("change", updateDashboardVisibilityFromForm);
}
reminderAudience?.addEventListener("change", updateInvoiceReminderSettingsFromForm);
reminderTiming?.addEventListener("change", updateInvoiceReminderSettingsFromForm);
manageCommonMeterExclusions?.addEventListener("click", () => {
  commonMeterExclusionsPanel?.classList.toggle("hidden");
  ensureCommonMeterExclusionDataLoaded().then(renderCommonMeterExclusions);
});
commonMeterExclusionsPanel?.addEventListener("change", (event) => {
  const input = event.target instanceof HTMLInputElement ? event.target : null;
  if (input && (input === commonRoomExclusionSearch || input === commonTenantExclusionSearch)) {
    renderCommonMeterExclusions();
  }
});
commonRoomExclusionSearch?.addEventListener("input", renderCommonMeterExclusions);
commonTenantExclusionSearch?.addEventListener("input", renderCommonMeterExclusions);
addCommonRoomExclusion?.addEventListener("click", (event) => {
  event.preventDefault();
  addCommonMeterExclusion("room", commonRoomExclusionSelect?.value);
});
addCommonTenantExclusion?.addEventListener("click", (event) => {
  event.preventDefault();
  addCommonMeterExclusion("tenant", commonTenantExclusionSelect?.value);
});
commonMeterExclusionsPanel?.addEventListener("click", (event) => {
  const button = event.target instanceof Element ? event.target.closest("[data-remove-common-exclusion-type]") : null;
  if (!button) {
    return;
  }
  event.preventDefault();
  removeCommonMeterExclusion(button.dataset.removeCommonExclusionType, button.dataset.removeCommonExclusionValue);
});
if (showBuildingEditOption) {
  showBuildingEditOption.addEventListener("change", updateBuildingSettingsFromForm);
}
appearanceTheme?.addEventListener("change", updateAppearanceThemeFromForm);
appearanceAccentColor?.addEventListener("input", handleAppearanceAccentChange);
if (electricityModeRoom) {
  electricityModeRoom.addEventListener("change", () => {
    dashboardSettings = {
      ...dashboardSettings,
      electricityTrackingMode: "room"
    };
    applyElectricityBillingState();
    loadSharedMeterGroups().catch(privateDiagnostics.error);
    loadCommonMeterEntries().catch(privateDiagnostics.error);
  });
}
if (electricityModeTenant) {
  electricityModeTenant.addEventListener("change", () => {
    dashboardSettings = {
      ...dashboardSettings,
      electricityTrackingMode: "tenant"
    };
    applyElectricityBillingState();
    loadSharedMeterGroups().catch(privateDiagnostics.error);
    loadCommonMeterEntries().catch(privateDiagnostics.error);
  });
}
if (electricityBillingEnabled) {
  electricityBillingEnabled.addEventListener("change", () => {
    dashboardSettings = {
      ...dashboardSettings,
      electricityBillingEnabled: electricityBillingEnabled.checked
    };
    applyElectricityBillingState();
    loadSharedMeterGroups().catch(privateDiagnostics.error);
    loadCommonMeterEntries().catch(privateDiagnostics.error);
  });
}
commonMeterBillingEnabled?.addEventListener("change", () => {
  dashboardSettings = {
    ...dashboardSettings,
    commonMeterBillingEnabled: commonMeterBillingEnabled.checked
  };
  applyElectricityBillingState();
  loadCommonMeterEntries().catch(privateDiagnostics.error);
});
commonMeterDistributionMethod?.addEventListener("change", () => {
  dashboardSettings = {
    ...dashboardSettings,
    commonMeterDistributionMethod: commonMeterDistributionMethod.value === "occupied-rooms" ? "occupied-rooms" : "occupied-tenants"
  };
});
if (electricityBillingTypeRoom) {
  electricityBillingTypeRoom.addEventListener("change", () => {
    dashboardSettings = {
      ...dashboardSettings,
      electricityBillingType: "individual-room"
    };
    applyElectricityBillingState();
  });
}
if (electricityBillingTypeShared) {
  electricityBillingTypeShared.addEventListener("change", () => {
    dashboardSettings = {
      ...dashboardSettings,
      electricityBillingType: "shared-meter-groups"
    };
    applyElectricityBillingState();
    loadSharedMeterGroups().catch(privateDiagnostics.error);
  });
}
document.addEventListener("click", (event) => {
  const clickTarget = event.target instanceof Element ? event.target : event.target?.parentElement;
  if (!clickTarget) {
    return;
  }

  const markPaidButton = clickTarget.closest(".mark-paid-btn");
  if (markPaidButton) {
    event.preventDefault();
    privateDiagnostics.log("Mark Paid clicked");
    const invoiceId = markPaidButton.dataset.invoiceId;
    privateDiagnostics.log(invoiceId);
    openPaymentSettlement(invoiceId, "full");
    return;
  }

  const recordPaymentButton = clickTarget.closest(".record-payment-btn");
  if (recordPaymentButton) {
    event.preventDefault();
    privateDiagnostics.log("Record Payment clicked");
    const invoiceId = recordPaymentButton.dataset.invoiceId;
    privateDiagnostics.log(invoiceId);
    openPaymentSettlement(invoiceId, "partial");
    return;
  }

  const reversePaymentButton = clickTarget.closest(".reverse-payment-btn");
  if (reversePaymentButton) {
    event.preventDefault();
    event.stopPropagation();
    const invoiceId = reversePaymentButton.dataset.invoiceId;
    const paymentId = reversePaymentButton.dataset.paymentId;
    privateDiagnostics.log("[undo-payment] button clicked");
    privateDiagnostics.log("[undo-payment] invoice id", invoiceId);
    privateDiagnostics.log("[undo-payment] payment id", paymentId);
    reverseInvoicePayment(invoiceId, paymentId);
  }
}, true);
if (currentInvoiceTabButton) {
  currentInvoiceTabButton.addEventListener("click", () => switchInvoiceTab("current"));
}
if (invoiceHistoryTabButton) {
  invoiceHistoryTabButton.addEventListener("click", () => switchInvoiceTab("history"));
}
personalTabButton.addEventListener("click", () => switchModalTab("personal"));
rentTabButton.addEventListener("click", () => switchModalTab("rent"));
electricityTabButton.addEventListener("click", () => switchModalTab("electricity"));
documentsTabButton.addEventListener("click", () => switchModalTab("documents"));
notesTabButton.addEventListener("click", () => switchModalTab("notes"));
toggleReadingForm.addEventListener("click", () => {
  readingForm.classList.toggle("hidden");
});
readingPrevious.addEventListener("input", updateReadingPreview);
readingCurrent.addEventListener("input", updateReadingPreview);
readingRate.addEventListener("input", updateReadingPreview);
readingForm.addEventListener("submit", saveElectricityReading);
roomReadingCurrent?.addEventListener("input", updateRoomReadingPreview);
roomReadingRate?.addEventListener("input", updateRoomReadingPreview);
for (const id of ["roomReadingPrevious", "roomMeterReplaced", "roomOldMeterClosing", "roomNewMeterOpening"]) {
  document.getElementById(id)?.addEventListener("input", updateRoomReadingPreview);
}
roomReadingForm?.addEventListener("submit", saveRoomReadingFromModal);
closeRoomReadingModal?.addEventListener("click", closeRoomReading);
cancelRoomReading?.addEventListener("click", closeRoomReading);
toggleSharedMeterForm?.addEventListener("click", () => {
  sharedMeterForm?.classList.toggle("hidden");
  renderSharedLinkedRoomOptions();
  updateSharedMeterPreview();
});
sharedPreviousReading?.addEventListener("input", updateSharedMeterPreview);
sharedCurrentReading?.addEventListener("input", updateSharedMeterPreview);
sharedRatePerUnit?.addEventListener("input", updateSharedMeterPreview);
sharedMeterForm?.addEventListener("submit", saveSharedMeterGroup);
toggleCommonMeterForm?.addEventListener("click", () => {
  if (commonMeterMonth && !commonMeterMonth.value) {
    commonMeterMonth.value = getCurrentMonth();
  }
  commonMeterForm?.classList.toggle("hidden");
  updateCommonMeterPreview();
});
commonPreviousReading?.addEventListener("input", updateCommonMeterPreview);
commonCurrentReading?.addEventListener("input", updateCommonMeterPreview);
commonRatePerUnit?.addEventListener("input", updateCommonMeterPreview);
commonMeterForm?.addEventListener("submit", saveCommonMeterEntry);
tenantNotesForm.addEventListener("submit", saveTenantNotes);
notesHistoryForm.addEventListener("submit", saveHistoryNote);
closeNotesModal.addEventListener("click", closeSharedNotesModal);
if (closeInvoiceModal) {
  closeInvoiceModal.addEventListener("click", closeInvoices);
}
closePaymentSettlementModal?.addEventListener("click", closePaymentSettlement);
cancelPaymentSettlement?.addEventListener("click", closePaymentSettlement);
paymentSettlementForm?.addEventListener("submit", submitPaymentSettlement);
paymentSettlementForm?.addEventListener("change", (event) => {
  if (event.target && event.target.name === "settlementType") {
    updateSettlementFields();
  }
});
closeVacateTenantModal?.addEventListener("click", closeVacateModal);
cancelVacateTenant?.addEventListener("click", closeVacateModal);
vacateTenantForm?.addEventListener("submit", submitVacateTenant);
vacateOtherCharges?.addEventListener("input", updateVacateSettlementPreview);
modalUpdateRentButton.addEventListener("click", () => {
  const tenant = getActiveModalTenant();
  if (tenant) {
    closeTenantModal();
    startEditTenant(tenant);
  }
});

closeModal.addEventListener("click", closeTenantModal);

tenantModal.addEventListener("click", (event) => {
  if (event.target === tenantModal) {
    closeTenantModal();
  }
});

notesModal.addEventListener("click", (event) => {
  if (event.target === notesModal) {
    closeSharedNotesModal();
  }
});

if (invoiceModal) {
  invoiceModal.addEventListener("click", (event) => {
    if (event.target === invoiceModal) {
      closeInvoices();
    }
  });
}

if (paymentSettlementModal) {
  paymentSettlementModal.addEventListener("click", (event) => {
    if (event.target === paymentSettlementModal) {
      closePaymentSettlement();
    }
  });
}

if (vacateTenantModal) {
  vacateTenantModal.addEventListener("click", (event) => {
    if (event.target === vacateTenantModal) {
      closeVacateModal();
    }
  });
}

if (roomReadingModal) {
  roomReadingModal.addEventListener("click", (event) => {
    if (event.target === roomReadingModal) {
      closeRoomReading();
    }
  });
}

if (settingsModal) {
  settingsModal.addEventListener("click", (event) => {
    if (event.target === settingsModal) {
      closeSettings();
    }
  });
}

if (reportsModal) {
  reportsModal.addEventListener("click", (event) => {
    if (event.target === reportsModal) {
      closeReports();
    }
  });
}

if (buildingModal) {
  buildingModal.addEventListener("click", (event) => {
    if (event.target === buildingModal) {
      closeBuildingEditor();
    }
  });
}

if (visualAnalyticsModal) {
  visualAnalyticsModal.addEventListener("click", (event) => {
    if (event.target === visualAnalyticsModal) {
      closeAnalytics();
    }
  });
}

updateFinalSalaryPreview();
updateBedCapacityFromRoomType();
resetRoomForm();
resetExpenseForm();
updateExpenseFilterVisibility();
refreshPage().catch(() => {
  // The session client redirects when a startup request loses authentication.
});
