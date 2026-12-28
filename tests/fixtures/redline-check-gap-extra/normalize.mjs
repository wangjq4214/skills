const history = [];

export function normalizeLabel(text) {
  const normalized = text.trim().toLowerCase();
  history.push(normalized);
  return normalized;
}

export function getHistory() {
  return [...history];
}
