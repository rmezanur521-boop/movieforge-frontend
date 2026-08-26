function applyCameraTransform(ctx, width, height, cameraStyle, progress) {
  const cx = width / 2;
  const cy = height / 2;
  ctx.translate(cx, cy);

  switch (cameraStyle) {
    case "zoomIn": {
      const scale = 1 + progress * 0.15;
      ctx.scale(scale, scale);
      break;
    }
    case "zoomOut": {
      const scale = 1.15 - progress * 0.15;
      ctx.scale(scale, scale);
      break;
    }
    case "panLeft": {
      const shift = (progress - 0.5) * width * 0.1;
      ctx.scale(1.12, 1.12);
      ctx.translate(-shift, 0);
      break;
    }
    case "panRight": {
      const shift = (progress - 0.5) * width * 0.1;
      ctx.scale(1.12, 1.12);
      ctx.translate(shift, 0);
      break;
    }
    default:
      break;
  }

  ctx.translate(-cx, -cy);
}

function drawBackground(ctx, width, height, primaryColor, secondaryColor) {
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, primaryColor);
  gradient.addColorStop(1, secondaryColor);
  ctx.fillStyle = gradient;
  ctx.fillRect(-width * 0.25, -height * 0.25, width * 1.5, height * 1.5);
}

function drawLightRays(ctx, width, height, rayCount, raySpin, elapsedSeconds) {
  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.hypot(width, height) * 0.55;
  const baseAngle = elapsedSeconds * raySpin;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(baseAngle);
  ctx.globalCompositeOperation = "lighter";

  for (let i = 0; i < rayCount; i++) {
    const angle = (Math.PI * 2 * i) / rayCount;
    const x2 = Math.cos(angle) * radius;
    const y2 = Math.sin(angle) * radius;

    const grad = ctx.createLinearGradient(0, 0, x2, y2);
    grad.addColorStop(0, "rgba(255,255,255,0.22)");
    grad.addColorStop(1, "rgba(255,255,255,0)");

    ctx.strokeStyle = grad;
    ctx.lineWidth = Math.max(2, width * 0.006);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  ctx.restore();
  ctx.globalCompositeOperation = "source-over";
}

function drawSweep(ctx, width, height, sweepAngleDeg, progress) {
  const angle = (sweepAngleDeg * Math.PI) / 180;
  const diagonal = Math.hypot(width, height);
  const travel = -diagonal + progress * diagonal * 2.4;

  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.rotate(angle);
  ctx.translate(travel, 0);

  const bandWidth = diagonal * 0.12;
  const grad = ctx.createLinearGradient(-bandWidth, 0, bandWidth, 0);
  grad.addColorStop(0, "rgba(255,255,255,0)");
  grad.addColorStop(0.5, "rgba(255,255,255,0.28)");
  grad.addColorStop(1, "rgba(255,255,255,0)");

  ctx.fillStyle = grad;
  ctx.fillRect(-bandWidth, -diagonal, bandWidth * 2, diagonal * 2);
  ctx.restore();
}

function drawVignette(ctx, width, height) {
  const grad = ctx.createRadialGradient(
    width / 2,
    height / 2,
    height * 0.25,
    width / 2,
    height / 2,
    height * 0.78,
  );
  grad.addColorStop(0, "rgba(0,0,0,0)");
  grad.addColorStop(1, "rgba(0,0,0,0.5)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);
}

function drawLetterbox(ctx, width, height) {
  const barHeight = height * 0.07;
  ctx.fillStyle = "rgba(0,0,0,0.6)";
  ctx.fillRect(0, 0, width, barHeight);
  ctx.fillRect(0, height - barHeight, width, barHeight);
}

function drawTitle(ctx, width, height, title, animationStyle, progress) {
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 32px sans-serif";
  ctx.shadowColor = "rgba(0,0,0,0.6)";
  ctx.shadowBlur = 12;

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

  ctx.shadowBlur = 0;
}

export function drawTrailerFrame(ctx, width, height, title, trailer, progress) {
  const {
    animationStyle,
    primaryColor,
    secondaryColor,
    cameraStyle = "zoomIn",
    rayCount = 10,
    raySpin = 0.5,
    sweepAngleDeg = 35,
    durationMs = 6000,
  } = trailer;

  const elapsedSeconds = (progress * durationMs) / 1000;

  ctx.clearRect(0, 0, width, height);

  ctx.save();
  applyCameraTransform(ctx, width, height, cameraStyle, progress);
  drawBackground(ctx, width, height, primaryColor, secondaryColor);
  drawLightRays(ctx, width, height, rayCount, raySpin, elapsedSeconds);
  ctx.restore();

  drawSweep(ctx, width, height, sweepAngleDeg, progress);
  drawVignette(ctx, width, height);
  drawLetterbox(ctx, width, height);
  drawTitle(ctx, width, height, title, animationStyle, progress);
}
