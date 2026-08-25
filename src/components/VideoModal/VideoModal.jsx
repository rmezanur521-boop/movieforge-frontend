import { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  SkipForward,
  Volume2,
  VolumeX,
  Captions,
  Settings,
  PictureInPicture2,
  Maximize,
  Minimize,
  ChevronLeft,
  ChevronRight,
  X,
  ThumbsUp,
  MessageCircle,
  Star
} from "lucide-react";
import { drawTrailerFrame } from "../../utils/trailerRenderer";

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export default function VideoModal({ movie, onClose, onPrev, onNext }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const audioRef = useRef(null);
  const progressRef = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [muted, setMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showReviews, setShowReviews] = useState(true);

  const duration = movie.trailer.durationMs;

  useEffect(() => {
    progressRef.current = 0;
    setProgress(0);
    setPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [movie.index]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    drawTrailerFrame(ctx, canvas.width, canvas.height, movie.title, movie.trailer, progress || 1);
  }, [movie, progress]);

  useEffect(() => {
    if (!playing) {
      audioRef.current?.pause();
      return;
    }

    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = progressRef.current * (duration / 1000);
      audio.muted = muted;
      audio.play().catch(() => {});
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const start = performance.now() - progressRef.current * duration;
    let frameId;

    function animate(now) {
      const elapsed = now - start;
      const next = Math.min(elapsed / duration, 1);
      progressRef.current = next;
      setProgress(next);
      drawTrailerFrame(ctx, canvas.width, canvas.height, movie.title, movie.trailer, next);

      if (next < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setPlaying(false);
        audio?.pause();
      }
    }

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [playing, movie, duration]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = muted;
    }
  }, [muted]);

  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  function togglePlay() {
    if (progressRef.current >= 1) {
      progressRef.current = 0;
      setProgress(0);
    }
    setPlaying((p) => !p);
  }

  function restart() {
    progressRef.current = 0;
    setProgress(0);
    setPlaying(true);
  }

  function handleSeekClick(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    const clamped = Math.min(Math.max(ratio, 0), 1);
    progressRef.current = clamped;
    setProgress(clamped);
    if (audioRef.current) {
      audioRef.current.currentTime = clamped * (duration / 1000);
    }
  }

  function handleFullscreenToggle() {
    if (isFullscreen) {
      document.exitFullscreen?.();
    } else {
      containerRef.current?.requestFullscreen?.();
    }
  }

  const avgRating = movie.reviews.length
    ? (movie.reviews.reduce((sum, r) => sum + r.rating, 0) / movie.reviews.length).toFixed(1)
    : null;

  return (
    <div className="video-modal-overlay" onClick={onClose}>
      <div className="video-modal" onClick={(e) => e.stopPropagation()}>
        <div className="video-modal-header">
          <div>
            <h2>{movie.title}</h2>
            <div className="video-modal-meta">
              <span>{movie.year}</span>
              <span>•</span>
              <span>{movie.genre}</span>
              <span>•</span>
              <span>
                {Math.floor(movie.runtimeMinutes / 60)}h {movie.runtimeMinutes % 60}m
              </span>
              {avgRating && (
                <>
                  <span>•</span>
                  <span className="rating-badge">
                    <Star size={12} fill="currentColor" /> {avgRating}/5
                  </span>
                </>
              )}
            </div>
          </div>
          <button className="close-icon-btn" onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        <div className="video-player" ref={containerRef}>
          <canvas ref={canvasRef} width={960} height={540} />
          <audio ref={audioRef} src={`/audio/${movie.trailer.musicTrack}`} preload="auto" />

          {onPrev && (
            <button className="nav-side-btn nav-left" onClick={onPrev}>
              <ChevronLeft size={26} />
            </button>
          )}
          {onNext && (
            <button className="nav-side-btn nav-right" onClick={onNext}>
              <ChevronRight size={26} />
            </button>
          )}

          <div className="video-controls">
            <div className="seek-bar" onClick={handleSeekClick}>
              <div className="seek-fill" style={{ width: `${progress * 100}%` }} />
            </div>
            <div className="controls-row">
              <div className="controls-left">
                <button onClick={togglePlay}>
                  {playing ? <Pause size={18} /> : <Play size={18} />}
                </button>
                <button onClick={restart}>
                  <SkipForward size={18} />
                </button>
                <button onClick={() => setMuted((m) => !m)}>
                  {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
                <span className="time-text">
                  {formatTime(progress * duration)} / {formatTime(duration)}
                </span>
              </div>
              <div className="controls-right">
                <button title="Captions">
                  <Captions size={18} />
                </button>
                <button title="Settings">
                  <Settings size={18} />
                </button>
                <button title="Picture in Picture">
                  <PictureInPicture2 size={18} />
                </button>
                <button title="Fullscreen" onClick={handleFullscreenToggle}>
                  {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="video-modal-badges">
          <span className="likes-badge">
            <ThumbsUp size={14} /> {movie.likes} Likes
          </span>
          <button className="reviews-badge" onClick={() => setShowReviews((s) => !s)}>
            <MessageCircle size={14} /> {movie.reviews.length} Reviews
          </button>
        </div>

        {showReviews && (
          <div className="reviews-list">
            {movie.reviews.map((review, i) => (
              <div className="review-row" key={i}>
                <div className="review-avatar">{review.reviewerName.charAt(0)}</div>
                <div className="review-content">
                  <div className="review-top">
                    <span className="review-name">{review.reviewerName}</span>
                    <span className="review-stars">
                      {"★".repeat(review.rating)}
                      {"☆".repeat(5 - review.rating)}
                    </span>
                    <span className="review-date">{review.date}</span>
                  </div>
                  <p>{review.text}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="video-modal-footer">
          <button className="close-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}