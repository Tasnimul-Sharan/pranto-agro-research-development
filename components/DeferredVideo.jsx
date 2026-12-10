import { useEffect, useRef, useState } from "react";

export default function DeferredVideo({ src, title, referrerPolicy }) {
  const frame = useRef(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setLoad(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setLoad(true);
        observer.disconnect();
      }
    }, { rootMargin: "150px" });

    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frame} className="relative w-full aspect-video rounded-2xl overflow-hidden shadow border border-gray-200 z-0">
      {load && (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={src}
          title={title}
          referrerPolicy={referrerPolicy}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      )}
    </div>
  );
}
