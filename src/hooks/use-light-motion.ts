"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/** Reduce parallax/hover intensity on mobile and when user prefers reduced motion. */
export function useLightMotion() {
  const reduced = useReducedMotion();
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return { light: Boolean(reduced) || mobile, reduced: Boolean(reduced), mobile };
}
