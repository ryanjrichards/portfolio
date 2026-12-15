import { ImageResponse } from "next/og";
import { BrandMarkSvg } from "./lib/brand-mark";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<BrandMarkSvg size={size.width} />, { ...size });
}
