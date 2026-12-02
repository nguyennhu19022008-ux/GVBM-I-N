import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Box,
  Rotate3d,
  ExternalLink,
  Play,
  X,
  Sparkles,
  MapPin,
  RotateCcw,
} from 'lucide-react';
import { ARTIFACTS_3D } from '../../data/artifacts3dData';
import type { CameraPreset } from '../../data/artifacts3dData';
import { AK47Interactive3D } from './AK47Interactive3D';

interface SketchfabCameraData {
  position: [number, number, number];
  target: [number, number, number];
}

interface SketchfabApi {
  start: () => void;
  addEventListener: (event: string, cb: () => void) => void;
  getCameraLookAt: (cb: (err: unknown, camera: SketchfabCameraData) => void) => void;
  setCameraLookAt: (
    position: [number, number, number],
    target: [number, number, number],
    duration?: number,
    cb?: () => void
  ) => void;
}

interface SketchfabClient {
  init: (
    uid: string,
    options: {
      autostart?: number;
      ui_theme?: string;
      ui_infos?: number;
      ui_stop?: number;
      success: (api: SketchfabApi) => void;
      error?: () => void;
    }
  ) => void;
}

declare global {
  interface Window {
    Sketchfab?: new (iframe: HTMLIFrameElement) => SketchfabClient;
  }
}

let sketchfabScriptPromise: Promise<void> | null = null;

function loadSketchfabViewerApi(): Promise<void> {
  if (typeof window !== 'undefined' && window.Sketchfab) {
    return Promise.resolve();
  }
  if (!sketchfabScriptPromise) {
    sketchfabScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://static.sketchfab.com/api/sketchfab-viewer-1.12.1.js';
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Không thể tải Sketchfab Viewer API'));
      document.head.appendChild(script);
    });
  }
  return sketchfabScriptPromise;
}

function computeCameraFromPreset(
  baseCam: SketchfabCameraData,
  preset: CameraPreset
): SketchfabCameraData {
  const [px, py, pz] = baseCam.position;
  const [tx, ty, tz] = baseCam.target;
  const dx = px - tx;
  const dy = py - ty;
  const dz = pz - tz;
  const radius = Math.hypot(dx, dy, dz) || 1;

  const baseAzimuth = Math.atan2(dy, dx);
  const newAzimuth = baseAzimuth + (preset.yawDeg * Math.PI) / 180;
  const clampedPitch = Math.max(-80, Math.min(80, preset.pitchDeg));
  const newElevation = (clampedPitch * Math.PI) / 180;

  const shift = preset.targetShift || [0, 0, 0];
  const newTarget: [number, number, number] = [
    tx + shift[0] * radius,
    ty + shift[1] * radius,
    tz + shift[2] * radius,
  ];

  const newDist = radius * preset.zoomFactor;
  const newPos: [number, number, number] = [
    newTarget[0] + newDist * Math.cos(newElevation) * Math.cos(newAzimuth),
    newTarget[1] + newDist * Math.cos(newElevation) * Math.sin(newAzimuth),
    newTarget[2] + newDist * Math.sin(newElevation),
  ];

  return { position: newPos, target: newTarget };
}

export const Artifacts3DSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(ARTIFACTS_3D[0].id);
  const [isViewerActive, setIsViewerActive] = useState<boolean>(false);
  const [isViewerReady, setIsViewerReady] = useState<boolean>(false);
  const [activeNoteIdx, setActiveNoteIdx] = useState<number>(0);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const apiRef = useRef<SketchfabApi | null>(null);
  const defaultCamRef = useRef<SketchfabCameraData | null>(null);
  const pendingNoteIdxRef = useRef<number | null>(null);

  const activeArtifact =
    ARTIFACTS_3D.find((item) => item.id === activeId) || ARTIFACTS_3D[0];
  const activeNote =
    activeArtifact.annotations[activeNoteIdx] || activeArtifact.annotations[0];

  const focusCameraOnPreset = useCallback((preset: CameraPreset) => {
    const api = apiRef.current;
    const baseCam = defaultCamRef.current;
    if (!api || !baseCam) return;
    const { position, target } = computeCameraFromPreset(baseCam, preset);
    api.setCameraLookAt(position, target, 1.05);
  }, []);

  // Initialize Sketchfab Viewer API whenever viewer is active and artifact uses Sketchfab
  useEffect(() => {
    if (!isViewerActive || activeArtifact.viewerType === 'threejs-ak47' || !iframeRef.current) return;

    let cancelled = false;
    setIsViewerReady(false);
    apiRef.current = null;
    defaultCamRef.current = null;

    loadSketchfabViewerApi()
      .then(() => {
        if (cancelled || !iframeRef.current || !window.Sketchfab) return;
        const client = new window.Sketchfab(iframeRef.current);
        client.init(activeArtifact.uid, {
          autostart: 1,
          ui_theme: 'dark',
          ui_infos: 0,
          ui_stop: 0,
          success: (api) => {
            if (cancelled) return;
            apiRef.current = api;
            api.start();
            api.addEventListener('viewerready', () => {
              if (cancelled) return;
              api.getCameraLookAt((_err, camera) => {
                if (cancelled || !camera) return;
                defaultCamRef.current = camera;
                setIsViewerReady(true);

                // If user clicked a note to launch the 3D viewer, focus immediately on that part
                if (pendingNoteIdxRef.current !== null) {
                  const pendingNote =
                    activeArtifact.annotations[pendingNoteIdxRef.current];
                  pendingNoteIdxRef.current = null;
                  if (pendingNote) {
                    const { position, target } = computeCameraFromPreset(
                      camera,
                      pendingNote.cameraPreset
                    );
                    api.setCameraLookAt(position, target, 1.05);
                  }
                }
              });
            });
          },
        });
      })
      .catch((err) => {
        console.warn('Sketchfab Viewer API warning:', err);
      });

    return () => {
      cancelled = true;
    };
  }, [isViewerActive, activeArtifact]);

  const handleSelectArtifact = (id: string) => {
    setActiveId(id);
    setActiveNoteIdx(0);
    pendingNoteIdxRef.current = null;
  };

  const handleSelectAnnotation = (idx: number) => {
    setActiveNoteIdx(idx);
    const note = activeArtifact.annotations[idx];
    if (!note) return;

    if (!isViewerActive) {
      pendingNoteIdxRef.current = idx;
      setIsViewerActive(true);
      return;
    }

    if (isViewerReady && apiRef.current && defaultCamRef.current) {
      focusCameraOnPreset(note.cameraPreset);
    } else {
      pendingNoteIdxRef.current = idx;
    }
  };

  const handleResetCamera = () => {
    if (apiRef.current && defaultCamRef.current) {
      apiRef.current.setCameraLookAt(
        defaultCamRef.current.position,
        defaultCamRef.current.target,
        0.9
      );
    }
  };

  return (
    <section
      id="artifacts-3d-section"
      className="w-full bg-[#0A1418] text-[#FAF8F1] py-14 lg:py-20 border-t border-white/10 relative overflow-hidden"
    >
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-10 lg:px-14 relative z-10">
        {/* Section Header */}
        <div className="cinematic-scroll-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="text-left">
            <div className="flex items-center gap-2 text-xs font-sans font-semibold text-[#E5C985] mb-1.5">
              <Box className="w-4 h-4 text-[#C69A47]" />
              <span>Phòng hiện vật 3D tương tác · Tư liệu mở rộng</span>
            </div>
            <h2 className="font-playfair text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Hiện Vật Lịch Sử Đa Chiều
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#E2E8F0]/80 max-w-md font-sans leading-relaxed text-left">
            Chọn hiện vật bên trái và bấm vào các điểm ghi chú 1 · 2 · 3 để mô hình tự động xoay góc nhìn tới đúng bộ phận cần quan sát.
          </p>
        </div>

        {/* 4:8 Asymmetrical 3D Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-start">
          {/* Left 4 Columns: Artifact Selector */}
          <div className="lg:col-span-4 space-y-2.5">
            {ARTIFACTS_3D.map((item) => {
              const isSelected = item.id === activeArtifact.id;
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => handleSelectArtifact(item.id)}
                  className={`w-full p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer border ${
                    isSelected
                      ? 'bg-[#13262E] border-[#E5C985]/60 shadow-sm'
                      : 'bg-[#102026]/70 border-white/10 hover:bg-[#13262E]/70 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#9C3B32] text-white text-xs font-sans font-semibold">
                      {item.gradeLabel}
                    </span>
                    <span className="text-xs font-mono text-[#E5C985]">
                      {item.annotations.length} góc nhìn · 3D
                    </span>
                  </div>

                  <h3
                    className={`font-playfair text-base sm:text-lg font-bold leading-snug transition-colors ${
                      isSelected ? 'text-[#E5C985]' : 'text-white'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#E2E8F0]/80 mt-1 line-clamp-2 font-sans leading-relaxed">
                    {item.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right 8 Columns: Interactive 3D Viewport Stage + Auto-Rotate Annotation Bar */}
          <div className="lg:col-span-8 rounded-3xl bg-[#0D1A1F] border border-white/15 overflow-hidden shadow-xl">
            <div className="relative aspect-16/10 sm:h-[420px] w-full bg-[#050A0C]">
              {isViewerActive ? (
                activeArtifact.viewerType === 'threejs-ak47' ? (
                  <AK47Interactive3D
                    annotations={activeArtifact.annotations}
                    activeNoteIdx={activeNoteIdx}
                    onSelectNoteIdx={handleSelectAnnotation}
                    onClose={() => {
                      setIsViewerActive(false);
                      setIsViewerReady(false);
                    }}
                  />
                ) : (
                  <>
                    <iframe
                      key={activeArtifact.uid}
                      ref={iframeRef}
                      title={activeArtifact.title}
                      allow="autoplay; fullscreen; xr-spatial-tracking"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                    <div className="absolute top-3 right-3 flex items-center gap-2">
                      {isViewerReady && (
                        <button
                          type="button"
                          onClick={handleResetCamera}
                          className="px-3 py-1.5 rounded-full bg-[#0A1418]/90 hover:bg-[#13262E] text-[#E5C985] text-xs font-mono font-semibold flex items-center gap-1.5 cursor-pointer border border-[#E5C985]/35 transition-colors"
                          title="Đặt lại góc nhìn mặc định"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Toàn cảnh</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setIsViewerActive(false);
                          setIsViewerReady(false);
                        }}
                        className="px-3 py-1.5 rounded-full bg-[#0A1418]/90 hover:bg-[#9C3B32] text-white text-xs font-mono font-semibold flex items-center gap-1.5 cursor-pointer border border-white/20 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Tắt khung 3D</span>
                      </button>
                    </div>
                  </>
                )
              ) : (
                <div className="relative w-full h-full group">
                  <img
                    src={activeArtifact.previewImage}
                    alt={activeArtifact.title}
                    className="w-full h-full object-cover opacity-55 contrast-110 transition-transform duration-700 group-hover:scale-102"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1418] via-[#0A1418]/45 to-transparent" />

                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-[#0A1418]/85 border border-[#E5C985]/50 flex items-center justify-center text-[#E5C985]">
                      <Rotate3d className="w-7 h-7" />
                    </div>
                    <div className="space-y-1 max-w-lg">
                      <span className="text-xs font-mono font-semibold text-[#E5C985]">
                        {activeArtifact.periodLabel}
                      </span>
                      <h3 className="font-playfair text-2xl sm:text-3xl font-black text-white">
                        {activeArtifact.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#E2E8F0]/90 font-sans">
                        Bấm nút bên dưới hoặc chọn trực tiếp ghi chú 1 · 2 · 3 để mô hình 3D tự xoay tới từng bộ phận.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsViewerActive(true)}
                      className="px-6 py-3 rounded-full bg-[#9C3B32] hover:bg-[#7A2820] text-white text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer shadow-lg transition-transform hover:-translate-y-0.5"
                    >
                      <Play className="w-4 h-4 text-[#E5C985]" />
                      <span>Khởi chạy mô hình 3D</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Level 1 Component Notes & Auto-Rotate Camera Controls */}
            <div className="p-6 sm:p-7 space-y-5 text-left border-t border-white/10">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#E5C985]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Bấm ghi chú để xoay mô hình 3D tới đúng bộ phận:</span>
                  </span>
                  <span className="text-xs font-mono text-[#E2E8F0]/75">
                    Nguồn: Sketchfab ({activeArtifact.author})
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeArtifact.annotations.map((note, idx) => {
                    const isNoteActive = idx === activeNoteIdx;
                    return (
                      <button
                        type="button"
                        key={note.id}
                        onClick={() => handleSelectAnnotation(idx)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-sans font-semibold transition-all cursor-pointer border ${
                          isNoteActive
                            ? 'bg-[#E5C985] text-[#0A1418] border-[#E5C985] shadow-2xs'
                            : 'bg-white/6 text-[#E2E8F0] border-white/15 hover:bg-white/12 hover:text-white'
                        }`}
                      >
                        {note.label}
                      </button>
                    );
                  })}
                </div>

                {activeNote && (
                  <div
                    key={`${activeArtifact.id}-${activeNote.id}`}
                    className="p-4 rounded-2xl bg-[#13262E]/85 border border-[#E5C985]/30 text-sm text-[#FAF8F1] font-sans leading-relaxed animate-fadeSlideUp"
                  >
                    <span className="font-bold text-[#E5C985] mr-1.5">
                      {activeNote.label}:
                    </span>
                    <span>{activeNote.detail}</span>
                  </div>
                )}
              </div>

              {/* Context & Sketchfab Link */}
              <div className="pt-3 border-t border-white/10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[#E5C985] font-mono font-semibold">
                      Tư liệu mở rộng · Mô hình 3D
                    </span>
                  </div>

                  <a
                    href={activeArtifact.sketchfabUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5C985] hover:underline"
                  >
                    <span>Mở trên Sketchfab</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="pl-4 py-1 border-l-2 border-[#E5C985] flex items-start gap-2 text-xs sm:text-sm text-[#E2E8F0]/90 font-sans">
                  <Sparkles className="w-4 h-4 text-[#E5C985] shrink-0 mt-0.5" />
                  <span>{activeArtifact.historicalFact}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
