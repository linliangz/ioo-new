/**
 * Full specification tables transcribed from the 2026 equipment sheets.
 * Where the 2024 English edition agrees, its wording is used.
 * Where the two editions differ, the 2026 figures are used.
 */

export type SpecGroup = {
  title: string;
  rows: Array<{ label: string; values: string[] }>;
};

export type ModelSpec = {
  /** Column headings when a model has more than one published configuration. */
  columns: string[];
  groups: SpecGroup[];
};

const ENVIRONMENT =
  "Working temperature −20 °C to 48 °C. Working humidity −5 °C to 50 °C. Keep the stage away from an external vibration source.";

const IO = "24 V supply; encoder A±/B±; trigger; two spare inputs and outputs.";

const USE_VISION =
  "Functional checks and demonstrations for industrial 3D vision, 2D vision, laser displacement sensors, and fiber sensors.";

const USE_DESKTOP =
  "Inspection and demonstration with 3D cameras, 2D cameras, point lasers, and displacement sensors.";

export const MODEL_SPECS: Record<string, ModelSpec> = {
  "WO-P180": {
    columns: [],
    groups: [
      {
        title: "Equipment",
        rows: [
          {
            label: "Overall dimensions",
            values: ["518 × 410 × 200 mm (20.4 × 16.1 × 7.9 in)"],
          },
          { label: "Weight", values: ["22 kg"] },
          {
            label: "Includes",
            values: [
              "Instrument case, linear-motor stage, camera head with up/down, left/right, and rotation fine adjust, and a PLC with an HMI.",
            ],
          },
          {
            label: "Stowage",
            values: ["The camera head stows on a post and locks with a knob."],
          },
          { label: "Colour", values: ["Natural anodized aluminum"] },
          { label: "Use", values: [USE_VISION] },
          { label: "Environment", values: [ENVIRONMENT] },
          { label: "Optional accessories", values: ["None listed"] },
        ],
      },
      {
        title: "Linear motor",
        rows: [
          { label: "Travel", values: ["180 mm (7.1 in)"] },
          { label: "Repeatability", values: ["±2 μm"] },
          { label: "Guide straightness", values: ["±3 μm"] },
          { label: "Vertical runout", values: ["±2 μm"] },
          { label: "Load", values: ["5 kg"] },
        ],
      },
      {
        title: "Controls",
        rows: [
          { label: "Supply", values: ["AC 220 V ±10%, 50 Hz"] },
          { label: "Power", values: ["200 W"] },
          { label: "Servo drive", values: ["Servotronix or Googoltech"] },
          { label: "PLC", values: ["Panasonic"] },
          { label: "Touchscreen", values: ["Weinview"] },
          { label: "I/O", values: [IO] },
        ],
      },
    ],
  },
  "WO-P180S": {
    columns: [],
    groups: [
      {
        title: "Equipment",
        rows: [
          {
            label: "Overall dimensions",
            values: ["535 × 420 × 255 mm (21.1 × 16.5 × 10.0 in)"],
          },
          { label: "Weight", values: ["24 kg"] },
          {
            label: "Includes",
            values: [
              "Instrument case, linear-motor stage, camera bracket with up/down fine adjust, and a PLC with an HMI.",
            ],
          },
          {
            label: "Stowage",
            values: [
              "The camera bracket comes off and stores in the case. The camera can stay on the bracket, so a set-up can travel without a full re-align.",
            ],
          },
          { label: "Colour", values: ["Natural anodized aluminum"] },
          { label: "Use", values: [USE_VISION] },
          { label: "Environment", values: [ENVIRONMENT] },
          { label: "Optional accessories", values: ["None listed"] },
        ],
      },
      {
        title: "Linear motor",
        rows: [
          { label: "Travel", values: ["180 mm (7.1 in)"] },
          { label: "Repeatability", values: ["±2 μm"] },
          { label: "Guide straightness", values: ["±3 μm"] },
          { label: "Vertical runout", values: ["±2 μm"] },
          { label: "Load", values: ["5 kg"] },
        ],
      },
      {
        title: "Controls",
        rows: [
          { label: "Supply", values: ["AC 220 V ±10%, 50 Hz"] },
          { label: "Power", values: ["200 W"] },
          { label: "Servo drive", values: ["Servotronix or Googoltech"] },
          { label: "PLC", values: ["Panasonic"] },
          { label: "Touchscreen", values: ["Weinview"] },
          { label: "I/O", values: [IO] },
        ],
      },
    ],
  },
  "WO-P160": {
    columns: ["Standard case", "Shorter case"],
    groups: [
      {
        title: "Equipment",
        rows: [
          {
            label: "Overall dimensions",
            values: [
              "518 × 410 × 200 mm (20.4 × 16.1 × 7.9 in)",
              "475 × 390 × 220 mm (18.7 × 15.4 × 8.7 in)",
            ],
          },
          { label: "Weight", values: ["16 kg", "16 kg"] },
          {
            label: "Includes",
            values: [
              "Instrument case, ball-screw stage, camera head with up/down and left/right fine adjust, and a PLC with an HMI.",
              "Instrument case, ball-screw stage, camera head with up/down and left/right fine adjust, and a PLC with an HMI.",
            ],
          },
          {
            label: "Stowage",
            values: [
              "The camera head stows on a post and locks with a knob.",
              "The camera head stows on a post and locks with a knob.",
            ],
          },
          {
            label: "Colour",
            values: ["Natural anodized aluminum", "Black anodized aluminum"],
          },
          { label: "Use", values: [USE_VISION, USE_VISION] },
          { label: "Environment", values: [ENVIRONMENT, ENVIRONMENT] },
          { label: "Optional accessories", values: ["None listed", "None listed"] },
        ],
      },
      {
        title: "Ball screw",
        rows: [
          { label: "Travel", values: ["160 mm (6.3 in)", "160 mm (6.3 in)"] },
          { label: "Repeatability", values: ["±0.02 mm", "±0.02 mm"] },
          { label: "Guide straightness", values: ["±6 μm", "±6 μm"] },
          { label: "Vertical runout", values: ["±10 μm", "±10 μm"] },
          { label: "Load", values: ["10 kg", "10 kg"] },
        ],
      },
      {
        title: "Controls",
        rows: [
          { label: "Supply", values: ["AC 220 V ±10%, 50 Hz", "AC 220 V ±10%, 50 Hz"] },
          { label: "Power", values: ["200 W", "200 W"] },
          { label: "Servo drive", values: ["Mitsubishi", "Mitsubishi"] },
          { label: "PLC", values: ["Panasonic", "Panasonic"] },
          { label: "Touchscreen", values: ["Weinview", "Weinview"] },
          { label: "I/O", values: [IO, IO] },
        ],
      },
    ],
  },
  "WO-P100": {
    columns: [],
    groups: [
      {
        title: "Equipment",
        rows: [
          {
            label: "Overall dimensions",
            values: ["560 × 350 × 235 mm (22.0 × 13.8 × 9.3 in)"],
          },
          { label: "Weight", values: ["16 kg"] },
          {
            label: "Includes",
            values: [
              "Instrument case, ball-screw stage, upper and lower camera locks, and a PLC with an HMI. The lower camera adjusts front/back and left/right.",
            ],
          },
          {
            label: "Stowage",
            values: [
              "The camera locks pack into a bag at the rear. Some parts do not stow in the case.",
            ],
          },
          { label: "Colour", values: ["Natural anodized aluminum"] },
          { label: "Use", values: [USE_VISION] },
          { label: "Environment", values: [ENVIRONMENT] },
          { label: "Optional accessories", values: ["None listed"] },
        ],
      },
      {
        title: "Ball screw",
        rows: [
          { label: "Travel", values: ["100 mm (3.9 in)"] },
          { label: "Repeatability", values: ["±0.02 mm"] },
          { label: "Guide straightness", values: ["±2 μm"] },
          { label: "Vertical runout", values: ["±5 μm"] },
          { label: "Load", values: ["10 kg"] },
        ],
      },
      {
        title: "Controls",
        rows: [
          { label: "Supply", values: ["AC 220 V ±10%, 50 Hz"] },
          { label: "Power", values: ["200 W"] },
          { label: "Motor", values: ["Closed-loop stepper, Jiemeikang"] },
          { label: "PLC", values: ["Panasonic"] },
          { label: "Touchscreen", values: ["Weinview"] },
          { label: "I/O", values: [IO] },
        ],
      },
    ],
  },
  "WO-D180": {
    columns: [],
    groups: [
      {
        title: "Equipment",
        rows: [
          {
            label: "Overall dimensions",
            values: ["500 × 600 × 875 mm (19.7 × 23.6 × 34.4 in)"],
          },
          { label: "Weight", values: ["40 kg"] },
          {
            label: "Includes",
            values: [
              "Welded sheet-metal frame, linear-motor stage, product fixture, and a PLC with an HMI. The part moves under a fixed camera.",
            ],
          },
          { label: "Colour", values: ["Black"] },
          { label: "Use", values: ["Industrial 3D vision inspection"] },
          { label: "Environment", values: [ENVIRONMENT] },
          { label: "Optional accessories", values: ["None listed"] },
        ],
      },
      {
        title: "Linear motor",
        rows: [
          { label: "Travel", values: ["180 mm (7.1 in)"] },
          { label: "Repeatability", values: ["±2 μm"] },
          { label: "Guide straightness", values: ["±3 μm"] },
          { label: "Vertical runout", values: ["±2 μm"] },
          { label: "Load", values: ["5 kg"] },
        ],
      },
      {
        title: "Controls",
        rows: [
          { label: "Supply", values: ["AC 220 V ±10%, 50 Hz"] },
          { label: "Power", values: ["200 W"] },
          { label: "Servo drive", values: ["Servotronix"] },
          { label: "PLC", values: ["Panasonic"] },
          { label: "Touchscreen", values: ["Weinview"] },
          { label: "I/O", values: [IO] },
        ],
      },
    ],
  },
  "WO-D400": {
    columns: ["730 × 480 × 650 mm", "614 × 390 × 650 mm"],
    groups: [
      {
        title: "Equipment",
        rows: [
          {
            label: "Overall dimensions",
            values: [
              "730 × 480 × 650 mm (28.7 × 18.9 × 25.6 in)",
              "614 × 390 × 650 mm (24.2 × 15.4 × 25.6 in)",
            ],
          },
          { label: "Weight", values: ["50 kg", "50 kg"] },
          {
            label: "Includes",
            values: [
              "Control enclosure, X-axis linear motor, 3D camera head, and a PLC with an HMI.",
              "Control enclosure, X-axis linear motor, 3D camera head, and a PLC with an HMI.",
            ],
          },
          {
            label: "Colour",
            values: [
              "High-gloss white baked enamel on the sheet metal. Natural and black anodized aluminum on the stage.",
              "High-gloss white baked enamel on the sheet metal. Natural and black anodized aluminum on the stage.",
            ],
          },
          { label: "Use", values: [USE_DESKTOP, USE_DESKTOP] },
          { label: "Environment", values: [ENVIRONMENT, ENVIRONMENT] },
          {
            label: "Optional accessories",
            values: [
              "XY-theta single-camera head, Y-theta dual-camera head, backlight glass frame, light-source frame.",
              "XY-theta single-camera head, Y-theta dual-camera head, backlight glass frame, light-source frame.",
            ],
          },
        ],
      },
      {
        title: "Linear motor",
        rows: [
          { label: "Travel", values: ["400 mm (15.7 in)", "400 mm (15.7 in)"] },
          { label: "Repeatability", values: ["±2 μm", "±2 μm"] },
          { label: "Guide straightness", values: ["±3 μm", "±3 μm"] },
          { label: "Vertical runout", values: ["±2 μm", "±2 μm"] },
          { label: "Load", values: ["5 kg", "5 kg"] },
        ],
      },
      {
        title: "Controls",
        rows: [
          { label: "Supply", values: ["AC 220 V ±10%, 50 Hz", "AC 220 V ±10%, 50 Hz"] },
          { label: "Power", values: ["500 W", "500 W"] },
          { label: "Servo drive", values: ["Servotronix or Googoltech", "Servotronix or Googoltech"] },
          { label: "PLC", values: ["Omron or Panasonic", "Omron or Panasonic"] },
          { label: "Touchscreen", values: ["Weinview", "Weinview"] },
          { label: "I/O", values: [IO, IO] },
        ],
      },
    ],
  },
  "WO-D1000": {
    columns: [],
    groups: [
      {
        title: "Equipment",
        rows: [
          {
            label: "Overall dimensions",
            values: ["1330 × 490 × 706 mm (52.4 × 19.3 × 27.8 in)"],
          },
          { label: "Weight", values: ["70 kg"] },
          {
            label: "Includes",
            values: ["Control enclosure, X-axis linear motor, 3D camera head, and a PLC with an HMI."],
          },
          {
            label: "Colour",
            values: [
              "High-gloss white baked enamel on the sheet metal. Natural and black anodized aluminum on the stage.",
            ],
          },
          { label: "Use", values: [USE_DESKTOP] },
          { label: "Environment", values: [ENVIRONMENT] },
          {
            label: "Optional accessories",
            values: [
              "XY-theta single-camera head, Y-theta dual-camera head, and a moving camera-head mount.",
            ],
          },
        ],
      },
      {
        title: "Linear motor",
        rows: [
          { label: "Travel", values: ["1000 mm (39.4 in)"] },
          { label: "Repeatability", values: ["±1 μm"] },
          { label: "Guide straightness", values: ["±4 μm"] },
          { label: "Vertical runout", values: ["±3 μm"] },
          { label: "Load", values: ["5 kg"] },
        ],
      },
      {
        title: "Controls",
        rows: [
          { label: "Supply", values: ["AC 220 V ±10%, 50 Hz"] },
          { label: "Power", values: ["500 W"] },
          { label: "Servo drive", values: ["Servotronix or Googoltech"] },
          { label: "PLC", values: ["Omron or Panasonic"] },
          { label: "Touchscreen", values: ["Weinview"] },
          { label: "I/O", values: [IO] },
        ],
      },
    ],
  },
  "WO-D250": {
    columns: [],
    groups: [
      {
        title: "Equipment",
        rows: [
          {
            label: "Overall dimensions",
            values: ["490 × 470 × 612 mm (19.3 × 18.5 × 24.1 in)"],
          },
          { label: "Weight", values: ["40 kg"] },
          {
            label: "Includes",
            values: [
              "Linear-motor stage, camera mount with height and rotation adjustment, and a PLC with an HMI.",
            ],
          },
          {
            label: "Colour",
            values: ["Computer-white baked enamel, natural marble, and natural anodized aluminum."],
          },
          { label: "Use", values: ["Industrial 3D vision inspection"] },
          { label: "Environment", values: [ENVIRONMENT] },
          { label: "Optional accessories", values: ["None listed"] },
        ],
      },
      {
        title: "Linear motor",
        rows: [
          { label: "Travel", values: ["250 mm (9.8 in)"] },
          { label: "Repeatability", values: ["±1 μm"] },
          { label: "Guide straightness", values: ["±3 μm"] },
          { label: "Vertical runout", values: ["±2 μm"] },
          { label: "Load", values: ["10 kg"] },
        ],
      },
      {
        title: "Controls",
        rows: [
          { label: "Supply", values: ["AC 220 V ±10%, 50 Hz"] },
          { label: "Power", values: ["500 W"] },
          { label: "Servo drive", values: ["Servotronix"] },
          { label: "PLC", values: ["Panasonic or Mitsubishi"] },
          { label: "Touchscreen", values: ["Samkoon"] },
          { label: "I/O", values: [IO] },
        ],
      },
    ],
  },
  "WO-F380": {
    columns: [],
    groups: [
      {
        title: "Equipment",
        rows: [
          {
            label: "Overall dimensions",
            values: ["640 × 590 × 1300 mm (25.2 × 23.2 × 51.2 in)"],
          },
          { label: "Weight", values: ["About 120 kg"] },
          {
            label: "Includes",
            values: [
              "Linear-motor stage, camera mount with height and rotation adjustment, and a PLC with an HMI.",
            ],
          },
          {
            label: "Colour",
            values: ["Computer-white baked enamel, natural marble, and natural anodized aluminum."],
          },
          { label: "Use", values: ["Industrial 3D vision inspection"] },
          { label: "Environment", values: [ENVIRONMENT] },
          { label: "Optional accessories", values: ["None listed"] },
        ],
      },
      {
        title: "Linear motor",
        rows: [
          { label: "Travel", values: ["380 mm (15.0 in)"] },
          { label: "Repeatability", values: ["±1 μm"] },
          { label: "Guide straightness", values: ["±3 μm"] },
          { label: "Vertical runout", values: ["±2 μm"] },
          { label: "Load", values: ["10 kg"] },
        ],
      },
      {
        title: "Controls",
        rows: [
          { label: "Supply", values: ["AC 220 V ±10%, 50 Hz"] },
          { label: "Power", values: ["500 W"] },
          { label: "Linear-motor drive", values: ["Servotronix or Googoltech"] },
          { label: "PLC", values: ["Panasonic or Mitsubishi"] },
          { label: "Touchscreen", values: ["Samkoon"] },
          { label: "I/O", values: [IO] },
        ],
      },
    ],
  },
  "WO-XYZ": {
    columns: ["Compact XY", "Desktop XYZ", "Floor XYZ"],
    groups: [
      {
        title: "Equipment",
        rows: [
          {
            label: "Overall dimensions",
            values: [
              "560 × 560 × 615 mm (22.0 × 22.0 × 24.2 in)",
              "560 × 560 × 1013 mm (22.0 × 22.0 × 39.9 in)",
              "770 × 1068 × 1700 mm (30.3 × 42.0 × 66.9 in)",
            ],
          },
          { label: "Weight", values: ["90 kg", "120 kg", "600 kg"] },
          {
            label: "Includes",
            values: [
              "Control frame, crossed X/Y linear motors, a Z fine-adjust stage, and a motion controller with a display.",
              "Control frame, crossed X/Y linear motors, a Z ball-screw stage, and a motion controller with a display.",
              "Lower sheet-metal frame, crossed X/Y linear motors, a Z ball-screw stage, and a motion controller with a display.",
            ],
          },
          {
            label: "Colour",
            values: [
              "Computer-white baked enamel on the sheet metal. Black marble and black anodized aluminum on the stage.",
              "Computer-white baked enamel on the sheet metal. Black marble and black anodized aluminum on the stage.",
              "Computer-white baked enamel on the sheet metal. Black marble and black anodized aluminum on the stage.",
            ],
          },
          {
            label: "Use",
            values: [
              "Small parts, with an industrial 3D camera.",
              "Small parts, with an industrial 3D camera.",
              "Larger parts, with repeated passes of an industrial 3D camera.",
            ],
          },
          { label: "Environment", values: [ENVIRONMENT, ENVIRONMENT, ENVIRONMENT] },
          { label: "Optional accessories", values: ["None listed", "None listed", "None listed"] },
        ],
      },
      {
        title: "X/Y linear motors",
        rows: [
          {
            label: "Travel",
            values: [
              "X 180 mm (7.1 in), Y 180 mm (7.1 in)",
              "X 180 mm (7.1 in), Y 180 mm (7.1 in)",
              "X 350 mm (13.8 in), Y 300 mm (11.8 in)",
            ],
          },
          { label: "Repeatability", values: ["±1 μm", "±1 μm", "±0.5 μm"] },
          { label: "Guide straightness", values: ["±3 μm", "±3 μm", "±3 μm"] },
          { label: "Vertical runout", values: ["±2 μm", "±2 μm", "±3 μm"] },
          { label: "Squareness", values: ["±0.005°", "±0.005°", "±0.02°"] },
          { label: "Load", values: ["5 kg", "5 kg", "5 kg"] },
        ],
      },
      {
        title: "Z axis",
        rows: [
          {
            label: "Travel",
            values: ["100 mm (3.9 in), fine adjust", "100 mm (3.9 in), ball screw", "300 mm (11.8 in), ball screw"],
          },
          { label: "Repeatability", values: ["—", "—", "±0.02 mm"] },
          { label: "Load", values: ["5 kg", "20 kg", "30 kg"] },
        ],
      },
      {
        title: "Controls",
        rows: [
          {
            label: "Supply",
            values: ["AC 220 V ±10%, 50 Hz", "AC 220 V ±10%, 50 Hz", "AC 220 V ±10%, 50 Hz"],
          },
          { label: "Power", values: ["1500 W", "1500 W", "1500 W"] },
          {
            label: "Drive",
            values: ["Servotronix or Googoltech", "Googoltech or HCFA", "Servotronix or Googoltech"],
          },
          {
            label: "Controller",
            values: ["Googoltech, Omron, or Panasonic", "Googoltech, Omron, or Mitsubishi", "Googoltech or Omron"],
          },
          {
            label: "Display",
            values: ["5 in, or a Samkoon touchscreen", "Samkoon touchscreen; display otherwise open", "22 in, or a Weinview touchscreen"],
          },
          { label: "I/O", values: [IO, IO, IO] },
        ],
      },
    ],
  },
};

export function specFor(code: string): ModelSpec | undefined {
  return MODEL_SPECS[code];
}
