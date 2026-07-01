import { ImageResponse } from "next/og";
import { OgImageTemplate, ogImageSize, ogImageContentType } from "@/lib/og-image";

export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function OpengraphImage() {
  return new ImageResponse(<OgImageTemplate />, size);
}
