// Legacy diagnostics include entire financial/tenant payloads. Suppress them
// until a structured, redacted audit trail is introduced in the later phase.
module.exports = {
  log() {},
  warn() {},
  error() { process.stderr.write('[application] An operation failed.\n'); }
};
