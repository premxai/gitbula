import { headers } from "next/headers";

export async function getRequestOrigin() {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host");

  if (!host) {
    return process.env.NEXT_PUBLIC_APP_URL ?? "https://gitbula.xyz";
  }

  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");

  return `${protocol}://${host}`;
}
