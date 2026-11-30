// Price entry for a model ID. Dated IDs such as "gpt-5.5-2026-04-23" match their base "gpt-5.5".
export function priceEntry(model, pricing) {
  if (!model) return null;
  if (pricing.models[model]) return pricing.models[model];
  const base = Object.keys(pricing.models)
    .filter((key) => model.startsWith(`${key}-`))
    .sort((a, b) => b.length - a.length)[0];
  return base ? pricing.models[base] : null;
}

export const promptTokens = (r) => (r.input ?? 0) + (r.cacheWrite5m ?? 0) + (r.cacheWrite1h ?? 0) + (r.cacheRead ?? 0);
export const totalTokens = (r) => promptTokens(r) + (r.output ?? 0);

// Estimated USD cost of one record at list price, or null when the model has no price.
export function costOf(r, pricing) {
  const entry = priceEntry(r.model, pricing);
  if (!entry) return null;
  const prompt = promptTokens(r);
  const tier = entry.tiers.find((t) => t.maxPromptTokens === null || prompt <= t.maxPromptTokens);
  const perMillion =
    (r.input ?? 0) * tier.input +
    (r.cacheWrite5m ?? 0) * (tier.cacheWrite5m ?? tier.input) +
    (r.cacheWrite1h ?? 0) * (tier.cacheWrite1h ?? tier.input) +
    (r.cacheRead ?? 0) * tier.cacheRead +
    (r.output ?? 0) * tier.output;
  return perMillion / 1e6;
}
