export type KitItem = {
  model: string;
  voltageWatt: string;
  current: string;
  weight: string;
  quantity: string;
};

export const VISIONLUX_KIT = {
  partner: "VisionLux",
  code: "VL-LIGHTING-V1",
  name: "Lighting demo kit",
  summary:
    "VisionLux VL-LIGHTING-V1 is a lighting demo kit with several types of illuminators. It is suitable for lab and production use. Availability is listed as pre-order.",
};

export const TMS_KIT = {
  partner: "TMS-Lite",
  code: "DK-AD-LIGHTING-V3-PT",
  name: "Illuminator advance demo kit V3",
  summary:
    "TMS-Lite DK-AD-LIGHTING-V3-PT is an illuminator advance demo kit. The published contents are below. WOLAB quotes the kit; the illuminators remain TMS-Lite models.",
};

export const TMS_ILLUMINATORS: KitItem[] = [
  { model: "LBRX-00-080-3-R-24V", voltageWatt: "24 V / 1.58 W", current: "66 mA", weight: "70 g", quantity: "1" },
  { model: "LBRX-00-080-6-W-24V", voltageWatt: "24 V / 3.46 W", current: "144 mA", weight: "100 g", quantity: "1" },
  { model: "LBRQ-00-040-3-W-24V", voltageWatt: "24 V / 4.03 W", current: "168 mA", weight: "385 g", quantity: "1" },
  { model: "LSW-15-090-4-W-24V", voltageWatt: "24 V / 10.08 W", current: "420 mA", weight: "180 g", quantity: "1" },
  { model: "LSW-30-090-4-W-24V", voltageWatt: "24 V / 10.44 W", current: "435 mA", weight: "200 g", quantity: "1" },
  { model: "LLA-90-100-1-B-24V", voltageWatt: "24 V / 3.24 W", current: "135 mA", weight: "100 g", quantity: "1" },
  { model: "DFR4-00-100-1-W-24V", voltageWatt: "24 V / 5.40 W", current: "225 mA", weight: "160 g", quantity: "1" },
  { model: "DLR3-60-100-1-W-24V", voltageWatt: "24 V / 6.50 W", current: "270 mA", weight: "205 g", quantity: "1" },
  { model: "DLF2-90-070-1-R-24V", voltageWatt: "24 V / 2.88 W", current: "120 mA", weight: "150 g", quantity: "1" },
  { model: "HPD2-00-100-1-W-24V", voltageWatt: "24 V / 6.48 W", current: "270 mA", weight: "210 g", quantity: "1" },
  { model: "BHS4-00-090-X-R-24V", voltageWatt: "24 V / 5.184 W", current: "216 mA", weight: "200 g", quantity: "1" },
  { model: "IDS5-00-100-1-W-24V", voltageWatt: "24 V / 1.58 W", current: "66 mA", weight: "152 g", quantity: "1" },
  { model: "CAS2-00-040-X-W-24V", voltageWatt: "24 V / 8.40 W", current: "350 mA", weight: "360 g", quantity: "1" },
];

export const TMS_ACCESSORIES: Array<{ item: string; quantity: string }> = [
  { item: "SD-2000-D1", quantity: "1" },
  { item: "Power cord (UK / US / EU)", quantity: "1" },
  { item: "24 V power adapter", quantity: "1" },
  { item: "EXT-24V-F-3M", quantity: "2" },
  { item: "EXT-24V-F-Y4-3M", quantity: "1" },
  { item: "Case, 16 cm × 33 cm × 46 cm", quantity: "1" },
];

export function lightingQuoteOption(partner: string, code: string, name: string): string {
  return `${partner} ${code} — ${name}`;
}
