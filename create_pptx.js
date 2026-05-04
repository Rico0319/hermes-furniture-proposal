const PptxGenJS = require("pptxgenjs");

// ============================================================
// COLOR PALETTE: Standard Blue Academic
// ============================================================
const C = {
  primary: "1E3A5F",      // Deep navy blue
  secondary: "4A90A4",    // Medium blue
  accent: "87CEEB",       // Light sky blue
  light: "E8F4F8",        // Very light blue
  white: "FFFFFF",
  dark: "1A1A2E",         // Near-black for text
  gray: "64748B",         // Slate gray for secondary text
  green: "2D6A4F",        // Forest green for positive
  red: "9B2335",          // Cherry red for alerts
  tableHeader: "1E3A5F",
  tableAlt: "F0F7FA",
};

// ============================================================
// CREATE PRESENTATION
// ============================================================
const pres = new PptxGenJS();
pres.layout = "LAYOUT_16x9";
pres.author = "Summer Intern";
pres.title = "Bringing AI to [Company Name]";
pres.subject = "Hermes AI Agent Proposal";

// ============================================================
// HELPER FUNCTIONS
// ============================================================
function addTitleSlide(title, subtitle, extra = "") {
  const slide = pres.addSlide();
  slide.background = { color: C.primary };
  slide.addText(title, {
    x: 0.5, y: 1.8, w: 9, h: 1.5,
    fontSize: 40, fontFace: "Calibri", bold: true,
    color: C.white, align: "center"
  });
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.5, y: 3.3, w: 9, h: 0.8,
      fontSize: 22, fontFace: "Calibri",
      color: C.accent, align: "center"
    });
  }
  if (extra) {
    slide.addText(extra, {
      x: 0.5, y: 4.5, w: 9, h: 0.5,
      fontSize: 14, fontFace: "Calibri",
      color: C.light, align: "center"
    });
  }
  return slide;
}

function addSectionSlide(title) {
  const slide = pres.addSlide();
  slide.background = { color: C.primary };
  slide.addText(title, {
    x: 0.5, y: 2.2, w: 9, h: 1.2,
    fontSize: 36, fontFace: "Calibri", bold: true,
    color: C.white, align: "center"
  });
  return slide;
}

function addContentSlide(title, contentFn) {
  const slide = pres.addSlide();
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: "100%", h: 0.9,
    fill: { color: C.primary }
  });
  slide.addText(title, {
    x: 0.5, y: 0.15, w: 9, h: 0.6,
    fontSize: 28, fontFace: "Calibri", bold: true,
    color: C.white, align: "left", valign: "middle"
  });
  contentFn(slide);
  return slide;
}

function bullets(slide, x, y, w, h, items, opts = {}) {
  const arr = items.map((item, i) => ({
    text: item,
    options: { bullet: true, breakLine: i < items.length - 1 }
  }));
  slide.addText(arr, {
    x, y, w, h,
    fontSize: opts.fontSize || 16,
    fontFace: "Calibri",
    color: opts.color || C.dark,
    paraSpaceAfter: 8
  });
}

// ============================================================
// SLIDE 1: TITLE
// ============================================================
addTitleSlide(
  "Bringing AI to [Company Name]",
  "A Phased Plan for Smarter, Faster Team Productivity",
  "Summer Intern | Furniture Company — Operations Team"
);

// ============================================================
// SLIDE 2: AGENDA
// ============================================================
addContentSlide("What We'll Cover Today", (slide) => {
  bullets(slide, 0.5, 1.2, 9, 4, [
    "The Problem — Why presentations drain us",
    "The Solution — Meet Hermes, your AI assistant",
    "What It Can Do — Envisioned capabilities",
    "How It Works — Simple, visual explanation",
    "Safety First — Privacy, security, and legal",
    "The Roadmap — Phased rollout plan",
    "Next Steps — What we need from you"
  ]);
});

// ============================================================
// SLIDE 3: SECTION — THE PROBLEM
// ============================================================
addSectionSlide("The Problem");

// ============================================================
// SLIDE 4: HIDDEN COST
// ============================================================
addContentSlide("The Hidden Cost of Presentations", (slide) => {
  bullets(slide, 0.5, 1.1, 5, 2.2, [
    "Marketing spends hours formatting pitch decks",
    "Finance rebuilds the same charts every quarter",
    "Operations copy-pastes data into slides manually",
    "Design gets pulled into 'make it pretty' tasks"
  ]);
  slide.addText("The result?", {
    x: 0.5, y: 3.4, w: 5, h: 0.4,
    fontSize: 18, bold: true, color: C.primary
  });
  bullets(slide, 0.5, 3.8, 5, 1.5, [
    "5–10 hours per presentation",
    "Inconsistent branding across teams",
    "Key people stuck doing admin instead of strategy"
  ]);
  // Right visual
  slide.addShape(pres.shapes.OVAL, {
    x: 6.5, y: 1.5, w: 2.5, h: 2.5,
    fill: { color: C.light },
    line: { color: C.primary, width: 3 }
  });
  slide.addText("5h+", {
    x: 6.5, y: 2.2, w: 2.5, h: 0.8,
    fontSize: 36, bold: true, color: C.primary, align: "center"
  });
  slide.addText("Hours lost per deck", {
    x: 6.5, y: 3.1, w: 2.5, h: 0.4,
    fontSize: 12, color: C.gray, align: "center"
  });
  const teams = [
    { x: 6.2, y: 4, label: "M" },
    { x: 7.25, y: 4, label: "F" },
    { x: 8.3, y: 4, label: "D" }
  ];
  teams.forEach(t => {
    slide.addShape(pres.shapes.OVAL, {
      x: t.x, y: t.y, w: 0.6, h: 0.6,
      fill: { color: C.white },
      line: { color: C.green, width: 2 }
    });
    slide.addText(t.label, {
      x: t.x, y: t.y + 0.1, w: 0.6, h: 0.4,
      fontSize: 14, bold: true, color: C.green, align: "center"
    });
  });
  slide.addText("Teams drained", {
    x: 6.5, y: 4.7, w: 2.5, h: 0.3,
    fontSize: 11, color: C.gray, align: "center"
  });
});

// ============================================================
// SLIDE 5: TODAY VS WITH HERMES
// ============================================================
addContentSlide("What If We Could Change That?", (slide) => {
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.1, w: 4.3, h: 2.8,
    fill: { color: C.light },
    line: { color: C.gray, width: 1 }
  });
  slide.addText("Today", {
    x: 0.5, y: 1.2, w: 4.3, h: 0.5,
    fontSize: 20, bold: true, color: C.dark, align: "center"
  });
  bullets(slide, 0.7, 1.7, 3.9, 2, [
    "Manual formatting",
    "Copy-paste data",
    "Inconsistent slides",
    "Hours lost"
  ]);
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 5.2, y: 1.1, w: 4.3, h: 2.8,
    fill: { color: "E8F5E9" },
    line: { color: C.green, width: 2 }
  });
  slide.addText("With Hermes", {
    x: 5.2, y: 1.2, w: 4.3, h: 0.5,
    fontSize: 20, bold: true, color: C.green, align: "center"
  });
  bullets(slide, 5.4, 1.7, 3.9, 2, [
    "Draft in minutes",
    "Data auto-formatted",
    "Brand-consistent",
    "Time for strategy"
  ]);
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 4.2, w: 9, h: 1.0,
    fill: { color: C.accent }
  });
  slide.addText("The Goal", {
    x: 0.5, y: 4.25, w: 9, h: 0.4,
    fontSize: 16, bold: true, color: C.primary, align: "center"
  });
  slide.addText("Turn presentation-building from a time sink into a 10-minute conversation with an AI assistant.", {
    x: 0.5, y: 4.6, w: 9, h: 0.5,
    fontSize: 14, color: C.dark, align: "center"
  });
});

// ============================================================
// SLIDE 6: SECTION — THE SOLUTION
// ============================================================
addSectionSlide("The Solution");

// ============================================================
// SLIDE 7: MEET HERMES
// ============================================================
addContentSlide("Meet Hermes — Your AI Assistant", (slide) => {
  bullets(slide, 0.5, 1.1, 5, 2.5, [
    "An AI agent that lives on your computer",
    "You talk to it in plain English (or Chinese)",
    "It helps with presentations, data, research, and more",
    "It learns your preferences over time"
  ]);
  slide.addText("Think of it like:", {
    x: 0.5, y: 3.7, w: 5, h: 0.4,
    fontSize: 18, bold: true, color: C.primary
  });
  bullets(slide, 0.5, 4.1, 5, 1.2, [
    "A smart intern who never sleeps",
    "A presentation designer who knows your brand",
    "A data analyst who formats charts instantly"
  ]);
  slide.addShape(pres.shapes.OVAL, {
    x: 7, y: 1.8, w: 2, h: 2,
    fill: { color: C.light },
    line: { color: C.primary, width: 3 }
  });
  slide.addText("AI", {
    x: 7, y: 2.4, w: 2, h: 0.6,
    fontSize: 24, bold: true, color: C.primary, align: "center"
  });
  slide.addText("Hermes", {
    x: 7, y: 3.2, w: 2, h: 0.3,
    fontSize: 12, color: C.gray, align: "center"
  });
  const depts = [
    { x: 5.8, y: 1.2, label: "Mkt" },
    { x: 9.2, y: 1.2, label: "Fin" },
    { x: 5.8, y: 3.8, label: "Ops" },
    { x: 9.2, y: 3.8, label: "Des" }
  ];
  depts.forEach(d => {
    slide.addShape(pres.shapes.RECTANGLE, {
      x: d.x, y: d.y, w: 1, h: 0.5,
      fill: { color: C.light },
      line: { color: C.secondary, width: 1 }
    });
    slide.addText(d.label, {
      x: d.x, y: d.y + 0.05, w: 1, h: 0.4,
      fontSize: 12, bold: true, color: C.secondary, align: "center"
    });
  });
});

// ============================================================
// SLIDE 8: HOW YOU INTERACT
// ============================================================
addContentSlide("How You Interact With Hermes", (slide) => {
  slide.addShape(pres.shapes.OVAL, {
    x: 0.8, y: 2, w: 1.2, h: 1.2,
    fill: { color: C.light },
    line: { color: C.primary, width: 2 }
  });
  slide.addText("You", {
    x: 0.8, y: 2.4, w: 1.2, h: 0.5,
    fontSize: 16, bold: true, color: C.primary, align: "center"
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 2.5, y: 1.8, w: 4.5, h: 1.6,
    fill: { color: C.light },
    line: { color: C.secondary, width: 1 }
  });
  slide.addText('"Build a Q3 sales deck from the spreadsheet I shared. Use our brand colors."', {
    x: 2.7, y: 2.0, w: 4.1, h: 1.2,
    fontSize: 14, color: C.dark, align: "left", valign: "middle"
  });
  slide.addShape(pres.shapes.OVAL, {
    x: 7.8, y: 2, w: 1.2, h: 1.2,
    fill: { color: C.light },
    line: { color: C.green, width: 2 }
  });
  slide.addText("AI", {
    x: 7.8, y: 2.4, w: 1.2, h: 0.5,
    fontSize: 16, bold: true, color: C.green, align: "center"
  });
  slide.addText("Hermes", {
    x: 7.8, y: 3.0, w: 1.2, h: 0.3,
    fontSize: 11, color: C.gray, align: "center"
  });
  slide.addShape(pres.shapes.LINE, {
    x: 2.0, y: 2.6, w: 0.5, h: 0,
    line: { color: C.gray, width: 2 }
  });
  slide.addShape(pres.shapes.LINE, {
    x: 7.0, y: 2.6, w: 0.8, h: 0,
    line: { color: C.gray, width: 2 }
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 7.5, y: 4, w: 1.8, h: 0.6,
    fill: { color: C.primary }
  });
  slide.addText("PPT Ready", {
    x: 7.5, y: 4.05, w: 1.8, h: 0.5,
    fontSize: 14, bold: true, color: C.white, align: "center"
  });
  slide.addShape(pres.shapes.LINE, {
    x: 8.4, y: 3.2, w: 0, h: 0.8,
    line: { color: C.gray, width: 2 }
  });
  slide.addText("No coding. No complex software. Just conversation.", {
    x: 0.5, y: 4.8, w: 9, h: 0.4,
    fontSize: 14, italic: true, color: C.gray, align: "center"
  });
});

// ============================================================
// SLIDE 9: SECTION — ENVISIONED CAPABILITIES
// ============================================================
addSectionSlide("Envisioned Capabilities");

// ============================================================
// SLIDE 10: TEAM CAPABILITIES
// ============================================================
addContentSlide("What Hermes Can Do for Each Team", (slide) => {
  const teams = [
    { x: 0.3, y: 1.1, title: "Marketing", items: [
      "Draft campaign presentations",
      "Generate competitor summaries",
      "Create social media content calendars"
    ]},
    { x: 5.2, y: 1.1, title: "Finance", items: [
      "Auto-format quarterly reports",
      "Build forecast visualizations",
      "Summarize budget variance"
    ]},
    { x: 0.3, y: 3.5, title: "Operations", items: [
      "Supply chain status dashboards",
      "Inventory trend presentations",
      "Vendor comparison slides"
    ]},
    { x: 5.2, y: 3.5, title: "Design", items: [
      "Brand-compliant template creation",
      "Color palette extraction",
      "Image sourcing and placement"
    ]}
  ];
  teams.forEach(t => {
    slide.addShape(pres.shapes.RECTANGLE, {
      x: t.x, y: t.y, w: 4.5, h: 2.2,
      fill: { color: C.light },
      line: { color: C.secondary, width: 1 }
    });
    slide.addText(t.title, {
      x: t.x, y: t.y + 0.05, w: 4.5, h: 0.4,
      fontSize: 18, bold: true, color: C.primary, align: "center"
    });
    bullets(slide, t.x + 0.2, t.y + 0.5, 4.1, 1.5, t.items);
  });
});

// ============================================================
// SLIDE 11: WORKFLOW
// ============================================================
addContentSlide("The Presentation Workflow", (slide) => {
  const steps = [
    { x: 0.5, label: "You Ask", color: C.primary },
    { x: 2.8, label: "Hermes Plans", color: C.green },
    { x: 5.1, label: "Hermes Builds", color: "1A5276" },
    { x: 7.4, label: "You Review", color: "2D6A4F" }
  ];
  steps.forEach((step, i) => {
    slide.addShape(pres.shapes.RECTANGLE, {
      x: step.x, y: 1.5, w: 2, h: 0.8,
      fill: { color: step.color }
    });
    slide.addText(step.label, {
      x: step.x, y: 1.6, w: 2, h: 0.6,
      fontSize: 14, bold: true, color: C.white, align: "center"
    });
    if (i < steps.length - 1) {
      slide.addShape(pres.shapes.LINE, {
        x: step.x + 2, y: 1.9, w: 0.8, h: 0,
        line: { color: C.gray, width: 2 }
      });
    }
  });
  const notes = [
    { x: 0.5, text: "Type request" },
    { x: 2.8, text: "Selects template" },
    { x: 5.1, text: "Fills data" },
    { x: 7.4, text: "You approve" }
  ];
  notes.forEach(n => {
    slide.addText(n.text, {
      x: n.x, y: 2.5, w: 2, h: 0.3,
      fontSize: 11, color: C.gray, align: "center"
    });
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 3.5, w: 9, h: 1.0,
    fill: { color: C.accent }
  });
  slide.addText("Key Principle", {
    x: 0.5, y: 3.55, w: 9, h: 0.4,
    fontSize: 16, bold: true, color: C.primary, align: "center"
  });
  slide.addText("You are always in control. Hermes drafts; you decide what ships.", {
    x: 0.5, y: 3.9, w: 9, h: 0.5,
    fontSize: 14, color: C.dark, align: "center"
  });
});

// ============================================================
// SLIDE 12: EXAMPLE TIMING
// ============================================================
addContentSlide("Example: Spreadsheet to Deck in 10 Minutes", (slide) => {
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.3, y: 1.1, w: 4.5, h: 3.8,
    fill: { color: "FFEBEE" },
    line: { color: C.red, width: 1 }
  });
  slide.addText("The Old Way", {
    x: 0.3, y: 1.15, w: 4.5, h: 0.4,
    fontSize: 18, bold: true, color: C.red, align: "center"
  });
  bullets(slide, 0.5, 1.6, 4.1, 3, [
    "Open Excel — 2 min",
    "Copy data — 5 min",
    "Paste into PowerPoint — 3 min",
    "Format charts — 15 min",
    "Adjust colors/fonts — 10 min",
    "Add titles and notes — 10 min",
    "Total: 45–60 minutes"
  ]);
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 5.2, y: 1.1, w: 4.5, h: 3.8,
    fill: { color: "E8F5E9" },
    line: { color: C.green, width: 2 }
  });
  slide.addText("The Hermes Way", {
    x: 5.2, y: 1.15, w: 4.5, h: 0.4,
    fontSize: 18, bold: true, color: C.green, align: "center"
  });
  bullets(slide, 5.4, 1.6, 4.1, 2.5, [
    "Paste spreadsheet into chat — 1 min",
    "Type: 'Make a Q3 summary deck' — 30 sec",
    "Hermes drafts the deck — 5 min",
    "You review and tweak — 5 min",
    "Total: 10–12 minutes"
  ]);
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 5.8, y: 4.2, w: 3.3, h: 0.6,
    fill: { color: C.primary }
  });
  slide.addText("Save 80% Time", {
    x: 5.8, y: 4.25, w: 3.3, h: 0.5,
    fontSize: 16, bold: true, color: C.white, align: "center"
  });
});

// ============================================================
// SLIDE 13: SECTION — HOW IT WORKS
// ============================================================
addSectionSlide("How It Works");

// ============================================================
// SLIDE 14: SIMPLE VERSION
// ============================================================
addContentSlide("The Simple Version", (slide) => {
  const layers = [
    { y: 1.2, label: "You", desc: "Type requests, review output, give feedback", color: C.primary },
    { y: 2.4, label: "Hermes", desc: "Understands, plans, and builds presentations", color: C.green },
    { y: 3.6, label: "AI Brain (Cloud)", desc: "Handles the heavy thinking (under company contract)", color: "1A5276" }
  ];
  layers.forEach(layer => {
    slide.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y: layer.y, w: 9, h: 0.9,
      fill: { color: layer.color }
    });
    slide.addText(layer.label, {
      x: 0.5, y: layer.y + 0.1, w: 2, h: 0.7,
      fontSize: 18, bold: true, color: C.white, align: "center", valign: "middle"
    });
    slide.addText(layer.desc, {
      x: 2.5, y: layer.y + 0.1, w: 7, h: 0.7,
      fontSize: 14, color: C.white, align: "left", valign: "middle"
    });
  });
  slide.addText("Hermes lives on your laptop. The 'brain' lives in the cloud under our company's contract.", {
    x: 0.5, y: 4.8, w: 9, h: 0.4,
    fontSize: 13, italic: true, color: C.gray, align: "center"
  });
});

// ============================================================
// SLIDE 15: WHERE THINKING HAPPENS
// ============================================================
addContentSlide("Where Does the 'Thinking' Happen?", (slide) => {
  slide.addText("On Your Laptop (Local):", {
    x: 0.5, y: 1.1, w: 4.5, h: 0.4,
    fontSize: 18, bold: true, color: C.primary
  });
  bullets(slide, 0.5, 1.5, 4.5, 2, [
    "Hermes listens to your requests",
    "Manages files and memory",
    "Runs the presentation builder",
    "Nothing leaves without your say"
  ]);
  slide.addText("In the Cloud (Company-Approved):", {
    x: 0.5, y: 3.7, w: 4.5, h: 0.4,
    fontSize: 18, bold: true, color: C.green
  });
  bullets(slide, 0.5, 4.1, 4.5, 1.5, [
    "The AI 'brain' processes your text",
    "Generates draft content and plans",
    "Under our existing cloud provider contract",
    "Data is not used to train AI"
  ]);
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 6, y: 1.5, w: 3, h: 1.8,
    fill: { color: C.light },
    line: { color: C.primary, width: 2 }
  });
  slide.addText("Mac", {
    x: 6, y: 2.0, w: 3, h: 0.5,
    fontSize: 20, bold: true, color: C.primary, align: "center"
  });
  slide.addText("Your Laptop", {
    x: 6, y: 2.6, w: 3, h: 0.3,
    fontSize: 12, color: C.gray, align: "center"
  });
  slide.addText("Hermes + Files", {
    x: 6, y: 2.9, w: 3, h: 0.3,
    fontSize: 11, color: C.gray, align: "center"
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 6, y: 3.8, w: 3, h: 1.8,
    fill: { color: C.white },
    line: { color: C.green, width: 2 }
  });
  slide.addText("Cloud", {
    x: 6, y: 4.3, w: 3, h: 0.5,
    fontSize: 20, bold: true, color: C.green, align: "center"
  });
  slide.addText("Provider", {
    x: 6, y: 4.9, w: 3, h: 0.3,
    fontSize: 12, color: C.gray, align: "center"
  });
  slide.addText("AI Brain Only", {
    x: 6, y: 5.2, w: 3, h: 0.3,
    fontSize: 11, color: C.gray, align: "center"
  });
  slide.addShape(pres.shapes.LINE, {
    x: 7.5, y: 3.3, w: 0, h: 0.5,
    line: { color: C.gray, width: 2 }
  });
  slide.addText("Text only, Encrypted", {
    x: 6.5, y: 3.4, w: 2, h: 0.3,
    fontSize: 10, color: C.gray, align: "center"
  });
});

// ============================================================
// SLIDE 16: TECHNICAL ARCHITECTURE
// ============================================================
addContentSlide("Technical Architecture (For IT Review)", (slide) => {
  slide.addShape(pres.shapes.OVAL, {
    x: 0.5, y: 2, w: 1, h: 1,
    fill: { color: C.light },
    line: { color: C.primary, width: 2 }
  });
  slide.addText("U", {
    x: 0.5, y: 2.3, w: 1, h: 0.5,
    fontSize: 18, bold: true, color: C.primary, align: "center"
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 2, y: 1.5, w: 3, h: 2,
    fill: { color: C.light },
    line: { color: C.primary, width: 2 }
  });
  slide.addText("Hermes (Local)", {
    x: 2, y: 1.6, w: 3, h: 0.4,
    fontSize: 16, bold: true, color: C.primary, align: "center"
  });
  slide.addText("Chat, File Manager, Memory", {
    x: 2, y: 2.2, w: 3, h: 0.8,
    fontSize: 12, color: C.gray, align: "center"
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 5.5, y: 1.5, w: 3, h: 2,
    fill: { color: C.white },
    line: { color: C.green, width: 2 }
  });
  slide.addText("Cloud AI API", {
    x: 5.5, y: 1.6, w: 3, h: 0.4,
    fontSize: 16, bold: true, color: C.green, align: "center"
  });
  slide.addText("LLM Provider, Zero Retention", {
    x: 5.5, y: 2.2, w: 3, h: 0.8,
    fontSize: 12, color: C.gray, align: "center"
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 5.5, y: 4, w: 2, h: 1,
    fill: { color: C.light },
    line: { color: C.primary, width: 2 }
  });
  slide.addText("PPT", {
    x: 5.5, y: 4.2, w: 2, h: 0.6,
    fontSize: 18, bold: true, color: C.primary, align: "center"
  });
  slide.addShape(pres.shapes.LINE, {
    x: 1.5, y: 2.5, w: 0.5, h: 0,
    line: { color: C.gray, width: 2 }
  });
  slide.addShape(pres.shapes.LINE, {
    x: 5, y: 2.5, w: 0.5, h: 0,
    line: { color: C.gray, width: 2 }
  });
  slide.addText("HTTPS/SSL", {
    x: 4.8, y: 2.6, w: 1.5, h: 0.3,
    fontSize: 10, color: C.gray, align: "center"
  });
  slide.addShape(pres.shapes.LINE, {
    x: 6.5, y: 3.5, w: 0, h: 0.5,
    line: { color: C.gray, width: 2 }
  });
});

// ============================================================
// SLIDE 17: SECTION — SAFETY
// ============================================================
addSectionSlide("Safety, Privacy & Legal");

// ============================================================
// SLIDE 18: SAFETY-FIRST DESIGN
// ============================================================
addContentSlide("Our Safety-First Design", (slide) => {
  const pillars = [
    { x: 0.5, y: 1.2, label: "Explicit Consent", color: C.primary },
    { x: 5.5, y: 1.2, label: "Full Visibility", color: C.green },
    { x: 0.5, y: 3.2, label: "Human-in-the-Loop", color: "1A5276" },
    { x: 5.5, y: 3.2, label: "Easy Deletion", color: "2D6A4F" }
  ];
  pillars.forEach(p => {
    slide.addShape(pres.shapes.RECTANGLE, {
      x: p.x, y: p.y, w: 4, h: 1.2,
      fill: { color: p.color }
    });
    slide.addText(p.label, {
      x: p.x, y: p.y + 0.3, w: 4, h: 0.6,
      fontSize: 16, bold: true, color: C.white, align: "center"
    });
  });
  slide.addShape(pres.shapes.OVAL, {
    x: 4.25, y: 2.2, w: 1.5, h: 1.5,
    fill: { color: C.light },
    line: { color: C.gray, width: 3 }
  });
  slide.addText("Trust", {
    x: 4.25, y: 2.6, w: 1.5, h: 0.6,
    fontSize: 20, bold: true, color: C.primary, align: "center"
  });
  slide.addShape(pres.shapes.LINE, {
    x: 2.5, y: 1.8, w: 1.75, h: 0.7,
    line: { color: C.gray, width: 1 }
  });
  slide.addShape(pres.shapes.LINE, {
    x: 5.5, y: 1.8, w: -1.75, h: 0.7,
    line: { color: C.gray, width: 1 }
  });
  slide.addShape(pres.shapes.LINE, {
    x: 2.5, y: 3.8, w: 1.75, h: -0.7,
    line: { color: C.gray, width: 1 }
  });
  slide.addShape(pres.shapes.LINE, {
    x: 5.5, y: 3.8, w: -1.75, h: -0.7,
    line: { color: C.gray, width: 1 }
  });
});

// ============================================================
// SLIDE 19: FOUR SAFETY RULES
// ============================================================
addContentSlide("The Four Safety Rules", (slide) => {
  const rules = [
    {
      title: "Explicit Consent Only",
      items: [
        "Hermes cannot see any file unless you copy-paste it into the chat",
        "No background scanning, no indexing, no 'auto-discovery'"
      ]
    },
    {
      title: "Full Visibility",
      items: [
        "Every action is logged locally",
        "You see exactly what data is sent to the cloud",
        "Nothing hidden, nothing automatic"
      ]
    },
    {
      title: "Human-in-the-Loop",
      items: [
        "Hermes drafts; you approve",
        "No emails sent, no files shared, no commands run without your click"
      ]
    },
    {
      title: "Easy Deletion",
      items: [
        "All memory stays on your Mac",
        "Delete the profile = erase all history",
        "No persistent cloud storage of your conversations"
      ]
    }
  ];
  let yPos = 1.1;
  rules.forEach((rule, i) => {
    slide.addText(`${i + 1}. ${rule.title}`, {
      x: 0.5, y: yPos, w: 9, h: 0.35,
      fontSize: 16, bold: true, color: C.primary
    });
    yPos += 0.4;
    rule.items.forEach(item => {
      slide.addText(item, {
        x: 0.8, y: yPos, w: 8.5, h: 0.3,
        fontSize: 13, color: C.dark, bullet: true
      });
      yPos += 0.35;
    });
    yPos += 0.15;
  });
});

// ============================================================
// SLIDE 20: LEGAL CHECKLIST
// ============================================================
addContentSlide("Legal & Compliance Checklist", (slide) => {
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.3, y: 1.1, w: 4.5, h: 2.5,
    fill: { color: "E8F5E9" },
    line: { color: C.green, width: 2 }
  });
  slide.addText("Already Addressed", {
    x: 0.3, y: 1.15, w: 4.5, h: 0.4,
    fontSize: 18, bold: true, color: C.green, align: "center"
  });
  bullets(slide, 0.5, 1.6, 4.1, 1.8, [
    "Boss confirmed emails are non-sensitive",
    "Existing cloud provider relationship",
    "No proprietary IP in training data (DPA required)",
    "Open-source license audit (MIT — permissive)"
  ]);
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 5.2, y: 1.1, w: 4.5, h: 2.5,
    fill: { color: "FFF3E0" },
    line: { color: "F57C00", width: 2 }
  });
  slide.addText("Pending Legal Review", {
    x: 5.2, y: 1.15, w: 4.5, h: 0.4,
    fontSize: 18, bold: true, color: "F57C00", align: "center"
  });
  bullets(slide, 5.4, 1.6, 4.1, 1.8, [
    "Data Processing Agreement (DPA) verification",
    "Zero-data-retention clause confirmation",
    "Corporate software installation policy",
    "Cross-departmental data access policy (for Phase 2)"
  ]);
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.3, y: 4, w: 9.4, h: 1.0,
    fill: { color: C.accent }
  });
  slide.addText("Our Commitment", {
    x: 0.3, y: 4.05, w: 9.4, h: 0.35,
    fontSize: 16, bold: true, color: C.primary, align: "center"
  });
  slide.addText("We will not proceed past Phase 1 without written confirmation from Legal that our cloud provider's DPA covers AI API usage.", {
    x: 0.3, y: 4.4, w: 9.4, h: 0.5,
    fontSize: 13, color: C.dark, align: "center"
  });
});

// ============================================================
// SLIDE 21: WHAT LEGAL WILL WANT
// ============================================================
addContentSlide("What Legal Will Want to Know", (slide) => {
  const qa = [
    { q: "Where does our data go?", a: "Company cloud only", x: 0.5, y: 1.2 },
    { q: "Can it leak to competitors?", a: "No — DPA prevents it", x: 5.5, y: 1.2 },
    { q: "Who controls access?", a: "You do, always", x: 0.5, y: 3.2 },
    { q: "Can we audit what it did?", a: "Yes — full logs", x: 5.5, y: 3.2 }
  ];
  qa.forEach(item => {
    slide.addShape(pres.shapes.RECTANGLE, {
      x: item.x, y: item.y, w: 4, h: 0.7,
      fill: { color: C.light },
      line: { color: C.secondary, width: 1 }
    });
    slide.addText(item.q, {
      x: item.x, y: item.y + 0.1, w: 4, h: 0.5,
      fontSize: 13, color: C.dark, align: "center", valign: "middle"
    });
    slide.addShape(pres.shapes.LINE, {
      x: item.x + 1.5, y: item.y + 0.7, w: 1, h: 0.5,
      line: { color: C.gray, width: 1 }
    });
    slide.addShape(pres.shapes.RECTANGLE, {
      x: item.x, y: item.y + 1.3, w: 4, h: 0.6,
      fill: { color: C.primary }
    });
    slide.addText(item.a, {
      x: item.x, y: item.y + 1.35, w: 4, h: 0.5,
      fontSize: 13, bold: true, color: C.white, align: "center"
    });
  });
});

// ============================================================
// SLIDE 22: SECTION — PHASED ROADMAP
// ============================================================
addSectionSlide("Phased Roadmap");

// ============================================================
// SLIDE 23: PHASE 1
// ============================================================
addContentSlide("Phase 1: Boss's Laptop (Weeks 1–2)", (slide) => {
  slide.addText("Goal: Prove value with zero risk", {
    x: 0.5, y: 1.0, w: 9, h: 0.4,
    fontSize: 16, bold: true, color: C.primary
  });
  bullets(slide, 0.5, 1.4, 5, 2.5, [
    "Install Hermes in sandbox mode",
    "Disable all file access and command execution",
    "Enable only: chat, presentation skill, todo list",
    "Boss copies files manually; Hermes generates drafts",
    "Daily check-ins to refine and learn preferences"
  ]);
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 6, y: 1.4, w: 3, h: 0.7,
    fill: { color: C.primary }
  });
  slide.addText("Prove Value", {
    x: 6, y: 1.45, w: 3, h: 0.6,
    fontSize: 14, bold: true, color: C.white, align: "center"
  });
  slide.addShape(pres.shapes.LINE, {
    x: 7.5, y: 2.1, w: 0, h: 0.4,
    line: { color: C.gray, width: 2 }
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 6, y: 2.5, w: 3, h: 0.7,
    fill: { color: C.light },
    line: { color: C.secondary, width: 1 }
  });
  slide.addText("Zero Risk", {
    x: 6, y: 2.55, w: 3, h: 0.6,
    fontSize: 14, bold: true, color: C.secondary, align: "center"
  });
  slide.addShape(pres.shapes.LINE, {
    x: 7.5, y: 3.2, w: 0, h: 0.4,
    line: { color: C.gray, width: 2 }
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 6, y: 3.6, w: 3, h: 0.7,
    fill: { color: C.light },
    line: { color: C.secondary, width: 1 }
  });
  slide.addText("2 Weeks", {
    x: 6, y: 3.65, w: 3, h: 0.6,
    fontSize: 14, bold: true, color: C.secondary, align: "center"
  });
  slide.addText("Success Criteria:", {
    x: 0.5, y: 4.2, w: 9, h: 0.35,
    fontSize: 16, bold: true, color: C.primary
  });
  bullets(slide, 0.5, 4.5, 9, 1, [
    "Boss creates 3+ presentations with Hermes",
    "Feedback: 'This saved me time'",
    "No security incidents or concerns"
  ]);
});

// ============================================================
// SLIDE 24: PHASE 2
// ============================================================
addContentSlide("Phase 2: Small Team Pilot (Weeks 3–6)", (slide) => {
  slide.addText("Goal: Expand to 3–5 early adopters", {
    x: 0.5, y: 1.0, w: 9, h: 0.4,
    fontSize: 16, bold: true, color: C.primary
  });
  bullets(slide, 0.5, 1.4, 5, 2.5, [
    "Containerized deployment (Docker/OrbStack)",
    "Same sandbox rules: isolated, consent-based",
    "Each user has separate memory — no sharing yet",
    "Collect feedback: what works, what doesn't",
    "Refine presentation templates and brand rules"
  ]);
  slide.addShape(pres.shapes.OVAL, {
    x: 7, y: 1.5, w: 0.8, h: 0.8,
    fill: { color: C.light },
    line: { color: C.primary, width: 2 }
  });
  slide.addText("B", {
    x: 7, y: 1.65, w: 0.8, h: 0.5,
    fontSize: 14, bold: true, color: C.primary, align: "center"
  });
  const users = [
    { x: 6.2, y: 2.8 },
    { x: 7.3, y: 3.1 },
    { x: 8.4, y: 2.8 }
  ];
  users.forEach((u, i) => {
    slide.addShape(pres.shapes.OVAL, {
      x: u.x, y: u.y, w: 0.6, h: 0.6,
      fill: { color: C.white },
      line: { color: C.green, width: 1.5 }
    });
    slide.addText(`${i + 1}`, {
      x: u.x, y: u.y + 0.1, w: 0.6, h: 0.4,
      fontSize: 12, color: C.green, align: "center"
    });
  });
  slide.addText("3–5 Users, Isolated", {
    x: 6.5, y: 3.8, w: 2.5, h: 0.3,
    fontSize: 11, color: C.gray, align: "center"
  });
  slide.addText("Teams to include: Marketing (high volume), Design (brand guardians), one Finance analyst", {
    x: 0.5, y: 4.5, w: 9, h: 0.4,
    fontSize: 12, color: C.gray
  });
});

// ============================================================
// SLIDE 25: PHASE 3
// ============================================================
addContentSlide("Phase 3: Hub-and-Spoke Architecture", (slide) => {
  slide.addText("Goal: One shared brain, secure boundaries", {
    x: 0.5, y: 1.0, w: 9, h: 0.4,
    fontSize: 16, bold: true, color: C.primary
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 3.5, y: 1.8, w: 3, h: 1.5,
    fill: { color: C.light },
    line: { color: C.primary, width: 3 }
  });
  slide.addText("Hub", {
    x: 3.5, y: 2.0, w: 3, h: 0.5,
    fontSize: 20, bold: true, color: C.primary, align: "center"
  });
  slide.addText("Central Memory, Permissions", {
    x: 3.5, y: 2.6, w: 3, h: 0.4,
    fontSize: 12, color: C.gray, align: "center"
  });
  const spokes = [
    { x: 0.5, y: 1.2, label: "Mkt" },
    { x: 8.5, y: 1.2, label: "Fin" },
    { x: 0.5, y: 3.8, label: "Ops" },
    { x: 8.5, y: 3.8, label: "Des" }
  ];
  spokes.forEach(s => {
    slide.addShape(pres.shapes.RECTANGLE, {
      x: s.x, y: s.y, w: 1.2, h: 0.6,
      fill: { color: C.light },
      line: { color: C.secondary, width: 1 }
    });
    slide.addText(s.label, {
      x: s.x, y: s.y + 0.05, w: 1.2, h: 0.5,
      fontSize: 12, bold: true, color: C.secondary, align: "center"
    });
  });
  slide.addShape(pres.shapes.LINE, {
    x: 1.7, y: 1.5, w: 1.8, h: 0.8,
    line: { color: C.gray, width: 1 }
  });
  slide.addShape(pres.shapes.LINE, {
    x: 8.5, y: 1.5, w: -2, h: 0.8,
    line: { color: C.gray, width: 1 }
  });
  slide.addShape(pres.shapes.LINE, {
    x: 1.7, y: 4.1, w: 1.8, h: -0.8,
    line: { color: C.gray, width: 1 }
  });
  slide.addShape(pres.shapes.LINE, {
    x: 8.5, y: 4.1, w: -2, h: -0.8,
    line: { color: C.gray, width: 1 }
  });
  slide.addText("Filtered", {
    x: 1.5, y: 1.8, w: 1.5, h: 0.3,
    fontSize: 10, color: C.gray, align: "center"
  });
  slide.addText("Operations can ask finance questions — but only sees data tagged 'safe to share.'", {
    x: 0.5, y: 4.8, w: 9, h: 0.4,
    fontSize: 13, italic: true, color: C.gray, align: "center"
  });
});

// ============================================================
// SLIDE 26: FULL ROADMAP
// ============================================================
addContentSlide("The Full Roadmap at a Glance", (slide) => {
  slide.addShape(pres.shapes.LINE, {
    x: 1, y: 2, w: 8, h: 0,
    line: { color: C.primary, width: 3 }
  });
  const phases = [
    { x: 1.5, label: "Phase 1", sub: "Weeks 1–2", detail: "Boss MVP", color: C.primary },
    { x: 5, label: "Phase 2", sub: "Weeks 3–6", detail: "Small Team", color: C.green },
    { x: 8.5, label: "Phase 3", sub: "Post-Internship", detail: "Hub & Spoke", color: "1A5276" }
  ];
  phases.forEach(p => {
    slide.addShape(pres.shapes.OVAL, {
      x: p.x - 0.15, y: 1.85, w: 0.3, h: 0.3,
      fill: { color: p.color }
    });
    slide.addShape(pres.shapes.RECTANGLE, {
      x: p.x - 1, y: 0.8, w: 2, h: 0.6,
      fill: { color: p.color }
    });
    slide.addText(p.label, {
      x: p.x - 1, y: 0.85, w: 2, h: 0.5,
      fontSize: 14, bold: true, color: C.white, align: "center"
    });
    slide.addText(p.sub, {
      x: p.x - 1, y: 2.3, w: 2, h: 0.3,
      fontSize: 11, color: C.gray, align: "center"
    });
    slide.addText(p.detail, {
      x: p.x - 1, y: 2.6, w: 2, h: 0.3,
      fontSize: 11, color: C.gray, align: "center"
    });
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 3.5, w: 9, h: 1.2,
    fill: { color: C.light },
    line: { color: C.secondary, width: 1 }
  });
  slide.addText("Key Decision Gates", {
    x: 0.5, y: 3.55, w: 9, h: 0.35,
    fontSize: 16, bold: true, color: C.primary, align: "center"
  });
  bullets(slide, 0.7, 3.9, 8.6, 0.7, [
    "Phase 1 → 2: Legal approves DPA, boss confirms value",
    "Phase 2 → 3: IT approves central server, RBAC policy defined"
  ]);
});

// ============================================================
// SLIDE 27: SECTION — RISKS
// ============================================================
addSectionSlide("Risks & Mitigations");

// ============================================================
// SLIDE 28: RISK TABLE
// ============================================================
addContentSlide("What Could Go Wrong?", (slide) => {
  const tableData = [
    [
      { text: "Risk", options: { fill: { color: C.tableHeader }, color: C.white, bold: true } },
      { text: "Impact", options: { fill: { color: C.tableHeader }, color: C.white, bold: true } },
      { text: "Mitigation", options: { fill: { color: C.tableHeader }, color: C.white, bold: true } }
    ],
    ["Hermes makes a factual error in a presentation", "Medium — credibility loss", "Human review required; disclaimers on AI-generated slides"],
    ["Legal rejects cloud API usage", "High — project blocked", "Phase 1 uses minimal data; DPA verification before expansion"],
    ["Team resists adoption", "Medium — wasted effort", "Start with willing early adopters; prove value first"],
    ["IT blocks installation", "High — deployment blocked", "Use approved software only; no admin rights needed for Phase 1"],
    ["Data accidentally shared across teams", "High — compliance breach", "Phase 2 keeps instances isolated; Phase 3 has RBAC"]
  ];
  slide.addTable(tableData, {
    x: 0.3, y: 1.1, w: 9.4, h: 3.5,
    border: { pt: 1, color: "CCCCCC" },
    colW: [3.2, 2.5, 3.7],
    fontSize: 12,
    fontFace: "Calibri",
    color: C.dark,
    fill: { color: C.white },
    alternateRowColor: true,
    fillAltColor: C.tableAlt
  });
});

// ============================================================
// SLIDE 29: SECTION — NEXT STEPS
// ============================================================
addSectionSlide("Next Steps");

// ============================================================
// SLIDE 30: WHAT WE NEED
// ============================================================
addContentSlide("What We Need From You", (slide) => {
  slide.addText("This Week:", {
    x: 0.5, y: 1.1, w: 5, h: 0.35,
    fontSize: 18, bold: true, color: C.primary
  });
  bullets(slide, 0.5, 1.5, 5, 1.5, [
    "Approve the Phase 1 sandbox demo on your MacBook",
    "Confirm your cloud provider (Azure / AWS / GCP)",
    "Forward the DPA question to Legal"
  ]);
  slide.addText("Next Week:", {
    x: 0.5, y: 3.2, w: 5, h: 0.35,
    fontSize: 18, bold: true, color: C.primary
  });
  bullets(slide, 0.5, 3.6, 5, 1.5, [
    "30-minute demo session (you + me)",
    "Pick 2–3 real presentations to rebuild with Hermes",
    "Daily 10-minute feedback sessions (Mon–Fri)"
  ]);
  const actions = [
    { y: 1.3, label: "Approve", color: C.primary },
    { y: 2.5, label: "Schedule Demo", color: C.green },
    { y: 3.7, label: "Give Feedback", color: "1A5276" }
  ];
  actions.forEach((a, i) => {
    slide.addShape(pres.shapes.RECTANGLE, {
      x: 6.5, y: a.y, w: 3, h: 0.7,
      fill: { color: a.color }
    });
    slide.addText(a.label, {
      x: 6.5, y: a.y + 0.1, w: 3, h: 0.5,
      fontSize: 14, bold: true, color: C.white, align: "center"
    });
    if (i < actions.length - 1) {
      slide.addShape(pres.shapes.LINE, {
        x: 8, y: a.y + 0.7, w: 0, h: 0.8,
        line: { color: C.gray, width: 2 }
      });
    }
  });
});

// ============================================================
// SLIDE 31: QUESTIONS
// ============================================================
addTitleSlide(
  "Let's Discuss",
  "Your questions, concerns, and ideas",
  "[Your Name] | [Your Email] | [Your Phone]"
);

// ============================================================
// SLIDE 32: APPENDIX — GLOSSARY
// ============================================================
addContentSlide("Appendix: Glossary", (slide) => {
  const terms = [
    ["AI Agent", "Software that can understand requests, plan steps, and take actions (with permission)"],
    ["API", "A secure pipe for sending data between software systems"],
    ["DPA", "Data Processing Agreement — a legal contract about how data is handled"],
    ["LLM", "Large Language Model — the 'brain' that understands and generates text"],
    ["RBAC", "Role-Based Access Control — who can see what data"],
    ["Zero Data Retention", "The cloud provider promises not to save or train on your data"],
    ["Container", "A sealed box where software runs without touching the rest of your computer"]
  ];
  let yPos = 1.1;
  terms.forEach(([term, def]) => {
    slide.addText(term + ":", {
      x: 0.5, y: yPos, w: 9, h: 0.3,
      fontSize: 14, bold: true, color: C.primary
    });
    slide.addText(def, {
      x: 0.5, y: yPos + 0.3, w: 9, h: 0.35,
      fontSize: 13, color: C.dark
    });
    yPos += 0.7;
  });
});

// ============================================================
// SLIDE 33: APPENDIX — HERMES VS CHATGPT
// ============================================================
addContentSlide("Appendix: Hermes vs. ChatGPT", (slide) => {
  const tableData = [
    [
      { text: "Feature", options: { fill: { color: C.tableHeader }, color: C.white, bold: true } },
      { text: "ChatGPT", options: { fill: { color: C.tableHeader }, color: C.white, bold: true } },
      { text: "Hermes", options: { fill: { color: C.tableHeader }, color: C.white, bold: true } }
    ],
    ["Lives on your computer", "No", "Yes"],
    ["Accesses your files", "No", "Only if you paste them"],
    ["Builds presentations", "Limited", "Designed for it"],
    ["Remembers your brand", "No", "Yes (learns over time)"],
    ["Shares data across team", "No", "Optional (Phase 3)"],
    ["Corporate audit logs", "No", "Yes"]
  ];
  slide.addTable(tableData, {
    x: 0.5, y: 1.1, w: 9, h: 3.5,
    border: { pt: 1, color: "CCCCCC" },
    colW: [3.5, 2.5, 3],
    fontSize: 13,
    fontFace: "Calibri",
    color: C.dark,
    fill: { color: C.white },
    alternateRowColor: true,
    fillAltColor: C.tableAlt
  });
  slide.addText("Hermes is not a replacement for ChatGPT. It's a specialized tool for your company's workflow.", {
    x: 0.5, y: 4.8, w: 9, h: 0.4,
    fontSize: 13, italic: true, color: C.gray, align: "center"
  });
});

// ============================================================
// SAVE
// ============================================================
pres.writeFile({ fileName: "Hermes_AI_Proposal.pptx" })
  .then(() => console.log("✅ Presentation saved: Hermes_AI_Proposal.pptx"))
  .catch(err => console.error("❌ Error:", err));
