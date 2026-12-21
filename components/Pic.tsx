import type { ImgHTMLAttributes } from "react";

// An <img> that renders nothing when there is no address. A removed photo then simply disappears instead of
// making the browser re-download the page (which is what an empty src does).
export default function Pic(props: ImgHTMLAttributes<HTMLImageElement>) {
  if (!props.src) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt="" {...props} />;
}
