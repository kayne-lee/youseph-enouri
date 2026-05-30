import {
  Activity,
  Blocks,
  BrainCircuit,
  BriefcaseBusiness,
  Cpu,
  Factory,
  Hammer,
  HeartPulse,
  LucideIcon,
  Mail,
  PenTool,
  Ruler,
  ShieldCheck,
  Sparkles,
  Waves
} from "lucide-react";

export type Asset = {
  src: string;
  alt: string;
  caption: string;
  kind?: "image" | "video";
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  type: string;
  logo?: string;
  summary: string;
  bullets: string[];
  tags: string[];
};

export type Project = {
  title: string;
  eyebrow: string;
  role: string;
  description: string;
  challenge: string;
  solution: string;
  outcome: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  assets: Asset[];
  icon: LucideIcon;
};

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  skills: string[];
};

export const contact = {
  email: "yenouri@uoguelph.ca",
  linkedin: "https://www.linkedin.com/in/youseph-enouri"
};

export const navItems = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#resume", label: "Resume" },
  { href: "#contact", label: "Contact" }
];

export const experiences: Experience[] = [
  {
    company: "RWDI Motioneering",
    role: "Mechanical Engineering Co-op",
    period: "2026 - Present",
    type: "Engineering Consulting",
    logo: "/assets/logos/motioneering.png",
    summary:
      "I support vibration mitigation systems for tall buildings, floors, and structures at the intersection of structural engineering, architecture, and manufacturing.",
    bullets: [
      "I create CAD models, assemblies, and manufacturing drawings using SolidWorks and CATIA.",
      "I contribute to tuned mass damper and tuned sloshing damper projects from concept through manufacturing support.",
      "I participate in site visits to evaluate installation conditions, project constraints, and structural performance requirements.",
      "I support client communication, design reviews, documentation, hardware selection, and production-ready design packages."
    ],
    tags: ["Vibration Control", "TMD/TSD", "SolidWorks", "CATIA", "Consulting"]
  },
  {
    company: "SpectraMed",
    role: "Co-Founder & Mechanical Lead",
    period: "2025 - Present",
    type: "Student Venture",
    summary:
      "I lead mechanical design and prototype integration for a non-invasive optical sensing concept for bedside patient monitoring.",
    bullets: [
      "I design enclosures, finger-clip mechanisms, sensor packaging, and prototype assemblies for healthcare use cases.",
      "I integrate electronics, sensors, fiber optics, LEDs, and PCB assemblies into functional prototypes.",
      "I support testing, soldering, technical presentations, and iterative product refinement.",
      "I frame the solution around reducing unnecessary blood collection waste while preserving clinician decision authority."
    ],
    tags: ["Medical Device", "Optical Sensing", "PCB Integration", "Prototyping"]
  },
  {
    company: "Tigercat Industries",
    role: "Manufacturing Engineering Co-op",
    period: "2025",
    type: "Heavy Equipment Manufacturing",
    summary:
      "I supported manufacturing improvement and shop-floor engineering in a large-scale forestry equipment environment.",
    bullets: [
      "I designed and manufactured production tooling, guarding, ramps, engine mounts, and assembly-support equipment.",
      "I produced 1:1 SolidWorks models, weldment drawings, fabrication documentation, and purchased-part lists.",
      "I collaborated with welders, brake press operators, painters, quality teams, and production staff.",
      "I worked through root-cause investigation, process improvement, tolerance decisions, and practical implementation."
    ],
    tags: ["DFM", "Weldments", "Tooling", "Fabrication", "Process Improvement"]
  },
  {
    company: "Skyjack",
    role: "Mechanical Engineering Co-op",
    period: "2024",
    type: "Aerial Work Platforms",
    summary:
      "I supported design, testing, documentation, and manufacturing work for mobile lifting equipment.",
    bullets: [
      "I assisted with CAD modeling, technical documentation, drawing updates, and product development activities.",
      "I contributed to engineering change processes, design validation, and production troubleshooting.",
      "I designed and machined tilt sensor brackets used for machine stability testing.",
      "I collaborated across design, manufacturing, quality, test, and validation teams."
    ],
    tags: ["Mobile Equipment", "Testing", "Design Validation", "Machining"]
  }
];

export const projects: Project[] = [
  {
    title: "SpectraMed VitalScan",
    eyebrow: "Biomedical Innovation",
    role: "Co-Founder & Mechanical Lead",
    icon: HeartPulse,
    description:
      "I am helping build a non-invasive optical sensing device concept designed to provide trend-based bedside indicators for hemoglobin, bilirubin, and glucose while reducing reliance on routine blood collection.",
    challenge:
      "Routine and repetitive inpatient blood testing can create unnecessary patient burden, cost, and material waste when testing is not driven by clinical need.",
    solution:
      "My student team combines optical sensing, a finger-clip interface, light-source channels, trend estimation, filtering, and a clinician-facing decision support concept.",
    outcome:
      "I helped advance the project through mechanical design, electronics integration, prototype construction, safety analysis, and a Design Day presentation as a high-potential student medical technology concept.",
    highlights: [
      "Mechanical enclosure and finger-clip development",
      "LED, laser diode, photodiode, and fiber optic integration",
      "PCB packaging, soldering, and prototype testing",
      "Trend-based monitoring for hemoglobin, bilirubin, and glucose",
      "Safety framing around leakage current, thermal exposure, and applied finger force"
    ],
    metrics: [
      { label: "Sampling target", value: "500 Hz" },
      { label: "Analytes studied", value: "Hb / bilirubin / glucose" },
      { label: "Force window", value: "2N to 5N" },
      { label: "Estimated use cost", value: "$0.15 / use" }
    ],
    assets: [
      {
        src: "/assets/spectramed/vitalscan-render.png",
        alt: "VitalScan enclosure render from SpectraMed presentation",
        caption: "Integrated device render"
      },
      {
        src: "/assets/spectramed/vitalscan-prototype.png",
        alt: "VitalScan prototype assembly with finger clip and electronics",
        caption: "Prototype and subsystem integration"
      },
      {
        src: "/assets/spectramed/vitalscan-clip-components.png",
        alt: "Exploded view of VitalScan finger clip components",
        caption: "Finger-clip mechanism and optical path"
      },
      {
        src: "/assets/spectramed/vitalscan-demo.mp4",
        alt: "SpectraMed VitalScan demo media",
        caption: "Prototype demo media",
        kind: "video"
      }
    ]
  },
  {
    title: "Vibration Mitigation Systems",
    eyebrow: "Consulting + Structural Dynamics",
    role: "Mechanical Engineering Co-op",
    icon: Waves,
    description:
      "I support design work for tuned mass damper and tuned sloshing damper systems that improve occupant comfort and structural performance in buildings and specialty structures.",
    challenge:
      "Vibration control projects require manufacturing-ready mechanical details while respecting site constraints, architectural requirements, and performance targets.",
    solution:
      "My work centers on CAD assemblies, hardware selection, manufacturing drawings, site-review context, and coordination between engineers, clients, and production partners.",
    outcome:
      "I am building a consulting foundation in structural dynamics, installation conditions, production documentation, and project delivery for real building systems.",
    highlights: [
      "Tuned mass damper and tuned sloshing damper project support",
      "SolidWorks and CATIA modeling",
      "Manufacturing drawings and hardware coordination",
      "Site visit context and installation constraint review",
      "Client-facing engineering deliverables"
    ],
    metrics: [
      { label: "System types", value: "TMD / TSD" },
      { label: "Tools", value: "SolidWorks + CATIA" },
      { label: "Focus", value: "Comfort + performance" },
      { label: "Context", value: "Consulting delivery" }
    ],
    assets: [
      {
        src: "/assets/logos/motioneering.png",
        alt: "Motioneering logo",
        caption: "Vibration mitigation consulting"
      }
    ]
  },
  {
    title: "Mechanical Design & Manufacturing Portfolio",
    eyebrow: "CAD To Shop Floor",
    role: "Manufacturing Engineering Co-op / Student Project Lead",
    icon: Factory,
    description:
      "My mechanical design work spans heavy equipment guarding, assembly tooling, ramps, mounts, brackets, CAD renderings, weldments, drawings, and build-ready documentation.",
    challenge:
      "Production equipment needs robust parts that can be fabricated, installed, serviced, and trusted in demanding manufacturing environments.",
    solution:
      "I developed projects through 1:1 CAD models, DWG packages, purchased-part planning, fabrication coordination, and direct feedback from the shop floor.",
    outcome:
      "I saw multiple designs fabricated and used in production contexts, building hands-on experience with tolerancing, machining, welding, brake press work, and DFM decisions.",
    highlights: [
      "6900 grinder belt guard with Lexan visibility panel",
      "Trailer loading ramps for large grinder transportation",
      "Engine mounts across multiple machine heights",
      "Kickstands and retractable saw horse assembly supports",
      "Turbo V6 CAD assembly and exploded mechanical model"
    ],
    metrics: [
      { label: "Scale", value: "1:1 CAD" },
      { label: "Output", value: "DWG + weldments" },
      { label: "Methods", value: "DFM + fabrication" },
      { label: "Tools", value: "SolidWorks" }
    ],
    assets: [
      {
        src: "/assets/projects/belt-guard-installed.jpeg",
        alt: "Red belt guard installed on yellow Tigercat grinder",
        caption: "6900 grinder belt guard"
      },
      {
        src: "/assets/projects/kickstand-installed.jpeg",
        alt: "Kickstand support installed on heavy equipment roof panel",
        caption: "Roof support kickstands"
      },
      {
        src: "/assets/projects/engine-on-cart.jpeg",
        alt: "Engine mounts supporting an engine assembly on a shop-floor cart",
        caption: "Engine mount implementation"
      },
      {
        src: "/assets/projects/turbo-v6-exploded.png",
        alt: "Exploded CAD view of a turbo V6 engine model",
        caption: "Exploded Turbo V6 CAD assembly"
      }
    ]
  },
  {
    title: "Electronics & Prototyping",
    eyebrow: "Sensors + Embedded Systems",
    role: "Student Project Lead",
    icon: Cpu,
    description:
      "I have built hands-on prototypes involving sensor packaging, Arduino workflows, soldering, PCB integration, tachometer enclosures, rotary encoder signal conditioning, and test hardware.",
    challenge:
      "Electromechanical prototypes need compact packaging, reliable wiring, usable interfaces, and enough mechanical robustness to survive real testing conditions.",
    solution:
      "I combine SolidWorks packaging, watertight enclosures, component remodeling, cable management, sensor brackets, 3D printing, soldering, and bench validation.",
    outcome:
      "I built practical experience turning electronics into usable mechanical assemblies with clean fit, serviceable access, and test-ready documentation.",
    highlights: [
      "Rotary encoder signal conditioner converting RPM inputs to CAN data",
      "Tachometer enclosure with sensor wiring and 3D printed housing",
      "Tilt sensor brackets for stability testing",
      "Arduino, LED, sensor, and PCB integration",
      "Bench testing and iterative packaging refinement"
    ],
    metrics: [
      { label: "Signal work", value: "RPM to CAN" },
      { label: "Build methods", value: "Solder + print" },
      { label: "Packaging", value: "Watertight enclosures" },
      { label: "Validation", value: "Bench testing" }
    ],
    assets: [
      {
        src: "/assets/portfolio/portfolio-board-1.png",
        alt: "Portfolio board showing rotary encoder signal conditioner and turbo V6 CAD project",
        caption: "Signal conditioning and CAD project board"
      },
      {
        src: "/assets/portfolio/portfolio-board-3.png",
        alt: "Portfolio board showing tachometer enclosure box and torque meter stand",
        caption: "Tachometer enclosure and test tooling"
      },
      {
        src: "/assets/portfolio/portfolio-board-2.png",
        alt: "Portfolio board showing tilt sensor brackets and hydraulic arm reverse engineering",
        caption: "Sensor brackets and reverse engineering"
      }
    ]
  }
];

export const skillGroups: SkillGroup[] = [
  {
    title: "CAD & Design",
    icon: Ruler,
    skills: ["SolidWorks", "CATIA", "Engineering Drawings", "GD&T", "Mechanical Design", "Design for Manufacturing"]
  },
  {
    title: "Engineering Analysis",
    icon: Activity,
    skills: ["Vibration Analysis", "Frequency Analysis", "Structural Dynamics", "Root Cause Investigation"]
  },
  {
    title: "Manufacturing",
    icon: Hammer,
    skills: ["Fabrication Processes", "Production Support", "Process Improvement", "Manufacturing Documentation", "Quality Engineering"]
  },
  {
    title: "Prototyping",
    icon: PenTool,
    skills: ["PCB Soldering", "Arduino", "Sensor Integration", "Product Testing", "Rapid Prototyping"]
  },
  {
    title: "Professional Skills",
    icon: BriefcaseBusiness,
    skills: ["Client Communication", "Technical Presentations", "Cross-Functional Collaboration", "Engineering Consulting", "Project Coordination"]
  }
];

export const proofPoints = [
  { icon: ShieldCheck, label: "Student-safe positioning", value: "I present my work as co-op, founder, and project lead experience only" },
  { icon: Blocks, label: "Built across domains", value: "I have worked across consulting, manufacturing, product development, and biomedical innovation" },
  { icon: BrainCircuit, label: "Engineering workflow", value: "I move through concept, CAD, prototype, fabrication, testing, and documentation" },
  { icon: Sparkles, label: "Recruiter narrative", value: "I bring real-world execution before graduation" },
  { icon: Mail, label: "Direct contact", value: contact.email }
];
