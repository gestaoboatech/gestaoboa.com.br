import React, { useEffect, useRef, useState } from "react";

interface LazyVideoProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src: string;
}

// Só baixa o vídeo quando ele se aproxima da tela para não atrasar o carregamento inicial.
const LazyVideo: React.FC<LazyVideoProps> = ({
  src,
  poster,
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
  preload = "none",
  "aria-label": ariaLabel = "Demonstração do aplicativo Gestão Boa",
  ...rest
}) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      autoPlay={autoPlay}
      muted={muted}
      loop={loop}
      playsInline={playsInline}
      preload={preload}
      poster={poster}
      aria-label={ariaLabel}
      {...rest}
    >
      {load && <source src={src} type="video/mp4" />}
    </video>
  );
};

export default LazyVideo;
