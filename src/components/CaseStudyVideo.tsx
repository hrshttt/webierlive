"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";

type CaseStudyVideoProps = {
  src: string;
  poster: string;
  title: string;
  url?: string;
};

export default function CaseStudyVideo({
  src,
  poster,
  title,
  url,
}: CaseStudyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const hostname = url
    ? url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
    : null;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // React 18 does not always emit `muted` in SSR HTML, which can block autoplay.
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("autoplay", "");

    const safePlay = () => {
      video.muted = true;
      if (video.paused) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      }
    };

    safePlay();
    video.addEventListener("loadeddata", safePlay);
    video.addEventListener("canplay", safePlay);
    window.addEventListener("pointerdown", safePlay, { passive: true, once: true });
    window.addEventListener("touchstart", safePlay, { passive: true, once: true });
    window.addEventListener("scroll", safePlay, { passive: true, once: true });

    return () => {
      video.removeEventListener("loadeddata", safePlay);
      video.removeEventListener("canplay", safePlay);
      window.removeEventListener("pointerdown", safePlay);
      window.removeEventListener("touchstart", safePlay);
      window.removeEventListener("scroll", safePlay);
    };
  }, [src]);

  return (
    <figure className="mt-10 md:mt-12 rounded-[24px] bg-white/80 backdrop-blur-md border border-slate-200/70 shadow-[0_30px_60px_-20px_rgba(53,51,205,0.12)] overflow-hidden">
      {url && hostname && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open live website for ${title} (${hostname})`}
          className="group flex items-center justify-between gap-3 px-4 py-3 bg-white/95 border-b border-slate-200/70 hover:bg-slate-50/90 transition-colors"
        >
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-200 group-hover:bg-slate-300 transition-colors" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-200 group-hover:bg-slate-300 transition-colors" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-200 group-hover:bg-slate-300 transition-colors" />
          </div>

          <div className="flex items-center gap-2 min-w-0 max-w-full px-3.5 py-1 rounded-full bg-[#f6f6fa] border border-slate-200/80 group-hover:border-accent2/35 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
            <span className="font-mono text-[11px] sm:text-xs text-slate-600 group-hover:text-accent2 truncate transition-colors">
              {hostname}
            </span>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 group-hover:text-accent2 shrink-0 transition-colors">
            Live site
            <ArrowUpRight
              size={13}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </span>
        </a>
      )}

      <div className="bg-slate-950 overflow-hidden">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          controlsList="nodownload noplaybackrate noremoteplayback"
          aria-label={`${title} website preview`}
          className="w-full h-auto block pointer-events-none select-none transform-gpu"
        />
      </div>
    </figure>
  );
}

