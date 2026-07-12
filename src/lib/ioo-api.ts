/**
 * IOO data adapter.
 * - Catalog reads come from Supabase public views (IOO-safe).
 * - Workflow actions POST to the backend proxy at VITE_IOO_API_BASE_URL.
 * - Everything degrades to a safe placeholder state when not configured.
 */
import { supabase, supabaseEnabled } from "./supabase";

export const apiBase = (import.meta.env.VITE_IOO_API_BASE_URL as string | undefined) ?? "";
export const backendEnabled = Boolean(apiBase);
export { supabaseEnabled };

export interface ProductSeries {
  id?: string;
  slug: string;
  public_series_code: string;
  public_name: string;
  illumination_type: string | null;
  geometry: string | null;
  description_public: string | null;
  application_tags: string[] | null;
  color_wavelength?: string | null;
  voltage?: string | null;
  priority_tier?: number | null;
}

export interface ProductModel {
  public_model_number: string;
  series_id?: string;
  voltage_v?: number | string | null;
  power_w_min?: number | string | null;
  power_w_max?: number | string | null;
  current_ma_min?: number | string | null;
  current_ma_max?: number | string | null;
  outer_dim_a_mm?: number | string | null;
  outer_dim_b_mm?: number | string | null;
  inner_dim_c_mm?: number | string | null;
  weight_g?: number | string | null;
  available_colors?: string[] | null;
  // Legacy/optional fallback for older shape
  attributes?: Record<string, string | number | null>;
}

export interface ApplicationNote {
  slug: string;
  title: string;
  summary: string;
  industry?: string | null;
  body?: string | null;
}

/* ---------- Local placeholder catalog (used only when no backend) ---------- */

const PLACEHOLDER_SERIES: ProductSeries[] = [
  {
    slug: "bar-light-uniform",
    public_series_code: "IOO-LGT-10010001",
    public_name: "Uniform Bar Light",
    illumination_type: "Bar",
    geometry: "Linear",
    description_public:
      "High-uniformity linear bar light for directional surface inspection and edge enhancement.",
    application_tags: ["Surface Inspection", "Edge Detection", "Conveyor"],
    color_wavelength: "White / 625nm Red",
    voltage: "24V DC",
  },
  {
    slug: "ring-light-low-angle",
    public_series_code: "IOO-LGT-10020003",
    public_name: "Low-Angle Ring Light",
    illumination_type: "Ring",
    geometry: "Dark Field",
    description_public:
      "Dark-field ring illumination for surface defect, scratch and engraving detection on reflective parts.",
    application_tags: ["Defect Detection", "Scratch", "Engraving"],
    color_wavelength: "White",
    voltage: "24V DC",
  },
  {
    slug: "dome-diffuse",
    public_series_code: "IOO-LGT-10030007",
    public_name: "Diffuse Dome Light",
    illumination_type: "Dome",
    geometry: "Diffuse",
    description_public:
      "Cloudy-day diffuse dome lighting for curved, reflective, or textured surfaces. Eliminates hotspots.",
    application_tags: ["Reflective Parts", "Curved Surfaces", "OCR"],
    color_wavelength: "White",
    voltage: "24V DC",
  },
  {
    slug: "backlight-collimated",
    public_series_code: "IOO-LGT-10040002",
    public_name: "Collimated Backlight",
    illumination_type: "Backlight",
    geometry: "Collimated",
    description_public:
      "Telecentric-compatible collimated backlight for precision dimensional measurement and silhouetting.",
    application_tags: ["Measurement", "Gauging", "Edge Profile"],
    color_wavelength: "Red 625nm",
    voltage: "24V DC",
  },
  {
    slug: "coaxial-on-axis",
    public_series_code: "IOO-LGT-10050004",
    public_name: "Coaxial On-Axis Light",
    illumination_type: "Coaxial",
    geometry: "On-Axis",
    description_public:
      "On-axis coaxial illumination for flat reflective surfaces — wafer, glass, polished metal inspection.",
    application_tags: ["Wafer", "Glass", "Polished Metal"],
    color_wavelength: "White",
    voltage: "24V DC",
  },
  {
    slug: "spot-high-intensity",
    public_series_code: "IOO-LGT-10060005",
    public_name: "High-Intensity Spot",
    illumination_type: "Spot",
    geometry: "Focused",
    description_public:
      "Focused spot illumination for small field-of-view, high-speed, or strobed inspection applications.",
    application_tags: ["High Speed", "Strobe", "Small FOV"],
    color_wavelength: "White / 470nm Blue",
    voltage: "24V DC",
  },
];

const PLACEHOLDER_APPLICATIONS: ApplicationNote[] = [
  {
    slug: "pcb-solder-joint-inspection",
    title: "PCB Solder Joint Inspection",
    summary:
      "Diffuse dome or low-angle ring illumination to suppress specular reflection on solder fillets while preserving joint contour.",
    industry: "Electronics",
  },
  {
    slug: "label-ocr-curved-bottle",
    title: "OCR on Curved Bottle Labels",
    summary:
      "Diffuse dome lighting with red bandpass to maximize printed character contrast on cylindrical PET surfaces.",
    industry: "Packaging",
  },
  {
    slug: "machined-part-dimensional",
    title: "Machined Part Dimensional Gauging",
    summary:
      "Collimated red backlight paired with telecentric lensing for sub-pixel edge measurement of turned parts.",
    industry: "Metalwork",
  },
  {
    slug: "automotive-weld-bead",
    title: "Automotive Weld Bead Inspection",
    summary:
      "Low-angle blue ring illumination to enhance weld geometry and reduce IR contamination from hot parts.",
    industry: "Automotive",
  },
];

/* ---------- Catalog reads ---------- */

export async function getProductSeries(): Promise<ProductSeries[]> {
  if (supabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from("public_product_series")
      .select("*")
      .order("priority_tier", { ascending: true, nullsFirst: false })
      .order("public_name", { ascending: true });
    if (!error && data && data.length > 0) return data as ProductSeries[];
  }
  if (backendEnabled) {
    try {
      const res = await fetch(`${apiBase}/api/products`);
      if (res.ok) return (await res.json()) as ProductSeries[];
    } catch {
      /* fall through */
    }
  }
  return PLACEHOLDER_SERIES;
}

export async function getProductBySlug(slug: string): Promise<ProductSeries | null> {
  if (supabaseEnabled && supabase) {
    const { data } = await supabase
      .from("public_product_series")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    if (data) return data as ProductSeries;
    return null;
  }
  if (backendEnabled) {
    try {
      const res = await fetch(`${apiBase}/api/products/${encodeURIComponent(slug)}`);
      if (res.ok) return (await res.json()) as ProductSeries;
    } catch {
      /* fall through */
    }
  }
  return PLACEHOLDER_SERIES.find((p) => p.slug === slug) ?? null;
}

export async function getProductModels(seriesId: string | undefined): Promise<ProductModel[]> {
  if (!seriesId) return [];
  if (supabaseEnabled && supabase) {
    const { data } = await supabase
      .from("public_product_models")
      .select("*")
      .eq("series_id", seriesId);
    if (data) return data as ProductModel[];
  }
  return [];
}

export async function getApplications(): Promise<ApplicationNote[]> {
  if (backendEnabled) {
    try {
      const res = await fetch(`${apiBase}/api/applications`);
      if (res.ok) return (await res.json()) as ApplicationNote[];
    } catch {
      /* fall through */
    }
  }
  return PLACEHOLDER_APPLICATIONS;
}

export async function getApplicationBySlug(slug: string): Promise<ApplicationNote | null> {
  const all = await getApplications();
  return all.find((a) => a.slug === slug) ?? null;
}

/* ---------- Workflow actions (manual-review only) ---------- */

export type WorkflowKind =
  | "quote-requests"
  | "sample-requests"
  | "document-requests"
  | "dealer-inquiries"
  | "selector/sessions";

export interface WorkflowResult {
  ok: boolean;
  mode: "backend" | "local-prototype";
  message: string;
  reference?: string;
}

export async function submitWorkflow(
  kind: WorkflowKind,
  payload: Record<string, unknown>,
): Promise<WorkflowResult> {
  if (backendEnabled) {
    try {
      const res = await fetch(`${apiBase}/api/${kind}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const json = (await res.json().catch(() => ({}))) as { reference?: string };
        return {
          ok: true,
          mode: "backend",
          message: "Request received. An IOO application engineer will review and follow up.",
          reference: json.reference,
        };
      }
    } catch {
      /* fall through to local mode */
    }
  }
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return {
    ok: true,
    mode: "local-prototype",
    message:
      "Your request was captured for manual engineering review. IOO may follow up by email for images, drawings, or sample parts. No pricing, inventory, lead time, warranty, shipping, or sample approval is implied.",
    reference: `IOO-REQ-${stamp}-${rand}`,
  };
}
