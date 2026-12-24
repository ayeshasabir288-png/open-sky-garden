import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

/** Media URLs use the current deployment origin; canonical URLs stay fixed separately. */
export const directoryOrigin = createServerFn({ method: "GET" }).handler(() => {
  const request = getRequest();
  const url = new URL(request.url);
  const host = url.hostname === "localhost" ? request.headers.get("x-forwarded-host") : null;
  return host ? `https://${host}` : url.origin;
});
