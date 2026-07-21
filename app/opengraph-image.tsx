import { ImageResponse } from "next/og";
import { GitbulaOgImage } from "@/components/gitbula-og-image";
import { getRequestOrigin } from "@/lib/get-request-origin";

export const alt = "Gitbula, the nebula of your GitHub stars";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-dynamic";

export default async function OpenGraphImage() {
  const origin = await getRequestOrigin();

  return new ImageResponse(<GitbulaOgImage origin={origin} />, size);
}
