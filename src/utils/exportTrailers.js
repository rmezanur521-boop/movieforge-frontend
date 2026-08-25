import JSZip from "jszip";
import { drawTrailerFrame } from "./trailerRenderer";

function sanitizeFileName(title) {
  return title.replace(/[^a-z0-9]/gi, "_").toLowerCase();
}

function recordMovieTrailer(movie) {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement("canvas");
    canvas.width = 480;
    canvas.height = 270;
    const ctx = canvas.getContext("2d");

    const stream = canvas.captureStream(30);
    const recorder = new MediaRecorder(stream, { mimeType: "video/webm" });
    const chunks = [];

    recorder.ondataavailable = (e) => chunks.push(e.data);
    recorder.onstop = () => resolve(new Blob(chunks, { type: "video/webm" }));
    recorder.onerror = reject;

    recorder.start();

    const start = performance.now();
    function animate(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / movie.trailer.durationMs, 1);
      drawTrailerFrame(
        ctx,
        canvas.width,
        canvas.height,
        movie.title,
        movie.trailer,
        progress,
      );

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        recorder.stop();
      }
    }

    requestAnimationFrame(animate);
  });
}

export async function exportTrailersAsZip(movies, onProgress) {
  const zip = new JSZip();

  for (let i = 0; i < movies.length; i++) {
    const movie = movies[i];
    const blob = await recordMovieTrailer(movie);
    zip.file(`${sanitizeFileName(movie.title)}.webm`, blob);
    onProgress?.(i + 1, movies.length);
  }

  const zipBlob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(zipBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "movie-trailers.zip";
  link.click();
  URL.revokeObjectURL(url);
}
