/**
 * Master AI feature flag — set VITE_ENABLE_AI_FEATURES=true to enable all AI surfaces.
 * Disabled by default so users see Coming Soon instead of API errors.
 */
function envFlag(name, defaultValue = false) {
  const raw = import.meta.env[name];
  if (raw === 'true') return true;
  if (raw === 'false') return false;
  return defaultValue;
}

export const ENABLE_AI_FEATURES = envFlag('VITE_ENABLE_AI_FEATURES', false);

export const FEATURE_FLAGS = {
  CHAT: ENABLE_AI_FEATURES,
  WEEKLY_INSIGHTS: ENABLE_AI_FEATURES,
  MYTH_CHECKER: ENABLE_AI_FEATURES,
  AI_REPORTS: ENABLE_AI_FEATURES,
};

export const hasAnyAiFeature = () => ENABLE_AI_FEATURES;

export function isFeatureEnabled(flag) {
  return !!FEATURE_FLAGS[flag];
}
