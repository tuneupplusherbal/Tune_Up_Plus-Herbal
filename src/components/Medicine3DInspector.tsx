import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  RotateCw,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  Move3d,
  ShoppingCart,
} from 'lucide-react';

export interface InspectorView {
  id: string;
  src: string;
  title: string;
  subtitle: string;
}

interface Medicine3DInspectorProps {
  views: InspectorView[];
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart?: () => void;
}

/**
 * Lightweight 3D Medicine Inspector Modal.
 * Supports drag-to-rotate, mouse wheel scroll inspection, click angle steps,
 * and smooth zoom using strictly GPU-composited CSS 3D transforms (no WebGL).
 */
export default function Medicine3DInspector({
  views,
  initialIndex = 0,
  isOpen,
  onClose,
  onAddToCart,
}: Medicine3DInspectorProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [rotY, setRotY] = useState(0);
  const [rotX, setRotX] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; ry: number; rx: number } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveIndex(initialIndex);
      setRotY(0);
      setRotX(0);
      setZoom(1);
    }
  }, [isOpen, initialIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleStepAngle(1);
      if (e.key === 'ArrowLeft') handleStepAngle(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeIndex, views.length]);

  if (!isOpen || views.length === 0) return null;

  const activeView = views[activeIndex] || views[0];

  const handleStepAngle = (dir: 1 | -1) => {
    setActiveIndex((prev) => (prev + dir + views.length) % views.length);
    setRotY(0);
    setRotX(0);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, ry: rotY, rx: rotX };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const nextY = Math.max(-28, Math.min(28, dragStartRef.current.ry + dx * 0.22));
    const nextX = Math.max(-18, Math.min(18, dragStartRef.current.rx - dy * 0.16));
    setRotY(nextY);
    setRotX(nextX);

    // Subtle auto-switch to next/prev view when dragged strongly
    if (Math.abs(dx) > 140) {
      handleStepAngle(dx < 0 ? 1 : -1);
      dragStartRef.current = { x: e.clientX, y: e.clientY, ry: 0, rx: 0 };
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    dragStartRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (Math.abs(e.deltaY) > 18) {
      handleStepAngle(e.deltaY > 0 ? 1 : -1);
    }
  };

  const resetView = () => {
    setRotX(0);
    setRotY(0);
    setZoom(1);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive 3D Medicine Viewer"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0b2417]/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#dfece3] flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#dfece3] flex items-center justify-between gap-4 bg-[#f7fbf8]">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1e7a48]">
              <Move3d className="w-4 h-4 shrink-0" />
              <span>Interactive 3D View · Drag or Scroll to Inspect</span>
            </div>
            <h3 className="text-lg font-bold text-[#0f4c2f] truncate mt-0.5">
              {activeView.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close 3D Viewer"
            className="w-10 h-10 rounded-full bg-white border border-[#dfece3] text-[#0f4c2f] hover:bg-[#0f4c2f] hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3D Interactive Stage */}
        <div
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative flex-1 min-h-[320px] sm:min-h-[420px] bg-gradient-to-b from-white via-[#f3fbf6] to-[#e9f5ed] flex items-center justify-center p-6 overflow-hidden select-none touch-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {/* Decorative sage arc echoing the reference style */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] rounded-full border-[18px] border-[#a9d9b4]/35"
          />

          <div
            className="relative w-full max-w-[460px] aspect-[4/3] preserve-3d flex items-center justify-center"
            style={{
              transform: `perspective(1100px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${zoom})`,
              transition: isDragging
                ? 'none'
                : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div className="w-full h-full bg-white rounded-2xl p-3 pharma-card-shadow border border-[#e3efe7] flex items-center justify-center overflow-hidden">
              <img
                src={activeView.src}
                alt={activeView.title}
                draggable={false}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain rounded-xl pointer-events-none"
              />
            </div>
          </div>

          {/* Left / Right angle arrows */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleStepAngle(-1);
            }}
            aria-label="Previous angle"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 border border-[#dfece3] text-[#0f4c2f] hover:bg-[#0f4c2f] hover:text-white shadow-md flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleStepAngle(1);
            }}
            aria-label="Next angle"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 border border-[#dfece3] text-[#0f4c2f] hover:bg-[#0f4c2f] hover:text-white shadow-md flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Bottom Controls */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-white/95 backdrop-blur-sm border border-[#dfece3] rounded-full px-2 py-1.5 shadow-md">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
              }}
              aria-label="Zoom out"
              className="w-8 h-8 rounded-full hover:bg-[#e6f4ea] text-[#0f4c2f] flex items-center justify-center cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-semibold text-[#0f4c2f] w-11 text-center tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))));
              }}
              aria-label="Zoom in"
              className="w-8 h-8 rounded-full hover:bg-[#e6f4ea] text-[#0f4c2f] flex items-center justify-center cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <span className="w-px h-4 bg-[#dfece3] mx-1" aria-hidden="true" />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                resetView();
              }}
              aria-label="Reset view"
              className="px-2.5 h-8 rounded-full hover:bg-[#e6f4ea] text-[#0f4c2f] text-xs font-semibold flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <RotateCw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Thumbnails + Action Bar */}
        <div className="px-5 py-4 bg-white border-t border-[#dfece3] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1 no-scrollbar">
            {views.map((view, idx) => (
              <button
                key={view.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setRotX(0);
                  setRotY(0);
                }}
                aria-label={view.title}
                className={`w-14 h-12 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer bg-[#f7fbf8] ${
                  idx === activeIndex
                    ? 'border-[#0f4c2f] shadow-sm scale-105'
                    : 'border-[#dfece3] opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={view.src}
                  alt={view.title}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto justify-between sm:justify-end">
            <span className="text-xs text-[#4b5c52] hidden md:inline">
              {activeIndex + 1} / {views.length} · {activeView.subtitle}
            </span>
            {onAddToCart && (
              <button
                type="button"
                onClick={() => {
                  onAddToCart();
                  onClose();
                }}
                className="w-full sm:w-auto bg-[#0f4c2f] hover:bg-[#1e7a48] text-white text-sm font-semibold px-5 py-2.5 rounded-full inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
