const SCALE = 1000000n;

function ticks(value) {
  if (!["number", "string"].includes(typeof value)) throw new Error("Enter a valid non-negative decimal.");
  const match = /^(\d{1,8})(?:\.(\d{1,6}))?$/.exec(String(value).trim());
  if (!match) throw new Error("Enter non-negative readings and rates with up to six decimal places.");
  return BigInt(match[1]) * SCALE + BigInt((match[2] || "").padEnd(6, "0"));
}

function calculate(previous, current, rate) {
  const opening = ticks(previous);
  const closing = ticks(current);
  if (closing < opening) throw new Error("Current meter reading cannot be less than previous reading.");
  const units = closing - opening;
  return { previousReading: Number(opening) / Number(SCALE), currentReading: Number(closing) / Number(SCALE),
    ...priceUnits(units, rate) };
}

function priceUnits(units, rate) {
  const price = ticks(rate);
  const divisor = SCALE * SCALE;
  const total = (units * price * 100n + divisor / 2n) / divisor;
  if (total > 999999999999999n) throw new Error("Electricity bill exceeds the supported amount.");
  return {
    unitsUsed: Number(units) / Number(SCALE), rate: Number(price) / Number(SCALE),
    totalPaise: Number(total), totalBill: Number(total) / 100
  };
}

function divide(total, ids) {
  const keys = [...new Set(ids.map(String))].sort();
  if (!keys.length) return [];
  const remainder = total % keys.length;
  return keys.map((id, index) => ({ id, amountPaise: Math.floor(total / keys.length) + Number(index < remainder) }));
}

function allocate(total, tenants, method) {
  if (method !== "occupied-rooms") return divide(total, tenants.map(item => item.id));
  const rooms = new Map();
  for (const tenant of tenants) {
    const room = String(tenant.room || "").trim();
    if (!room) continue;
    if (!rooms.has(room)) rooms.set(room, []);
    rooms.get(room).push(tenant.id);
  }
  return divide(total, [...rooms.keys()]).flatMap(room => divide(room.amountPaise, rooms.get(room.id)));
}

function validMonth(value) {
  return typeof value === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
}

function replacement(previous, oldClosing, newOpening, current, rate, reason) {
  if (typeof reason !== "string" || !reason.trim() || reason.length > 500) throw new Error("Enter a reason for the meter replacement.");
  const oldUnits = ticks(oldClosing) - ticks(previous);
  const newUnits = ticks(current) - ticks(newOpening);
  if (oldUnits < 0 || newUnits < 0) throw new Error("Each meter closing must be at least its opening reading.");
  return {
    previousReading: Number(ticks(previous)) / Number(SCALE), currentReading: Number(ticks(current)) / Number(SCALE),
    ...priceUnits(oldUnits + newUnits, rate),
    meterReplacement: { oldClosing: Number(ticks(oldClosing)) / Number(SCALE),
      newOpening: Number(ticks(newOpening)) / Number(SCALE), reason: reason.trim() }
  };
}

module.exports = { ticks, calculate, allocate, validMonth, replacement };
