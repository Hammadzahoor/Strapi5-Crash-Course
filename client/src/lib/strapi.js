export function getStrapiURL() {
  return process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";
}

export function getStrapiMedia(url) {
  if (!url) return null;
  // If the URL is already absolute, return as is
  if (/^https?:\/\//i.test(url)) return url;
  return `${getStrapiURL()}${url}`;
}

export async function fetchAPI(path, { method = "GET", headers = {}, body, next, cache } = {}) {
  const url = new URL(`/api${path.startsWith("/") ? path : `/${path}`}`, getStrapiURL());

  const res = await fetch(url.toString(), {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
    next,
    cache,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Strapi fetch failed ${res.status}: ${text}`);
  }

  return res.json();
}


