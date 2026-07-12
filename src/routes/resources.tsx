import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, BookOpen, Camera, Aperture, Lightbulb, Database, HelpCircle, Wrench, Cpu, Filter } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Badge } from "@/components/site/Badges";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Knowledge Base | IOO PRO — Industrial Optics Online" },
      {
        name: "description",
        content:
          "Technical resource hub for industrial machine vision — lighting guide, camera and lens selection, application notes, data services, and FAQ. Engineering-reviewed reference.",
      },
    ],
  }),
  component: KnowledgePage,
});

type Category =
  | "Lighting Guide"
  | "Camera Selection"
  | "Lens Selection"
  | "Mounting"
  | "Smart Camera Lighting"
  | "Optical Accessories"
  | "Application Notes"
  | "Data Services"
  | "FAQ";

interface Article {
  slug: string;
  title: string;
  summary: string;
  category: Category;
  readingMin: number;
  to?: string;
  external?: boolean;
}

const CATEGORIES: { key: Category | "All"; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "All", icon: BookOpen },
  { key: "Lighting Guide", icon: Lightbulb },
  { key: "Camera Selection", icon: Camera },
  { key: "Lens Selection", icon: Aperture },
  { key: "Mounting", icon: Wrench },
  { key: "Smart Camera Lighting", icon: Cpu },
  { key: "Optical Accessories", icon: Filter },
  { key: "Application Notes", icon: BookOpen },
  { key: "Data Services", icon: Database },
  { key: "FAQ", icon: HelpCircle },
];

const ARTICLES: Article[] = [
  {
    slug: "lighting-guide",
    title: "Machine Vision Lighting Guide",
    summary:
      "Working reference on geometry, wavelength, diffusion, strobing, and environment for inspection lighting selection.",
    category: "Lighting Guide",
    readingMin: 8,
    to: "/lighting-guide",
  },
  {
    slug: "geometry-first",
    title: "Why Geometry Comes Before Wavelength",
    summary:
      "Front bright-field vs. dark-field vs. dome vs. backlight: choosing the right geometry usually matters more than color.",
    category: "Lighting Guide",
    readingMin: 5,
    to: "/lighting-guide",
  },
  {
    slug: "camera-sensor-choice",
    title: "Choosing a Camera Sensor for Inspection",
    summary:
      "Pixel size, resolution, sensor format, mono vs. color, and shutter type — how each affects defect visibility.",
    category: "Camera Selection",
    readingMin: 6,
    to: "/cameras",
  },
  {
    slug: "interface-tradeoffs",
    title: "USB3 vs. GigE vs. 10 GigE vs. CoaXPress",
    summary:
      "Interface trade-offs for bandwidth, cable length, host load, and multi-camera systems.",
    category: "Camera Selection",
    readingMin: 5,
    to: "/cameras",
  },
  {
    slug: "lens-focal-selection",
    title: "Focal Length, FOV, and Working Distance",
    summary:
      "How to pick a focal length from FOV and working distance, and what image circle you actually need.",
    category: "Lens Selection",
    readingMin: 6,
    to: "/lenses",
  },
  {
    slug: "telecentric-when",
    title: "When You Need a Telecentric Lens",
    summary:
      "Precision measurement, low distortion, and depth-of-field constraints where telecentric optics are the right answer.",
    category: "Lens Selection",
    readingMin: 4,
    to: "/lenses",
  },
  {
    slug: "app-ocr",
    title: "Application Note — OCR on Printed Labels",
    summary:
      "Lighting geometry, camera resolution, and lens choice for OCR on flat and curved labels.",
    category: "Application Notes",
    readingMin: 5,
    to: "/applications",
  },
  {
    slug: "app-scratch",
    title: "Application Note — Scratch Detection on Metal",
    summary:
      "Dark-field, low-angle ring, and coaxial approaches for scratches, dents, and tool marks on metal surfaces.",
    category: "Application Notes",
    readingMin: 6,
    to: "/applications",
  },
  {
    slug: "data-services-overview",
    title: "IOO Data Services Overview",
    summary:
      "Sample image capture, labeling, and dataset preparation to support downstream inspection workflows.",
    category: "Data Services",
    readingMin: 4,
    to: "/data-services",
  },
  {
    slug: "faq-quote",
    title: "FAQ — How does the review & quote flow work?",
    summary:
      "What IOO commits to and what it doesn't: engineering review, sample images, and follow-up.",
    category: "FAQ",
    readingMin: 3,
    to: "/quote",
  },
  {
    slug: "faq-inventory",
    title: "FAQ — Do you publish inventory or lead time?",
    summary:
      "IOO PRO is review and quote only. Inventory, lead time, warranty, and final pricing are confirmed manually.",
    category: "FAQ",
    readingMin: 2,
    to: "/about",
  },
  {
    slug: "mounting-basics",
    title: "How to Choose a Machine Vision Mounting Setup",
    summary:
      "Base plate, posts, camera / light / lens mounts, and adjustability. What actually matters when building an inspection station.",
    category: "Mounting",
    readingMin: 5,
    to: "/mounting",
  },
  {
    slug: "smart-camera-lighting",
    title: "Smart Camera Lighting Integration Basics",
    summary:
      "Trigger / strobe timing, I/O modules, Ethernet-ready concepts, and coordinating light with smart-camera decision windows.",
    category: "Smart Camera Lighting",
    readingMin: 6,
    to: "/smart-camera-lighting",
  },
  {
    slug: "optical-accessories",
    title: "Filters, Polarizers, and Calibration Targets for Machine Vision",
    summary:
      "When to reach for a bandpass filter, when a polarizer helps, and how calibration targets underpin measurement accuracy.",
    category: "Optical Accessories",
    readingMin: 5,
    to: "/optical-accessories",
  },
];

function KnowledgePage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category | "All">("All");

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      if (cat !== "All" && a.category !== cat) return false;
      if (!ql) return true;
      return `${a.title} ${a.summary} ${a.category}`.toLowerCase().includes(ql);
    });
  }, [q, cat]);

  return (
    <div className="w-full max-w-full">
      <PageHeader
        eyebrow="Knowledge Base"
        title="Engineering resources"
        description="Technical reference for industrial machine vision — lighting, cameras, lenses, application notes, data services, and FAQ. Written for engineers, not marketing."
      />
      <div className="mx-auto w-full max-w-6xl px-4 py-6 lg:px-6">
        {/* Search + category chips */}
        <div className="mb-5 flex flex-col gap-3">
          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search articles, e.g. telecentric, OCR, dome…"
              className="w-full rounded border border-input bg-background py-2 pl-9 pr-3 text-sm"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map(({ key, icon: Icon }) => {
              const active = cat === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCat(key)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? "border-navy bg-navy text-navy-foreground"
                      : "border-border bg-background text-navy hover:bg-secondary"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {key}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-3 text-xs text-muted-foreground">
          {filtered.length} article{filtered.length === 1 ? "" : "s"}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded border border-dashed border-border bg-surface p-8 text-center text-sm text-muted-foreground">
            No articles match. Try clearing the search or category filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {filtered.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        )}

        <p className="mt-8 max-w-3xl text-xs text-muted-foreground">
          The knowledge base is engineering reference only. It does not commit inventory, lead time,
          final pricing, warranty, or guaranteed fit — IOO engineering confirms deployment.
        </p>
      </div>
    </div>
  );
}

function ArticleCard({ article }: { article: Article }) {
  const inner = (
    <>
      <div className="flex items-center justify-between gap-2">
        <Badge tone="amber">{article.category}</Badge>
        <span className="text-[11px] text-muted-foreground">{article.readingMin} min read</span>
      </div>
      <h2 className="mt-2 break-words text-base font-semibold text-navy group-hover:text-navy">
        {article.title}
      </h2>
      <p className="mt-1 break-words text-sm text-muted-foreground">{article.summary}</p>
    </>
  );
  if (article.to) {
    return (
      <Link
        to={article.to}
        className="group block min-w-0 rounded border border-border bg-card p-4 transition-colors hover:border-navy"
      >
        {inner}
      </Link>
    );
  }
  return <div className="min-w-0 rounded border border-border bg-card p-4">{inner}</div>;
}
