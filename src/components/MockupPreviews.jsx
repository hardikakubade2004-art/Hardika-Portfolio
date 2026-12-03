import React from 'react';

/**
 * Concept Preview Illustrations
 * Renders crisp browser / device UI concept mockups when real screenshots
 * are not yet added. Every concept preview is clearly badged as an
 * "Illustrative Concept Preview" so there is never any ambiguity.
 */

export function ProjectConceptPreview({ type, title }) {
  if (type === 'safehaven') {
    return (
      <div className="relative w-full rounded-xl overflow-hidden bg-[#0B1120] border border-cyan-500/20 shadow-2xl">
        {/* Browser Chrome */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#080C14] border-b border-slate-800/80">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-teal-400/80" />
          </div>
          <div className="px-3 py-0.5 rounded-md bg-slate-900/90 border border-slate-800 text-[11px] font-mono text-slate-400 truncate max-w-[200px] sm:max-w-xs">
            safehaven.concept / emergency-dashboard
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
            Illustrative Preview
          </span>
        </div>

        {/* Concept UI Body */}
        <div className="p-4 sm:p-5 space-y-4">
          {/* Top Alert & Language Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#141E2E] border border-slate-700/60 rounded-lg px-3.5 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-xs font-medium text-slate-100">
                Regional Alert Status &amp; Relief Coordination
              </span>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono">
              <span className="px-2 py-0.5 rounded bg-teal-500/15 text-teal-300 border border-teal-500/25">
                EN / HI / MR
              </span>
              <span className="px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/25">
                SOS Quick Request
              </span>
            </div>
          </div>

          {/* Main Grid: Map + Shelter / Weather Widgets */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
            {/* Interactive India Risk Map Mockup */}
            <div className="sm:col-span-7 rounded-lg bg-[#0F172A] border border-slate-800 p-3.5 flex flex-col justify-between min-h-[190px] relative overflow-hidden">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-200">
                  Interactive India Risk Map
                </span>
                <span className="text-[10px] font-mono text-cyan-300">Zone Indicators</span>
              </div>

              {/* Stylized Map SVG Silhouette & Radar Nodes */}
              <div className="relative flex-1 flex items-center justify-center py-2">
                <svg
                  viewBox="0 0 240 160"
                  className="w-full h-36 max-w-[230px]"
                  role="img"
                  aria-label="Illustrative disaster risk map interface for SafeHaven"
                >
                  <defs>
                    <radialGradient id="shMapGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="120" cy="80" r="72" fill="url(#shMapGlow)" />
                  {/* Abstract India-inspired polygon mesh */}
                  <path
                    d="M112 14 L132 22 L144 38 L168 48 L182 62 L162 78 L150 96 L132 122 L120 148 L108 124 L92 98 L74 84 L62 66 L78 52 L96 42 L102 24 Z"
                    fill="#141E2E"
                    stroke="#38BDF8"
                    strokeOpacity="0.55"
                    strokeWidth="1.6"
                  />
                  {/* Grid rings */}
                  <circle cx="120" cy="80" r="32" stroke="#22D3EE" strokeOpacity="0.15" strokeDasharray="3 3" fill="none" />
                  <circle cx="120" cy="80" r="56" stroke="#22D3EE" strokeOpacity="0.12" strokeDasharray="4 4" fill="none" />
                  {/* Risk Marker Nodes */}
                  <circle cx="94" cy="76" r="5" fill="#F59E0B" />
                  <circle cx="94" cy="76" r="10" stroke="#F59E0B" strokeOpacity="0.45" fill="none" />
                  <circle cx="148" cy="64" r="5" fill="#F43F5E" />
                  <circle cx="148" cy="64" r="11" stroke="#F43F5E" strokeOpacity="0.45" fill="none" />
                  <circle cx="118" cy="112" r="4.5" fill="#2DD4BF" />
                  <circle cx="122" cy="44" r="4.5" fill="#22D3EE" />
                </svg>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-[10px] font-mono text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-rose-400" /> High Risk
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-400" /> Moderate
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-teal-400" /> Safe Shelter
                </span>
              </div>
            </div>

            {/* Right Panel: Weather + Shelters + Volunteers */}
            <div className="sm:col-span-5 flex flex-col gap-3">
              <div className="rounded-lg bg-[#141E2E] border border-slate-800 p-3">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1.5">
                  <span>Live Weather Context</span>
                  <span className="text-sky-300">Coastal Zone</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-lg font-display font-semibold text-white">27°C</span>
                  <span className="text-xs text-teal-300">Wind 18 km/h</span>
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-cyan-400 to-teal-400" />
                </div>
              </div>

              <div className="rounded-lg bg-[#141E2E] border border-slate-800 p-3 flex-1 space-y-2">
                <div className="text-[11px] font-mono text-slate-400">Nearby Relief Shelters</div>
                <div className="p-2 rounded bg-[#0B1120] border border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs text-slate-200">Sector 4 Community Hall</span>
                  <span className="text-[10px] font-mono text-teal-300">1.2 km</span>
                </div>
                <div className="p-2 rounded bg-[#0B1120] border border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs text-slate-200">Civic Relief Center B</span>
                  <span className="text-[10px] font-mono text-cyan-300">2.4 km</span>
                </div>
                <div className="pt-1 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>Volunteer Dispatch</span>
                  <span className="text-cyan-300">Active Flow</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Accessible screen caption */}
        <div className="px-4 py-2 bg-[#080C14]/80 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
          <span>{title} — Interface Concept</span>
          <span className="font-mono text-slate-500">UI Mockup</span>
        </div>
      </div>
    );
  }

  // RideCompare Concept Preview
  return (
    <div className="relative w-full rounded-xl overflow-hidden bg-[#0B1120] border border-sky-500/20 shadow-2xl">
      {/* Browser Chrome */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#080C14] border-b border-slate-800/80">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-teal-400/80" />
        </div>
        <div className="px-3 py-0.5 rounded-md bg-slate-900/90 border border-slate-800 text-[11px] font-mono text-slate-400 truncate max-w-[200px] sm:max-w-xs">
          ridecompare.concept / compare-rides
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-sky-500/10 text-sky-300 border border-sky-500/25">
          Illustrative Preview
        </span>
      </div>

      {/* Concept UI Body */}
      <div className="p-4 sm:p-5 space-y-4">
        {/* Route Selection Header */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="rounded-lg bg-[#141E2E] border border-slate-700/60 px-3 py-2 flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shrink-0" />
            <div className="min-w-0">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Pickup</div>
              <div className="text-xs text-slate-100 truncate">Vashi Railway Station</div>
            </div>
          </div>
          <div className="rounded-lg bg-[#141E2E] border border-slate-700/60 px-3 py-2 flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-teal-400 shrink-0" />
            <div className="min-w-0">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Destination</div>
              <div className="text-xs text-slate-100 truncate">CBD Belapur Tech Park</div>
            </div>
          </div>
        </div>

        {/* Route Map + Comparison Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
          {/* Map Route Visualization */}
          <div className="sm:col-span-5 rounded-lg bg-[#0F172A] border border-slate-800 p-3 flex flex-col justify-between min-h-[180px]">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Route Preview</span>
              <span className="text-cyan-300">8.4 km • ~22 min</span>
            </div>
            <svg
              viewBox="0 0 180 120"
              className="w-full h-28 my-1"
              role="img"
              aria-label="Illustrative route map for RideCompare"
            >
              {/* Street grid lines */}
              <path d="M10 30 H170 M10 60 H170 M10 90 H170 M45 10 V110 M95 10 V110 M140 10 V110" stroke="#1E293B" strokeWidth="1" />
              {/* Route curve */}
              <path
                d="M32 92 C 58 92, 62 48, 95 52 C 122 55, 128 28, 152 28"
                fill="none"
                stroke="#22D3EE"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="32" cy="92" r="5" fill="#22D3EE" />
              <circle cx="152" cy="28" r="5" fill="#2DD4BF" />
            </svg>
            <div className="text-[10px] font-mono text-slate-400">
              Sample illustrative route layout
            </div>
          </div>

          {/* Ride Comparison Cards */}
          <div className="sm:col-span-7 space-y-2.5">
            <div className="rounded-lg bg-[#141E2E] border border-cyan-400/45 p-3 flex items-center justify-between gap-2 shadow-sm">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-white">Mini Hatch</span>
                  <span className="px-1.5 py-0.5 rounded bg-teal-500/15 text-teal-300 border border-teal-500/30 text-[10px] font-mono">
                    Best Value
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">ETA 4 mins • Sample estimate</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-display font-bold text-cyan-300">₹165</div>
                <div className="text-[10px] font-mono text-slate-400">Lowest fare</div>
              </div>
            </div>

            <div className="rounded-lg bg-[#141E2E] border border-slate-800 p-3 flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-semibold text-slate-100">Prime Sedan</div>
                <div className="text-[11px] text-slate-400 mt-0.5">ETA 6 mins • Sample estimate</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-display font-bold text-slate-100">₹210</div>
                <div className="text-[10px] font-mono text-slate-400">Comfort</div>
              </div>
            </div>

            <div className="rounded-lg bg-[#141E2E] border border-slate-800 p-3 flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-semibold text-slate-100">Auto Quick</div>
                <div className="text-[11px] text-slate-400 mt-0.5">ETA 3 mins • Sample estimate</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-display font-bold text-slate-100">₹135</div>
                <div className="text-[10px] font-mono text-slate-400">Fastest pickup</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-2 bg-[#080C14]/80 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
        <span>{title} — UI Mockup</span>
        <span className="font-mono text-slate-500">Illustrative Concept</span>
      </div>
    </div>
  );
}

/**
 * Figma Design Concept Mockup Art
 * Used inside the Figma UI Designs gallery when actual design cover PNGs
 * are not yet uploaded.
 */
export function DesignConceptPreview({ conceptType }) {
  switch (conceptType) {
    case 'safehaven-dashboard':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#0B1120] via-[#101A2C] to-[#0B1524] p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span className="w-2 h-2 rounded-full bg-teal-400/60" />
              <span className="w-2 h-2 rounded-full bg-slate-600" />
            </div>
            <span className="text-[10px] font-mono text-cyan-300/80">GRID 12-COL</span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 my-3">
            <div className="col-span-2 h-24 rounded-lg bg-[#141E2E] border border-cyan-500/25 p-2.5 flex flex-col justify-between">
              <div className="w-20 h-2 rounded bg-cyan-400/40" />
              <div className="flex items-end gap-1.5 h-12">
                <div className="w-3 h-5 rounded-t bg-cyan-400/40" />
                <div className="w-3 h-9 rounded-t bg-sky-400/60" />
                <div className="w-3 h-7 rounded-t bg-teal-400/70" />
                <div className="w-3 h-11 rounded-t bg-cyan-300/80" />
              </div>
            </div>
            <div className="h-24 rounded-lg bg-[#141E2E] border border-slate-700/70 p-2.5 flex flex-col justify-between">
              <div className="w-8 h-8 rounded-full border-2 border-teal-400/70 flex items-center justify-center text-[9px] font-mono text-teal-300">
                SOS
              </div>
              <div className="space-y-1">
                <div className="w-full h-1.5 rounded bg-slate-600" />
                <div className="w-2/3 h-1.5 rounded bg-slate-700" />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="h-2 w-24 rounded bg-slate-700" />
            <div className="h-5 w-16 rounded bg-cyan-500/20 border border-cyan-400/30" />
          </div>
        </div>
      );

    case 'ridecompare-web':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#0B1120] via-[#0F1B2E] to-[#08101C] p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-20 rounded bg-sky-400/40" />
            <div className="flex gap-1.5">
              <div className="h-2.5 w-8 rounded bg-slate-700" />
              <div className="h-2.5 w-8 rounded bg-slate-700" />
            </div>
          </div>
          <div className="grid grid-cols-5 gap-2.5 my-3 items-stretch">
            <div className="col-span-2 rounded-lg bg-[#141E2E] border border-slate-700/70 p-2.5 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded bg-cyan-400/35" />
                <div className="h-2 w-4/5 rounded bg-teal-400/35" />
              </div>
              <svg viewBox="0 0 60 40" className="w-full h-10 mt-2">
                <path d="M6 32 Q 25 28 32 16 T 54 8" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="6" cy="32" r="3" fill="#22D3EE" />
                <circle cx="54" cy="8" r="3" fill="#2DD4BF" />
              </svg>
            </div>
            <div className="col-span-3 space-y-2">
              <div className="h-10 rounded-lg bg-[#141E2E] border border-cyan-400/45 px-2.5 flex items-center justify-between">
                <div className="w-16 h-2 rounded bg-slate-300/60" />
                <div className="w-10 h-4 rounded bg-teal-400/25 border border-teal-400/40" />
              </div>
              <div className="h-10 rounded-lg bg-[#141E2E] border border-slate-700/60 px-2.5 flex items-center justify-between">
                <div className="w-14 h-2 rounded bg-slate-500/70" />
                <div className="w-9 h-3 rounded bg-slate-700" />
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <span className="h-1.5 w-12 rounded bg-cyan-400/40" />
            <span className="h-1.5 w-8 rounded bg-slate-700" />
          </div>
        </div>
      );

    case 'mobile-ui':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#0B1120] via-[#111C2D] to-[#080F1B] p-4 flex items-center justify-center gap-4">
          {/* Phone Frame 1 */}
          <div className="w-24 h-36 rounded-2xl bg-[#141E2E] border border-cyan-400/35 p-2.5 flex flex-col justify-between shadow-lg">
            <div className="w-8 h-1 rounded-full bg-slate-600 mx-auto" />
            <div className="space-y-1.5">
              <div className="h-10 rounded-lg bg-gradient-to-r from-cyan-500/25 to-teal-500/25 border border-cyan-400/30" />
              <div className="h-2 w-14 rounded bg-slate-400/50" />
              <div className="h-2 w-10 rounded bg-slate-600" />
            </div>
            <div className="flex justify-around pt-1 border-t border-slate-800">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
            </div>
          </div>
          {/* Phone Frame 2 */}
          <div className="w-24 h-32 rounded-2xl bg-[#111827] border border-slate-700/80 p-2.5 flex flex-col justify-between opacity-85 translate-y-2">
            <div className="w-8 h-1 rounded-full bg-slate-700 mx-auto" />
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-8 rounded bg-slate-800 border border-slate-700" />
              <div className="h-8 rounded bg-slate-800 border border-slate-700" />
              <div className="col-span-2 h-8 rounded bg-teal-500/15 border border-teal-500/30" />
            </div>
            <div className="h-2 w-12 rounded bg-slate-700 mx-auto" />
          </div>
        </div>
      );

    case 'user-flow':
    default:
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#0B1120] via-[#101B2D] to-[#09121F] p-5 flex flex-col justify-center">
          <svg viewBox="0 0 260 120" className="w-full h-32" aria-hidden="true">
            {/* Connectors */}
            <path d="M58 60 H92 M148 60 H182 M120 38 V22 H182" stroke="#22D3EE" strokeOpacity="0.45" strokeWidth="1.8" strokeDasharray="4 3" fill="none" />
            <path d="M120 82 V98 H182" stroke="#2DD4BF" strokeOpacity="0.45" strokeWidth="1.8" strokeDasharray="4 3" fill="none" />
            {/* Nodes */}
            <rect x="10" y="42" width="48" height="36" rx="8" fill="#141E2E" stroke="#38BDF8" strokeOpacity="0.6" />
            <rect x="92" y="42" width="56" height="36" rx="8" fill="#141E2E" stroke="#22D3EE" strokeOpacity="0.8" />
            <rect x="182" y="8" width="66" height="28" rx="6" fill="#141E2E" stroke="#2DD4BF" strokeOpacity="0.65" />
            <rect x="182" y="46" width="66" height="28" rx="6" fill="#141E2E" stroke="#38BDF8" strokeOpacity="0.5" />
            <rect x="182" y="84" width="66" height="28" rx="6" fill="#141E2E" stroke="#94A3B8" strokeOpacity="0.4" />
            {/* Tiny label lines */}
            <rect x="18" y="56" width="32" height="4" rx="2" fill="#CBD5E1" fillOpacity="0.55" />
            <rect x="102" y="56" width="36" height="4" rx="2" fill="#22D3EE" fillOpacity="0.8" />
            <rect x="192" y="20" width="44" height="4" rx="2" fill="#2DD4BF" fillOpacity="0.7" />
            <rect x="192" y="58" width="40" height="4" rx="2" fill="#CBD5E1" fillOpacity="0.5" />
            <rect x="192" y="96" width="36" height="4" rx="2" fill="#94A3B8" fillOpacity="0.5" />
          </svg>
        </div>
      );
  }
}
