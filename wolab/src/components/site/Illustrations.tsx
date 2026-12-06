import type { IllustrationId } from "@/data/catalog";

const primary = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 3.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const guide = {
  fill: "none",
  stroke: "#c3ceda",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function StageSvg({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 640 480" className="h-full w-full text-navy" aria-hidden="true">
      {children}
    </svg>
  );
}

function DesktopFrame() {
  return (
    <StageSvg>
      <path {...guide} d="M70 412 H570" />
      <rect {...primary} x="96" y="352" width="448" height="28" fill="white" />
      <path {...primary} d="M140 380 V404 M500 380 V404" />
      <rect {...primary} x="150" y="300" width="280" height="18" fill="white" />
      <path {...guide} d="M168 318 H412" />
      <path {...guide} d="M400 312 l14 6 l-14 6" />
      <rect {...primary} x="250" y="268" width="78" height="32" fill="white" />
      <rect {...primary} x="470" y="118" width="34" height="234" fill="white" />
      <rect {...primary} x="228" y="118" width="276" height="22" fill="white" />
      <rect {...primary} x="236" y="140" width="36" height="26" fill="white" />
      <path {...guide} d="M254 166 V248" strokeDasharray="5 7" />
      <rect {...primary} x="228" y="188" width="52" height="40" rx="4" fill="white" />
      <circle {...primary} cx="254" cy="208" r="9" fill="white" />
      <path {...guide} d="M248 208 h12 M254 202 v12" />
    </StageSvg>
  );
}

function PortableCase() {
  return (
    <StageSvg>
      <rect {...primary} x="92" y="132" width="456" height="268" rx="18" fill="white" />
      <path {...guide} d="M92 188 H548" />
      <path {...primary} d="M268 132 v-26 h104 v26" />
      <rect {...primary} x="132" y="250" width="20" height="34" rx="2" fill="white" />
      <rect {...primary} x="488" y="250" width="20" height="34" rx="2" fill="white" />
      <path {...primary} d="M176 312 H470" />
      <rect {...primary} x="292" y="286" width="72" height="48" rx="4" fill="white" />
      <path {...primary} d="M328 286 V230" />
      <rect {...primary} x="304" y="196" width="48" height="36" rx="3" fill="white" />
      <circle {...primary} cx="328" cy="214" r="8" fill="white" />
      <path {...guide} d="M196 348 H450" />
      <path {...guide} d="M438 341 l14 7 l-14 7" />
    </StageSvg>
  );
}

function FloorFrame() {
  return (
    <StageSvg>
      <path {...guide} d="M80 420 H560" />
      <rect {...primary} x="150" y="388" width="340" height="22" fill="white" />
      <path {...primary} d="M190 410 V428 M450 410 V428" />
      <rect {...primary} x="292" y="78" width="36" height="310" fill="white" />
      <rect {...primary} x="328" y="150" width="130" height="18" fill="white" />
      <rect {...primary} x="430" y="168" width="44" height="36" rx="3" fill="white" />
      <circle {...primary} cx="452" cy="186" r="8" fill="white" />
      <path {...guide} d="M452 204 V300" strokeDasharray="5 7" />
      <rect {...primary} x="176" y="300" width="200" height="16" fill="white" />
      <rect {...primary} x="230" y="274" width="64" height="26" fill="white" />
      <path {...guide} d="M120 120 V360" />
      <path {...guide} d="M112 120 H128 M112 360 H128" />
    </StageSvg>
  );
}

function Gantry() {
  return (
    <StageSvg>
      <path {...guide} d="M70 412 H570" />
      <rect {...primary} x="110" y="352" width="420" height="20" fill="white" />
      <rect {...primary} x="140" y="128" width="26" height="224" fill="white" />
      <rect {...primary} x="474" y="128" width="26" height="224" fill="white" />
      <rect {...primary} x="140" y="108" width="360" height="26" fill="white" />
      <rect {...primary} x="286" y="134" width="68" height="32" fill="white" />
      <rect {...primary} x="308" y="166" width="22" height="112" fill="white" />
      <rect {...primary} x="292" y="270" width="54" height="36" rx="3" fill="white" />
      <circle {...primary} cx="319" cy="288" r="8" fill="white" />
      <rect {...primary} x="276" y="324" width="70" height="28" fill="white" />
      <path {...guide} d="M180 340 H460" />
      <path {...guide} d="M448 333 l14 7 l-14 7" />
    </StageSvg>
  );
}

export function Illustration({ id }: { id: IllustrationId }) {
  if (id === "portable-case") return <PortableCase />;
  if (id === "floor-frame") return <FloorFrame />;
  if (id === "gantry") return <Gantry />;
  return <DesktopFrame />;
}
