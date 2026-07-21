import { ImageResponse } from "next/og";
import { GitbulaOgImage } from "@/components/gitbula-og-image";
import { getRequestOrigin } from "@/lib/get-request-origin";

export const alt = "A GitHub star collection on Gitbula";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type ImageProps = {
  params: Promise<{ username: string }>;
};

export default async function OpenGraphImage({ params }: ImageProps) {
  const { username } = await params;
  const origin = await getRequestOrigin();

  return new ImageResponse(
    <GitbulaOgImage
      origin={origin}
      username={decodeURIComponent(username)}
    />,
    size,
  );
}
