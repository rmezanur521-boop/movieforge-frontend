export function drawTrailerFrame(ctx, width, height, title, trailer, progress) {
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
