import { useCallback, useRef, useState } from 'react';

const videos = [
  { src: '/work-showcase/The Monostroke.mp4', label: 'The Monostroke' },
  { src: '/work-showcase/CDR.mp4', label: 'CDR' },
];

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ startX: 0, startTranslate: 0, isDragging: false });

  const goTo = useCallback((index: number) => {
    if (index < 0 || index >= videos.length) return;
    setActiveIndex(index);
    const track = trackRef.current;
    if (track) {
      track.style.transition = 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)';
      track.style.transform = `translateX(-${index * 100}%)`;
    }
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transition = 'none';
    track.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startTranslate: activeIndex,
      isDragging: true,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current.isDragging) return;
    const track = trackRef.current;
    if (!track) return;
    const delta = (e.clientX - dragRef.current.startX) / track.clientWidth;
    const translate = dragRef.current.startTranslate - delta;
    track.style.transform = `translateX(-${translate * 100}%)`;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!dragRef.current.isDragging) return;
    dragRef.current.isDragging = false;
    const track = trackRef.current;
    if (!track) return;

    const delta = e.clientX - dragRef.current.startX;
    const threshold = track.clientWidth * 0.2;

    track.style.transition = 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)';

    if (Math.abs(delta) > threshold) {
      const newIndex = delta < 0 ? activeIndex + 1 : activeIndex - 1;
      if (newIndex >= 0 && newIndex < videos.length) {
        setActiveIndex(newIndex);
        track.style.transform = `translateX(-${newIndex * 100}%)`;
      } else {
        track.style.transform = `translateX(-${activeIndex * 100}%)`;
      }
    } else {
      track.style.transform = `translateX(-${activeIndex * 100}%)`;
    }
  };

  const isPrevDisabled = activeIndex === 0;
  const isNextDisabled = activeIndex === videos.length - 1;

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-8 text-left">
        <div>
          <h2 className="text-accent text-sm font-bold tracking-[0.3em] uppercase mb-4">
            Selected Works
          </h2>
          <h3 className="text-5xl md:text-7xl font-serif">
            Our <span className="italic">Designs</span>
          </h3>
        </div>
        <p className="max-w-md opacity-60 text-lg">
          A collection of our most challenging and rewarding projects, where 
          creativity meets technical excellence.
        </p>
      </div>

      <div className="relative select-none">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          disabled={isPrevDisabled}
          aria-label="Show previous project"
          className="works-carousel-arrow works-carousel-arrow-left"
        >
          ‹
        </button>

        <div
          className="rounded-2xl overflow-hidden border border-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.42)]"
          style={{ touchAction: 'pan-y' }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <div
            ref={trackRef}
            className="flex"
            style={{
              transform: `translateX(-${activeIndex * 100}%)`,
              transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {videos.map((video, i) => (
              <div key={i} className="flex-[0_0_100%] min-w-0">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full object-cover pointer-events-none"
                  style={{ aspectRatio: '16 / 9', display: 'block' }}
                >
                  <source src={video.src} type="video/mp4" />
                </video>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => goTo(activeIndex + 1)}
          disabled={isNextDisabled}
          aria-label="Show next project"
          className="works-carousel-arrow works-carousel-arrow-right"
        >
          ›
        </button>

        <div className="mt-5 flex items-center justify-center gap-2">
          {videos.map((_, index) => (
            <span
              key={index}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === activeIndex ? 'w-8 bg-accent' : 'w-3 bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
