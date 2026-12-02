export async function api<T = unknown>(payload: Record<string, unknown>): Promise<T> {
  const response = await fetch('/api/hub', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    cache: 'no-store',
  });

  const body: { ok?: boolean; data?: T; error?: string } = await response.json();
  if (!response.ok || !body.ok) {
    throw new Error(body.error || 'Request failed.');
  }
  return body.data as T;
}
