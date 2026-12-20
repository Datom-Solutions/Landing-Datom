import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "./CircularCarousel.css";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function CircularCarousel({
  items,
  activeIndex = 0,
  onChange,
  reducedMotion = false,
  ariaLabel = "Project gallery",
}) {
  const rootRef = useRef(null);
  const dragRef = useRef(null);
  const [angle, setAngle] = useState(() => -(activeIndex * (360 / Math.max(items.length, 1))));
  const [dragging, setDragging] = useState(false);
  const step = 360 / Math.max(items.length, 1);
  const radius = useMemo(() => clamp(items.length * 102, 520, 820), [items.length]);

  useEffect(() => {
    if (dragRef.current) return;
    setAngle(-(activeIndex * step));
  }, [activeIndex, step]);

  const focusIndex = useCallback(
    (index) => {
      const next = (index + items.length) % items.length;
      setAngle(-(next * step));
      onChange?.(next);
    },
    [items.length, onChange, step]
  );

  const moveBy = useCallback(
    (delta) => focusIndex(activeIndex + delta),
    [activeIndex, focusIndex]
  );

  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragRef.current = { id: event.pointerId, x: event.clientX, angle, moved: false };
    setDragging(true);
    rootRef.current?.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    const delta = event.clientX - drag.x;
    if (Math.abs(delta) > 5) drag.moved = true;
    setAngle(drag.angle + delta * 0.28);
  };

  const handlePointerUp = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    dragRef.current = null;
    setDragging(false);
    const next = Math.round(-angle / step);
    focusIndex(next);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") moveBy(1);
    else if (event.key === "ArrowLeft") moveBy(-1);
    else if (event.key === "Home") focusIndex(0);
    else if (event.key === "End") focusIndex(items.length - 1);
    else return;
    event.preventDefault();
  };

  return (
    <div
      ref={rootRef}
      className={`circular-carousel${dragging ? " is-dragging" : ""}${reducedMotion ? " is-reduced" : ""}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div className="circular-carousel__viewport">
        <div
          className="circular-carousel__ring"
          style={{ transform: `translateZ(-${radius}px) rotateY(${angle}deg)` }}
        >
          {items.map((item, index) => {
            const distance = Math.abs(((index - activeIndex + items.length / 2) % items.length) - items.length / 2);
            return (
              <button
                key={item.id}
                type="button"
                className={`circular-carousel__card${index === activeIndex ? " is-active" : ""}`}
                style={{
                  transform: `translate(-50%, -50%) rotateY(${index * step}deg) translateZ(${radius}px)`,
                  "--card-depth": Math.min(distance * 0.16, 0.55),
                }}
                aria-label={`${item.title}, ${index + 1} of ${items.length}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => focusIndex(index)}
              >
                <img src={item.src} alt={item.alt} draggable="false" loading={index < 3 ? "eager" : "lazy"} />
                <span className="circular-carousel__shade" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default CircularCarousel;
