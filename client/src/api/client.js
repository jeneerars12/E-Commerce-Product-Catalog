const BASE_URL = '/api/v1';

/**
 * Thin fetch wrapper: builds query strings, parses the API's
 * { status, data, pagination } envelope, and turns failures into
 * regular JS Errors so callers can use try/catch.
 */
async function request(path, { params, ...options } = {}) {
  const url = new URL(BASE_URL + path, window.location.origin);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.set(key, value);
      }
    });
  }

  const res = await fetch(url.pathname + url.search, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const body = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(body.message || `Request failed with status ${res.status}`);
  }
  return body;
}

export const getProducts = (params) => request('/products', { params });
export const getCategories = (params) => request('/categories', { params });
