import { useEffect, useRef, useState } from "react";
import { drawTrailerFrame } from "../../utils/trailerRenderer";

export default function TrailerCanvas({ title, trailer }) {
  const canvasRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    drawTrailerFrame(ctx, canvas.width, canvas.height, title, trailer, 1);
  }, [title, trailer]);

  useEffect(() => {
    if (!playing) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const start = performance.now();
    let frameId;

    function animate(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / trailer.durationMs, 1);
      drawTrailerFrame(ctx, canvas.width, canvas.height, title, trailer, progress);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setPlaying(false);
      }
    }

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [playing, title, trailer]);

  return (
    <div className="trailer-canvas-wrapper">
      <canvas ref={canvasRef} width={480} height={270} />
      <button onClick={() => setPlaying(true)} disabled={playing}>
        {playing ? "Playing..." : "▶ Play Trailer"}
      </button>
    </div>
  );
}