import React, { useEffect, useRef, useState } from "react";
import { whenLoaderGone } from "../../appLoader";

// Animates a number from 0 to `end` when it scrolls into view.
const CountUp = ({ end, decimals = 0, prefix = "", suffix = "", duration = 1600 }) => {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      setValue(end);
      return undefined;
    }

    let frame = null;
    let cancelled = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let start = null;
      const tick = (now) => {
        if (start === null) start = now;
        const t = Math.min(Math.max((now - start) / duration, 0), 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setValue(end * eased);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });

    // Hold the count until the intro loader has faded out.
    whenLoaderGone().then(() => {
      if (!cancelled) observer.observe(node);
    });
    return () => {
      cancelled = true;
      observer.disconnect();
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [end, duration]);

  const formatted = value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref}>
      <span className="visually-hidden">{`${prefix}${end.toLocaleString("en-US")}${suffix}`}</span>
      <span aria-hidden="true">
        {prefix}
        {formatted}
        {suffix}
      </span>
    </span>
  );
};

export default CountUp;
