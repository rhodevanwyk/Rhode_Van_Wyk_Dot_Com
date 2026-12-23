import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./screen-effect.css";

const FRAME_INTERVAL = 1000 / 14;
const PIXEL_SCALE = 1.5;

export default function ScreenEffect() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) {
      return;
    }

    let lastFrameTime = 0;
    let imageData;

    const drawNoise = () => {
      const { data } = imageData;

      for (let index = 0; index < data.length; index += 4) {
        const shade = Math.floor(Math.random() * 256);
        data[index] = shade;
        data[index + 1] = shade;
        data[index + 2] = shade;
        data[index + 3] = 24 + Math.floor(Math.random() * 64);
      }

      context.putImageData(imageData, 0, 0);
    };

    const resize = () => {
      canvas.width = Math.max(1, Math.ceil(window.innerWidth / PIXEL_SCALE));
      canvas.height = Math.max(1, Math.ceil(window.innerHeight / PIXEL_SCALE));
      imageData = context.createImageData(canvas.width, canvas.height);
      drawNoise();
    };

    const animateNoise = () => {
      const timestamp = performance.now();
      if (timestamp - lastFrameTime < FRAME_INTERVAL) {
        return;
      }

      lastFrameTime = timestamp;
      drawNoise();
    };

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const updateMotion = () => {
      if (motionPreference.matches) {
        gsap.ticker.remove(animateNoise);
      } else {
        lastFrameTime = 0;
        gsap.ticker.add(animateNoise);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    motionPreference.addEventListener("change", updateMotion);
    updateMotion();

    return () => {
      gsap.ticker.remove(animateNoise);
      window.removeEventListener("resize", resize);
      motionPreference.removeEventListener("change", updateMotion);
    };
  }, []);

  return (
    <div className="screen-effect" aria-hidden="true">
      <canvas className="screen-effect__grain" ref={canvasRef} />
    </div>
  );
}
