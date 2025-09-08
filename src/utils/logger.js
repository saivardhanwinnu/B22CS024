// utils/logger.js
export const logEvent = (eventType, details) => {
  const timestamp = new Date().toISOString();
  console.log(`[LOG] ${timestamp} | ${eventType}:`, details);
};
