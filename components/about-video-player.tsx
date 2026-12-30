"use client";

import { useRef, useState, useEffect } from "react";
import { Play } from "lucide-react";

interface AboutVideoPlayerProps {
  src: string;
}

export default function AboutVideoPlayer({ src }: AboutVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);

  // Seek slightly into the actual video once metadata loads so the browser displays
  // a real frame from about_video.mp4 as the thumbnail (not a blank frame or fake stock photo).
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      if (!hasStarted && video.duration > 2) {
        try {
          video.currentTime = 2;
        } catch {
          // Ignore seek errors on browsers that defer seeking until playback
        }
      }
    };

    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    return () => {
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, [hasStarted]);

  const handlePlayClick = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!hasStarted) {
      video.currentTime = 0;
      setHasStarted(true);
    }
    video
      .play()
      .then(() => {
        setIsPlaying(true);
        setShowOverlay(false);
      })
      .catch(() => {
        // Hide custom overlay so native HTML5 controls are directly clickable
        setShowOverlay(false);
      });
  };

  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg bg-slate-100">
      <video
        ref={videoRef}
        className="w-full h-full object-contain bg-black"
        controls={hasStarted}
        preload="metadata"
        playsInline
        onPlay={() => {
          setIsPlaying(true);
          setHasStarted(true);
          setShowOverlay(false);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          setHasStarted(false);
          setShowOverlay(true);
          if (videoRef.current && videoRef.current.duration > 2) {
            videoRef.current.currentTime = 2;
          }
        }}
      >
        <source src={`${src}#t=2`} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {showOverlay && !isPlaying && (
        <button
          type="button"
          onClick={handlePlayClick}
          aria-label="Play SkillKwiz About Us video"
          className="absolute inset-0 flex items-center justify-center bg-black/15 hover:bg-black/25 transition-colors cursor-pointer group focus:outline-none focus:ring-2 focus:ring-[#00418d]"
        >
          <span className="w-16 h-16 sm:w-20 sm:h-20 bg-[#00418d] rounded-full flex items-center justify-center shadow-xl transform transition-transform duration-200 group-hover:scale-110">
            <Play className="w-8 h-8 sm:w-10 sm:h-10 text-white ml-1 fill-white" />
          </span>
        </button>
      )}
    </div>
  );
}
