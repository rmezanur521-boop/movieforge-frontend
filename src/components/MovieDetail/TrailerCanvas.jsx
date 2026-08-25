import { useEffect, useRef, useState } from "react";

function drawFrame(ctx, width, height, title, trailer, progress) {
  const { animationStyle, primaryColor, secondaryColor } = trailer;

  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, primaryColor);
  gradient.addColorStop(1, secondaryColor);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 32px sans-serif";

  if (animationStyle === "slide-fade") {
    const offset = (1 - progress) * 60;
    ctx.globalAlpha = progress;
    ctx.fillText(title, width / 2, height / 2 + offset);
    ctx.globalAlpha = 1;
  } else if (animationStyle === "zoom-pulse") {
    const scale = 0.8 + Math.sin(progress * Math.PI) * 0.3;
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(scale, scale);
    ctx.fillText(title, 0, 0);
    ctx.restore();
  } else if (animationStyle === "typewriter") {
    const chars = Math.floor(title.length * progress);
    ctx.fillText(title.slice(0, chars), width / 2, height / 2);
  } else {
    const angle = (1 - progress) * Math.PI;
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.rotate(angle * 0.15);
    ctx.globalAlpha = progress;
    ctx.fillText(title, 0, 0);
    ctx.restore();
  }
}

export default function TrailerCanvas({ title, trailer }) {
  const canvasRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    drawFrame(ctx, canvas.width, canvas.height, title, trailer, 1);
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
      drawFrame(ctx, canvas.width, canvas.height, title, trailer, progress);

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
