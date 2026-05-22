let sessionAccessToken: string | null = null;

export function setSessionAccessToken(token: string | null) {
  sessionAccessToken = token;
}

export async function authFetch(
  url: string,
  options: RequestInit = {}
): Promise<Response> {
  const headers = new Headers(options.headers);
  if (sessionAccessToken) {
    headers.set("Authorization", `Bearer ${sessionAccessToken}`);
  }
  return fetch(url, { ...options, headers });
}
