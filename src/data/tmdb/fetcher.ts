import camelcaseKeys from "camelcase-keys";
import { camelToSnake } from "@/lib/text.ts";

const BASE_URL = process.env.TMDB_BASE_URL;
const ACCESS_TOKEN = process.env.TMDB_ACCESS_TOKEN;

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

async function request<T>(
  method: HttpMethod,
  endpoint: string,
  body?: unknown,
): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers: {
      Authorization: `Bearer ${ACCESS_TOKEN}`,
      Accept: "application/json",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  if (!res.ok) {
    console.log(res);
    throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  }

  return camelcaseKeys(await res.json(), { deep: true }) as Promise<T>;
}

function paramsToQuery(params: Record<string, unknown>): URLSearchParams {
  const q = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      if (
        typeof value === "string" ||
        typeof value === "number" ||
        typeof value === "boolean"
      ) {
        q.append(camelToSnake(key), String(value));
      } else {
        throw new Error(
          `Invalid query param for key "${key}": Only string, number, or boolean are allowed.`,
        );
      }
    }
  }

  return q;
}

export default {
  get: <T>(endpoint: string, params?: Record<string, unknown>) =>
    request<T>(
      "GET",
      `${endpoint}${params ? `?${paramsToQuery(params)}` : ""}`,
    ),
  post: <T>(endpoint: string, body: unknown) =>
    request<T>("POST", endpoint, body),
  put: <T>(endpoint: string, body: unknown) =>
    request<T>("PUT", endpoint, body),
  delete: <T>(endpoint: string) => request<T>("DELETE", endpoint),
};
