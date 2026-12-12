import { useEffect, useRef, useState } from 'react';
import { Download, Globe2, Layers, Radio } from 'lucide-react';
import type { Locale } from '../../data/profile';
import { analogSites, type AnalogSiteTelemetry } from '../../data/projects';
import {
  buildTelemetryCsv,
  calculateWeightedSimilarity,
} from '../../utils/portfolioLogic';

interface OrbitalGlobePreviewProps {
  locale: Locale;
  interactive?: boolean;
  selectedSiteId?: string;
  onSelectSite?: (siteId: string) => void;
  onExportCsv?: () => void;
}

/**
 * Custom HTML5 Canvas 2D orthographic globe renderer inspired by TerraMatch's
 * zero-Three.js 60 FPS architecture.
 */
export function OrbitalGlobePreview({
  locale,
  interactive = false,
  selectedSiteId,
  onSelectSite,
  onExportCsv,
}: OrbitalGlobePreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [internalSiteId, setInternalSiteId] = useState<string>(analogSites[0].id);
  const activeId = selectedSiteId ?? internalSiteId;
  const activeSite: AnalogSiteTelemetry =
    analogSites.find((s) => s.id === activeId) ?? analogSites[0];

  const rotationRef = useRef<{ lon: number; lat: number }>({
    lon: -activeSite.lon,
    lat: -activeSite.lat * 0.45,
  });
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  });

  useEffect(() => {
    rotationRef.current = {
      lon: -activeSite.lon,
      lat: -activeSite.lat * 0.45,
    };
  }, [activeSite.id, activeSite.lat, activeSite.lon]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId = 0;

    const project = (
      latDeg: number,
      lonDeg: number,
      rotLon: number,
      rotLat: number,
      radius: number,
      cx: number,
      cy: number
    ) => {
      const phi = (latDeg * Math.PI) / 180;
      const lambda = ((lonDeg + rotLon) * Math.PI) / 180;
      const phi0 = (rotLat * Math.PI) / 180;

      const cosPhi = Math.cos(phi);
      const sinPhi = Math.sin(phi);
      const cosPhi0 = Math.cos(phi0);
      const sinPhi0 = Math.sin(phi0);
      const cosLam = Math.cos(lambda);
      const sinLam = Math.sin(lambda);

      const z = sinPhi0 * sinPhi + cosPhi0 * cosPhi * cosLam;
      const x = cx + radius * cosPhi * sinLam;
      const y = cy - radius * (cosPhi0 * sinPhi - sinPhi0 * cosPhi * cosLam);
      return { x, y, visible: z > -0.05, depth: z };
    };

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(280, Math.floor(rect.width));
      const height = Math.max(180, Math.floor(rect.height));

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Deep space obsidian canvas
      ctx.fillStyle = '#0A0A0C';
      ctx.fillRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.52;
      const radius = Math.min(width, height) * (interactive ? 0.36 : 0.38);

      // Subtle starfield (deterministic coordinates)
      ctx.fillStyle = 'rgba(245, 239, 228, 0.25)';
      for (let i = 0; i < 36; i++) {
        const sx = ((i * 73.13) % 1) * width;
        const sy = ((i * 39.77) % 1) * height;
        ctx.fillRect(sx, sy, 1.2, 1.2);
      }

      // Atmospheric amber-gold halo (echoing NASA Space Apps Mars/Earth analog visual)
      const halo = ctx.createRadialGradient(
        cx - radius * 0.22,
        cy - radius * 0.22,
        radius * 0.2,
        cx,
        cy,
        radius * 1.28
      );
      halo.addColorStop(0, 'rgba(224, 152, 86, 0.28)');
      halo.addColorStop(0.55, 'rgba(216, 188, 142, 0.14)');
      halo.addColorStop(1, 'rgba(9, 9, 10, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.28, 0, Math.PI * 2);
      ctx.fill();

      // Planetary body sphere
      const sphereGrad = ctx.createRadialGradient(
        cx - radius * 0.34,
        cy - radius * 0.32,
        radius * 0.08,
        cx,
        cy,
        radius
      );
      sphereGrad.addColorStop(0, '#5A3622');
      sphereGrad.addColorStop(0.42, '#2B1B14');
      sphereGrad.addColorStop(0.82, '#141110');
      sphereGrad.addColorStop(1, '#09090B');

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      // Rim highlight
      ctx.strokeStyle = 'rgba(216, 188, 142, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const { lon: rotLon, lat: rotLat } = rotationRef.current;

      // Latitude graticules
      ctx.strokeStyle = 'rgba(216, 188, 142, 0.14)';
      ctx.lineWidth = 0.8;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 8) {
          const p = project(lat, lon, rotLon, rotLat, radius, cx, cy);
          if (p.visible) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Longitude meridians
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -85; lat <= 85; lat += 6) {
          const p = project(lat, lon, rotLon, rotLat, radius, cx, cy);
          if (p.visible) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Equatorial orbital telemetry ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.22);
      ctx.strokeStyle = 'rgba(216, 188, 142, 0.22)';
      ctx.setLineDash([4, 5]);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.18, radius * 0.34, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Analog site telemetry pins
      for (const site of analogSites) {
        const p = project(site.lat, site.lon, rotLon, rotLat, radius, cx, cy);
        if (!p.visible) continue;

        const isSelected = site.id === activeSite.id;
        ctx.beginPath();
        ctx.arc(p.x, p.y, isSelected ? 5 : 3, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? '#F3DFB9' : 'rgba(216, 188, 142, 0.72)';
        ctx.fill();

        if (isSelected) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 11, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(216, 188, 142, 0.65)';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.font = '500 11px "JetBrains Mono", monospace';
          ctx.fillStyle = '#F5EFE4';
          ctx.fillText(site.name, p.x + 14, p.y + 4);
        }
      }

      ctx.restore();

      if (!reducedMotion && !dragRef.current.active) {
        rotationRef.current.lon += interactive ? 0.14 : 0.2;
      }

      if (!reducedMotion) {
        frameId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [activeSite.id, interactive]);

  const handleSelect = (id: string) => {
    setInternalSiteId(id);
    onSelectSite?.(id);
  };

  const handleDownloadCsv = () => {
    const csv = buildTelemetryCsv(analogSites);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'terramatch-analog-telemetry.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onExportCsv?.();
  };

  const similarity = calculateWeightedSimilarity(
    activeSite.geologyScore,
    activeSite.climateScore,
    activeSite.terrainScore
  );

  return (
    <div className="overflow-hidden rounded-xl border border-[#D8BC8E]/22 bg-[#0A0A0C]">
      {/* Browser / HUD Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8BC8E]/15 bg-[#12110F] px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs text-[#A49B8E]">
          <Globe2 className="h-3.5 w-3.5 text-[#D8BC8E]" aria-hidden="true" />
          <span className="font-mono text-[#F5EFE4]">TerraMatch</span>
          <span aria-hidden="true" className="text-[#D8BC8E]/40">
            ·
          </span>
          <span className="font-mono text-[11px]">
            {locale === 'ar' ? 'عرض مداري ثلاثي الأبعاد' : 'Orbital Canvas 2D'}
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] tabular-nums text-[#D8BC8E]">
          <span>
            {activeSite.targetBody} · {similarity}%
          </span>
          {interactive && (
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#D8BC8E]/30 bg-[#171512] px-2.5 py-1 text-[11px] text-[#F5EFE4] transition-colors hover:border-[#D8BC8E] hover:text-[#D8BC8E] cursor-pointer"
            >
              <Download className="h-3 w-3" aria-hidden="true" />
              <span>{locale === 'ar' ? 'تصدير CSV' : 'Export CSV'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Canvas Viewport */}
      <div
        className={`relative w-full ${
          interactive ? 'aspect-[16/9] min-h-[280px]' : 'aspect-[16/10]'
        }`}
        data-testid="terramatch-globe-container"
        data-active-site={activeSite.id}
      >
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            if (!interactive) return;
            dragRef.current = { active: true, x: e.clientX, y: e.clientY };
          }}
          onPointerMove={(e) => {
            if (!interactive || !dragRef.current.active) return;
            const dx = e.clientX - dragRef.current.x;
            const dy = e.clientY - dragRef.current.y;
            dragRef.current.x = e.clientX;
            dragRef.current.y = e.clientY;
            rotationRef.current.lon += dx * 0.45;
            rotationRef.current.lat = Math.max(
              -70,
              Math.min(70, rotationRef.current.lat + dy * 0.35)
            );
          }}
          onPointerUp={() => {
            dragRef.current.active = false;
          }}
          onPointerLeave={() => {
            dragRef.current.active = false;
          }}
          aria-label={
            locale === 'ar'
              ? 'مجسم الكرة الأرضية التفاعلي لمشروع TerraMatch'
              : 'Interactive TerraMatch 3D orbital globe'
          }
          className={`block h-full w-full ${interactive ? 'cursor-grab active:cursor-grabbing' : ''}`}
        />

        {/* Quiet Corner Telemetry Readout */}
        <div className="pointer-events-none absolute bottom-3 start-3 rounded-lg border border-[#D8BC8E]/20 bg-[#09090A]/85 px-3 py-2 backdrop-blur-sm">
          <p className="font-mono text-xs font-medium text-[#F5EFE4]">
            {activeSite.name}
          </p>
          <p className="font-mono text-[11px] tabular-nums text-[#A49B8E]">
            {activeSite.elevationMeters >= 0
              ? `+${activeSite.elevationMeters}m`
              : `${activeSite.elevationMeters}m`}{' '}
            · {activeSite.meanTempC}°C · {activeSite.agencies.join(' / ')}
          </p>
        </div>
      </div>

      {/* Site Selector Bar (Interactive mode) */}
      {interactive && (
        <div className="flex flex-wrap items-center gap-1.5 border-t border-[#D8BC8E]/15 bg-[#12110F] p-3">
          {analogSites.map((site) => {
            const isSelected = site.id === activeSite.id;
            return (
              <button
                key={site.id}
                type="button"
                onClick={() => handleSelect(site.id)}
                className={`min-h-[36px] whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#D8BC8E] text-[#09090A]'
                    : 'bg-[#181613] text-[#A49B8E] hover:text-[#F5EFE4]'
                }`}
              >
                {site.name}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/**
 * Interactive SRTM Topographic DEM & Thermal IR Mode preview for TerraMatch Case Study.
 */
export function TopoThermalViewer({
  locale,
  site,
}: {
  locale: Locale;
  site: AnalogSiteTelemetry;
}) {
  const [mode, setMode] = useState<'topo' | 'thermal'>('topo');

  return (
    <div className="overflow-hidden rounded-xl border border-[#D8BC8E]/20 bg-[#0D0C0B]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8BC8E]/15 bg-[#12110F] px-4 py-3">
        <div className="flex items-center gap-2 text-xs text-[#F5EFE4]">
          {mode === 'topo' ? (
            <Layers className="h-3.5 w-3.5 text-[#D8BC8E]" aria-hidden="true" />
          ) : (
            <Radio className="h-3.5 w-3.5 text-[#E08A54]" aria-hidden="true" />
          )}
          <span className="font-mono">
            {mode === 'topo'
              ? locale === 'ar'
                ? 'طبقة تضاريس NASA SRTM'
                : 'NASA SRTM Topo DEM'
              : locale === 'ar'
                ? 'وضع المسح الحراري Thermal IR'
                : 'Thermal IR Radar Sweep'}
          </span>
        </div>

        <div
          role="group"
          aria-label={locale === 'ar' ? 'تبديل وضع الخريطة' : 'Map display mode'}
          className="flex items-center gap-1 rounded-lg border border-[#D8BC8E]/20 bg-[#09090A] p-0.5"
        >
          <button
            type="button"
            onClick={() => setMode('topo')}
            aria-pressed={mode === 'topo'}
            className={`min-h-[32px] whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
              mode === 'topo'
                ? 'bg-[#D8BC8E] text-[#09090A]'
                : 'text-[#A49B8E] hover:text-[#F5EFE4]'
            }`}
          >
            {locale === 'ar' ? 'تضاريس SRTM' : 'Topo DEM'}
          </button>
          <button
            type="button"
            onClick={() => setMode('thermal')}
            aria-pressed={mode === 'thermal'}
            className={`min-h-[32px] whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
              mode === 'thermal'
                ? 'bg-[#E08A54] text-[#09090A]'
                : 'text-[#A49B8E] hover:text-[#F5EFE4]'
            }`}
          >
            {locale === 'ar' ? 'حراري IR' : 'Thermal IR'}
          </button>
        </div>
      </div>

      {/* Geodesic Contour SVG Surface */}
      <div dir="ltr" className="relative aspect-video w-full overflow-hidden p-4">
        <svg
          viewBox="0 0 640 360"
          direction="ltr"
          className="h-full w-full"
          role="img"
          aria-label={
            mode === 'topo'
              ? `${site.name} SRTM geodesic elevation contours`
              : `${site.name} thermal infrared signature map`
          }
        >
          <defs>
            <radialGradient id="thermalSpot" cx="50%" cy="50%" r="48%">
              <stop
                offset="0%"
                stopColor={mode === 'thermal' ? '#E07A3F' : '#D8BC8E'}
                stopOpacity={mode === 'thermal' ? '0.45' : '0.24'}
              />
              <stop
                offset="55%"
                stopColor={mode === 'thermal' ? '#8A3B1E' : '#8A734E'}
                stopOpacity="0.14"
              />
              <stop offset="100%" stopColor="#09090A" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle Cartographic Grid */}
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={`vx-${i}`}
              x1={i * 58}
              y1={0}
              x2={i * 58}
              y2={360}
              stroke="rgba(216,188,142,0.07)"
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: 7 }).map((_, i) => (
            <line
              key={`hy-${i}`}
              x1={0}
              y1={i * 58}
              x2={640}
              y2={i * 58}
              stroke="rgba(216,188,142,0.07)"
              strokeWidth="1"
            />
          ))}

          <circle cx="320" cy="180" r="175" fill="url(#thermalSpot)" />

          {/* Geodesic Contour Rings */}
          {[148, 118, 88, 58, 30].map((r, idx) => (
            <ellipse
              key={r}
              cx="320"
              cy="180"
              rx={r * 1.24}
              ry={r * 0.86}
              fill="none"
              stroke={
                mode === 'thermal'
                  ? `rgba(224, 138, 84, ${0.22 + idx * 0.14})`
                  : `rgba(216, 188, 142, ${0.2 + idx * 0.14})`
              }
              strokeWidth={idx === 2 ? '1.4' : '1'}
              strokeDasharray={mode === 'thermal' && idx % 2 === 1 ? '6 4' : undefined}
            />
          ))}

          {/* Target Crosshair */}
          <line
            x1="288"
            y1="180"
            x2="352"
            y2="180"
            stroke="#F5EFE4"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <line
            x1="320"
            y1="148"
            x2="320"
            y2="212"
            stroke="#F5EFE4"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <circle
            cx="320"
            cy="180"
            r="4.5"
            fill={mode === 'thermal' ? '#E08A54' : '#D8BC8E'}
          />

          {/* Elevation & Coordinate Labels */}
          <text
            x="24"
            y="36"
            fill="#F5EFE4"
            fontFamily="JetBrains Mono, monospace"
            fontSize="13"
          >
            {site.name} ({site.lat.toFixed(2)}°, {site.lon.toFixed(2)}°)
          </text>
          <text
            x="24"
            y="58"
            fill="#A49B8E"
            fontFamily="JetBrains Mono, monospace"
            fontSize="11"
          >
            {mode === 'topo'
              ? `SRTM ELEVATION: ${site.elevationMeters >= 0 ? '+' : ''}${site.elevationMeters}m · SCALE 1.0x–6.0x`
              : `SURFACE IR MEAN: ${site.meanTempC}°C · SOLAR FLUX: ${site.solarFlux}%`}
          </text>
        </svg>
      </div>
    </div>
  );
}

/**
 * ISRU Spectral Report: 5-Axis Radar + 400nm–2500nm NIR Absorption Curve + 4 Agency Citations.
 */
export function IsruSpectralPanel({
  locale,
  site,
}: {
  locale: Locale;
  site: AnalogSiteTelemetry;
}) {
  const axes = [
    { label: locale === 'ar' ? 'جيولوجيا' : 'Geology', value: site.geologyScore },
    { label: locale === 'ar' ? 'مناخ' : 'Climate', value: site.climateScore },
    { label: locale === 'ar' ? 'تضاريس' : 'Terrain', value: site.terrainScore },
    { label: locale === 'ar' ? 'تربة' : 'Regolith', value: site.regolithMatch },
    { label: locale === 'ar' ? 'إشعاع' : 'Solar', value: site.solarFlux },
  ];

  const cx = 120;
  const cy = 110;
  const maxR = 76;

  const radarPoints = axes
    .map((axis, idx) => {
      const angle = (Math.PI * 2 * idx) / axes.length - Math.PI / 2;
      const r = (axis.value / 100) * maxR;
      return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
    })
    .join(' ');

  const spectralPath = site.spectralAbsorption
    .map((val, idx) => {
      const x = 24 + (idx / (site.spectralAbsorption.length - 1)) * 252;
      const y = 148 - val * 116;
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="overflow-hidden rounded-xl border border-[#D8BC8E]/20 bg-[#12110F] p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#D8BC8E]/15 pb-3">
        <div>
          <p className="font-mono text-xs text-[#D8BC8E]">
            {locale === 'ar' ? 'تقرير موارد ISRU الطيفي' : 'ISRU Spectral Resource Report'}
          </p>
          <p className="text-sm font-semibold text-[#F5EFE4]">{site.name}</p>
        </div>
        <p className="font-mono text-xs text-[#A49B8E]">
          NASA · CSA · ESA · JAXA
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* 5-Axis Radar Chart */}
        <div className="rounded-lg border border-[#D8BC8E]/12 bg-[#0A0A0C] p-3">
          <p className="mb-1 font-mono text-[11px] text-[#A49B8E]">
            {locale === 'ar' ? 'مخطط التطابق الخماسي' : '5-Axis Analog Radar'}
          </p>
          <svg viewBox="0 0 240 220" className="mx-auto h-48 w-full">
            {[0.35, 0.68, 1].map((step) => {
              const poly = axes
                .map((_, idx) => {
                  const angle = (Math.PI * 2 * idx) / axes.length - Math.PI / 2;
                  const r = step * maxR;
                  return `${(cx + r * Math.cos(angle)).toFixed(1)},${(
                    cy +
                    r * Math.sin(angle)
                  ).toFixed(1)}`;
                })
                .join(' ');
              return (
                <polygon
                  key={step}
                  points={poly}
                  fill="none"
                  stroke="rgba(216,188,142,0.16)"
                  strokeWidth="1"
                />
              );
            })}

            <polygon
              points={radarPoints}
              fill="rgba(216,188,142,0.24)"
              stroke="#D8BC8E"
              strokeWidth="1.8"
            />

            {axes.map((axis, idx) => {
              const angle = (Math.PI * 2 * idx) / axes.length - Math.PI / 2;
              const lx = cx + (maxR + 20) * Math.cos(angle);
              const ly = cy + (maxR + 18) * Math.sin(angle);
              return (
                <text
                  key={axis.label}
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  fill="#A49B8E"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {axis.label}
                </text>
              );
            })}
          </svg>
        </div>

        {/* NIR Spectral Curve */}
        <div className="rounded-lg border border-[#D8BC8E]/12 bg-[#0A0A0C] p-3">
          <p className="mb-1 font-mono text-[11px] text-[#A49B8E]">
            {locale === 'ar'
              ? 'منحنى الامتصاص الطيفي (400–2500nm)'
              : 'NIR Spectral Curve (400nm–2500nm)'}
          </p>
          <svg viewBox="0 0 300 185" className="mx-auto h-48 w-full">
            {[36, 76, 116, 152].map((y) => (
              <line
                key={y}
                x1="24"
                y1={y}
                x2="276"
                y2={y}
                stroke="rgba(216,188,142,0.1)"
                strokeWidth="1"
              />
            ))}
            <path
              d={spectralPath}
              fill="none"
              stroke="#D8BC8E"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {site.spectralAbsorption.map((val, idx) => {
              const x = 24 + (idx / (site.spectralAbsorption.length - 1)) * 252;
              const y = 148 - val * 116;
              return <circle key={idx} cx={x} cy={y} r="3" fill="#F5EFE4" />;
            })}
            <text
              x="24"
              y="174"
              fill="#A49B8E"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              400nm
            </text>
            <text
              x="140"
              y="174"
              fill="#A49B8E"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              1400nm
            </text>
            <text
              x="236"
              y="174"
              fill="#A49B8E"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              2500nm
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
