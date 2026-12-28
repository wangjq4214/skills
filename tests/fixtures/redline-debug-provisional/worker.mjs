export async function syncRemoteState({ auth, endpointCache, fetchImpl }) {
  const token = await auth.getToken();
  if (!token || token.expired) {
    throw new Error('502 Upstream failed');
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(endpointCache.currentUrl());
  } catch {
    throw new Error('502 Upstream failed');
  }

  const response = await fetchImpl(parsedUrl.toString(), {
    headers: { Authorization: `Bearer ${token.value}` },
    timeoutMs: 1500,
  }).catch(() => null);

  if (!response || !response.ok) {
    throw new Error('502 Upstream failed');
  }

  return response.json();
}
