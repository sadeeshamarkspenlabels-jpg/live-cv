import { useEffect, useMemo, useRef, useState } from "react";

/**
 * Scales a fixed-width page (A4) to fit the container width on screen.
 * - baseWidthPx: content's natural width in pixels (A4 at 96dpi ≈ 794px)
 * Returns { scale, outerRef, innerStyle, outerStyle }
 */
export function useScaleToFit(baseWidthPx = 794) {
  const outerRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (!outerRef.current) return;
    const ro = new ResizeObserver(() => {
      const w = outerRef.current.clientWidth || 1;
      const s = Math.min(1, w / baseWidthPx);
      setScale(s);
    });
    ro.observe(outerRef.current);
    return () => ro.disconnect();
  }, [baseWidthPx]);

  // height placeholder so the scaled content doesn’t collapse layout
  const innerStyle = useMemo(
    () => ({
      width: `${baseWidthPx}px`,
      transform: `scale(${scale})`,
      transformOrigin: "top left",
    }),
    [scale, baseWidthPx]
  );

  const outerStyle = useMemo(
    () => ({
      position: "relative",
      height: `calc(${(297/210) * baseWidthPx}px * ${scale})`, // A4 aspect ratio (297/210)
    }),
    [scale, baseWidthPx]
  );

  return { scale, outerRef, innerStyle, outerStyle };
}
