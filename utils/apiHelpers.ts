export function buildApiUrl(
  baseUrl: string,
  route: string,
  params: Record<string, string | number> = {},
): string {
  let url = route;

  for (const [key, value] of Object.entries(params)) {
    url = url.replace(`{${key}}`, encodeURIComponent(String(value)));
  }

  if (url.includes("{")) {
    throw new Error(`Unresolved API route parameter in: ${url}`);
  }

  return `${baseUrl}${url}`;
}
