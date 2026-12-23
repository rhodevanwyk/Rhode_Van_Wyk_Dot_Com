import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";

const BASE_GRAIN_OPACITY = 0.3;
const MAX_SCROLL_VELOCITY = 24;

export default function SmoothScroll() {
  useEffect(() => {
    const grain = document.querySelector(".screen-effect__grain");

    if (!grain) {
      return;
    }

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const setOpacity = gsap.quickTo(grain, "opacity", {
      duration: 0.12,
      ease: "power2.out",
    });
    const setX = gsap.quickTo(grain, "x", {
      duration: 0.06,
      ease: "power2.out",
    });
    const setScaleX = gsap.quickTo(grain, "scaleX", {
      duration: 0.08,
      ease: "power2.out",
    });

    let lenis = null;

    const onScroll = ({ velocity, direction }) => {
      const intensity = Math.min(
        Math.abs(velocity) / MAX_SCROLL_VELOCITY,
        1,
      );

      setOpacity(BASE_GRAIN_OPACITY + intensity * 0.45);
      setX(direction * intensity * 4);
      setScaleX(1 + intensity * 0.012);
    };

    const stopLenis = () => {
      if (!lenis) {
        return;
      }

      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenis = null;

      setOpacity(BASE_GRAIN_OPACITY);
      setX(0);
      setScaleX(1);
    };

    const updateMotionPreference = () => {
      if (motionPreference.matches) {
        stopLenis();
        return;
      }

      if (lenis) {
        return;
      }

      lenis = new Lenis({
        anchors: true,
        autoRaf: true,
        lerp: 0.11,
      });
      lenis.on("scroll", onScroll);
    };

    motionPreference.addEventListener("change", updateMotionPreference);
    updateMotionPreference();

    return () => {
      motionPreference.removeEventListener("change", updateMotionPreference);
      stopLenis();
      gsap.killTweensOf(grain);
      gsap.set(grain, { clearProps: "transform,opacity" });
    };
  }, []);

  return null;
}
