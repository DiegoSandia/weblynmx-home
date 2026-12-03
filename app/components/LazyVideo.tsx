'use client';

import { useEffect, useRef, useState } from 'react';

type Source = { src: string; media?: string };

export default function LazyVideo({ className, sources, poster }: { className?: string; sources: Source[]; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          if (video.currentSrc) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '300px 0px' }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!load || !video) return;
    video.load();
    video.play().catch(() => {});
  }, [load]);

  return (
    <video ref={ref} className={className} loop muted playsInline preload="none" poster={poster} aria-hidden="true">
      {load && sources.map((s) => <source key={s.src} src={s.src} media={s.media} type="video/mp4" />)}
    </video>
  );
}
