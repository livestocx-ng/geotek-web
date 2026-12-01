/**
 * Every line of copy on the site. Pages render this module and write no copy of their own.
 *
 * What the agents do is taken from geotek-infra: the motorized and hand-pump report
 * handlers, SURVEY_AI_MODEL_CARD.md, and python/models/MODEL_CARD.md.
 * Anything marked `example` or `sample` is illustrative and is labelled as such on the page.
 */

export const dashboardUrl = "https://dashboard.geotekwater.com";
export const dashboardHost = "dashboard.geotekwater.com";

export const brand = {
  name: "Geotek",
  title: "Geotek | AI that knows where water is, and when it stops",
  description:
    "Geotek builds AI agents for water. They report on monitored pumps every eight hours and turn groundwater surveys into drill decisions. The Geotek Monitor shows the national picture.",
  copyright: "© 2026 Geotek",
} as const;

export const nav = [
  { href: "/agents", label: "Agents" },
  { href: "/survey", label: "Survey" },
  { href: "/monitor", label: "Monitor" },
  { href: "/company", label: "Company" },
] as const;

export const actions = {
  demo: { label: "Request a demo", href: "/contact" },
  monitor: { label: "Open the Monitor", href: dashboardUrl },
  dashboard: { label: "Open the live dashboard", href: dashboardUrl },
} as const;

export const labels = {
  example: "Example",
  exampleNote: "Figures are illustrative.",
  preview: "Preview",
  previewNote: "Sample data",
  placeholder: "Placeholder",
  illustration: "Illustration",
  externalHint: "opens in a new tab",
} as const;

/* ------------------------------------------------------------------ agents */

export type AgentId = "pump" | "handpump" | "survey" | "climate" | "report";

export type Agent = {
  id: AgentId;
  name: string;
  domain: string;
  summary: string;
  missions: readonly { title: string; body: string }[];
  example: { question: string; answer: string };
  href: string;
};

export const agents: readonly Agent[] = [
  {
    id: "pump",
    name: "Pump Agent",
    domain: "Motorized pumps",
    summary:
      "Reads eight hours of flow and TDS readings from a motorized pump, classifies it as normal, degraded, or offline, and writes a short report from those numbers.",
    missions: [
      {
        title: "Catch a failing pump",
        body: "Compares average flow with the expected band for the pump's horsepower. Flow outside the band is flagged as degraded.",
      },
      {
        title: "Confirm an outage",
        body: "No active flow in the window means the pump is reported offline for that period.",
      },
      {
        title: "Screen water quality",
        body: "Grades TDS readings when they exist. TDS is a screening signal. It does not certify water as safe to drink.",
      },
    ],
    example: {
      question: "How is this pump doing?",
      answer:
        "Degraded. Over the last 8 hours the pump averaged 22 LPM, below the expected 30 to 80 LPM for a 1 HP pump. TDS averaged 310 ppm, which is good. A field inspection is recommended.",
    },
    href: "/agents#pump",
  },
  {
    id: "handpump",
    name: "Handpump Agent",
    domain: "Handpumps",
    summary:
      "Reads handle movement and flow from a handpump over eight hours and reports whether the pump is in use.",
    missions: [
      {
        title: "Confirm use",
        body: "Handle movement in the window is reported as movement_detected. People are drawing water.",
      },
      {
        title: "Spot a quiet pump",
        body: "No flow and no handle movement is reported as inactive.",
      },
      {
        title: "Work with partial data",
        body: "Flow without movement readings is reported as no_movement. Missing readings mean they were not collected, not that a sensor failed.",
      },
    ],
    example: {
      question: "Is this handpump being used?",
      answer:
        "Movement detected. Over the last 8 hours the handle moved 41 times, about 5 times an hour, and flow averaged 12 LPM across 18 samples. These readings are consistent with a pump in regular use.",
    },
    href: "/agents#handpump",
  },
  {
    id: "survey",
    name: "Survey Agent",
    domain: "Resistivity surveys",
    summary:
      "Interprets a VES or ERT table and returns the geoelectric layers, a yield class, the stations to drill, and a drill depth.",
    missions: [
      {
        title: "Read the layers",
        body: "Groups measured resistivity into depth layers and labels each one, from overburden down to fresh rock.",
      },
      {
        title: "Rate the yield",
        body: "Rates the expected yield from the thickness of the water-bearing layers.",
      },
      {
        title: "Recommend the drill point",
        body: "Names the stations to drill and the depth to reach.",
      },
    ],
    example: {
      question: "Where should we drill, and how deep?",
      answer:
        "Drill at station 4 to 62 m. Fractured, possibly water-bearing rock runs from 38 to 62 m, under 9 m of overburden. Expected yield is low to moderate.",
    },
    href: "/survey#layers",
  },
  {
    id: "climate",
    name: "Climate Agent",
    domain: "Hydroclimate",
    summary:
      "Reads twelve months of NASA POWER and CHIRPS data at the survey point and describes recharge and seasonal water access.",
    missions: [
      {
        title: "Measure rainfall at the point",
        body: "Pulls daily rainfall, temperature, and humidity for the survey coordinates.",
      },
      {
        title: "Describe recharge",
        body: "Explains what the year's rainfall means for groundwater recharge at that point.",
      },
      {
        title: "Flag the dry season",
        body: "Names the dry-season months and what they mean for water access.",
      },
    ],
    example: {
      question: "What does the climate mean for this borehole?",
      answer:
        "Rainfall at this point was 1,140 mm over the last 12 months, most of it between May and October. Recharge is seasonal. Expect the lowest water levels from January to March.",
    },
    href: "/survey#climate",
  },
  {
    id: "report",
    name: "Report Agent",
    domain: "Survey reports",
    summary:
      "Writes the survey report for the PDF: introduction, geology, hydroclimate, conclusion, and an executive summary.",
    missions: [
      {
        title: "Write each section",
        body: "Drafts the narrative sections from the survey results and the climate assessment.",
      },
      {
        title: "Summarize for decision makers",
        body: "Adds an executive summary a client can read in a minute.",
      },
      {
        title: "Keep the numbers",
        body: "Layer values, depths, yield class, and drill depth come from the Survey Agent. The Report Agent never rewrites them.",
      },
    ],
    example: {
      question: "Summarize this survey for the client.",
      answer:
        "The survey found a water-bearing zone between 38 and 62 m. Drilling to 62 m at station 4 is recommended, with a low to moderate expected yield. Rainfall is seasonal, so the yield should be confirmed with a pump test.",
    },
    href: "/survey#report",
  },
];

/* -------------------------------------------------------------------- home */

export type Decision = {
  id: string;
  agent: string;
  source: string;
  status: string;
  tone: "ok" | "alert";
  line: string;
  outcome: string;
};

export const home = {
  hero: {
    eyebrow: "AI for water infrastructure",
    headline: ["AI that knows", "where water is,", "and when it stops."],
    lede: "Geotek's agents read sensor data from pumps and resistivity data from field surveys. They tell you which water points are failing and where to drill the next one.",
    cardLabel: "Example report",
    cardNote: "Example reports. The statuses are the ones the agents return.",
    decisions: [
      {
        id: "degraded",
        agent: "Pump Agent",
        source: "8-hour report",
        status: "degraded",
        tone: "alert",
        line: "Average flow 22 LPM. Expected 30 to 80 LPM for a 1 HP pump.",
        outcome: "Field inspection recommended.",
      },
      {
        id: "movement",
        agent: "Handpump Agent",
        source: "8-hour report",
        status: "movement_detected",
        tone: "ok",
        line: "41 handle movements and steady flow in the window.",
        outcome: "The pump is in regular use.",
      },
      {
        id: "drill",
        agent: "Survey Agent",
        source: "Resistivity survey",
        status: "drill to 62 m",
        tone: "ok",
        line: "Water-bearing rock from 38 to 62 m. Low to moderate yield.",
        outcome: "Station 4 recommended.",
      },
      {
        id: "offline",
        agent: "Pump Agent",
        source: "8-hour report",
        status: "offline",
        tone: "alert",
        line: "No active flow in the last 8 hours.",
        outcome: "Reported offline for the period.",
      },
      {
        id: "normal",
        agent: "Pump Agent",
        source: "8-hour report",
        status: "normal",
        tone: "ok",
        line: "Average flow 54 LPM, inside the 30 to 80 LPM band. TDS 240 ppm.",
        outcome: "Consistent with normal operation.",
      },
    ] satisfies Decision[],
  },
  audiences: {
    title: "Built for the people responsible for water",
    items: [
      {
        id: "public",
        title: "Governments and utilities",
        body: "See which water points work across a state or the whole country, and where the risk is rising.",
        link: { label: "Tour the Monitor", href: "/monitor" },
      },
      {
        id: "funders",
        title: "NGOs and funders",
        body: "Check that the water points you paid for are still delivering, with a report on each one every eight hours.",
        link: { label: "See the agents", href: "/agents" },
      },
      {
        id: "field",
        title: "Drilling and survey teams",
        body: "Turn a resistivity table into layers, a yield class, and a drill depth, with the report already written.",
        link: { label: "See how survey works", href: "/survey" },
      },
    ],
  },
  proof: {
    label: "Partners and press",
    items: [
      { id: "swarovski", kind: "Partnered with", name: "Swarovski Foundation" },
      { id: "bbc", kind: "Featured by", name: "BBC" },
    ],
  },
  agents: {
    eyebrow: "The agents",
    title: "Five agents. Each one has one job.",
    lede: "Every agent takes a defined set of field data and returns a decision a team can act on.",
    missionsLabel: "What it does",
    questionLabel: "The question",
    answerLabel: "What the agent writes",
    more: "How it works",
  },
  capabilities: {
    eyebrow: "What Geotek does",
    title: "From a sensor reading to a decision",
    items: [
      {
        id: "monitoring",
        kicker: "Pump Agent and Handpump Agent",
        title: "Know which water points are working.",
        body: "Sensors on motorized pumps and handpumps send flow, TDS, and handle-movement readings. The agents turn each eight-hour window into a status and a short report.",
        points: [
          "A report on each water point every eight hours",
          "Plain statuses: normal, degraded, offline",
          "Flow checked against the pump's horsepower band",
          "Reports cite only the readings that were collected",
        ],
        link: { label: "See the agents", href: "/agents" },
      },
      {
        id: "groundwater",
        kicker: "Survey, Climate, and Report Agents",
        title: "Go from a field survey to a drill decision.",
        body: "A VES or ERT table goes in. Geotek returns the layers, the yield class, the stations to drill, and the depth, along with a written report.",
        points: [
          "Geoelectric layers with depths and rock types",
          "A yield class and a recommended drill depth",
          "Twelve months of rainfall and recharge context",
          "A PDF report with an executive summary",
        ],
        link: { label: "See how survey works", href: "/survey" },
      },
      {
        id: "national",
        kicker: "Geotek Monitor",
        title: "See every state on one screen.",
        body: "The Geotek Monitor is the National Water Intelligence System. It shows risk and uptime by state, a map of water points, and a feed of AI Insights.",
        points: [
          "State Navigator with risk level and uptime",
          "Map and satellite view of water points",
          "AI Insights on contamination, scarcity, and maintenance",
          "Community Android app and data requests",
        ],
        link: { label: "Tour the Monitor", href: "/monitor" },
      },
    ],
  },
  /**
   * CONFIRM BEFORE LAUNCH: these three figures are copied from the live dashboard
   * as it read on 30 Nov 2026. They need sign-off from Geotek before publication.
   */
  stats: {
    title: "The Monitor today",
    items: [
      { id: "sites", value: 266, suffix: "", label: "sites monitored across Nigeria" },
      { id: "accuracy", value: 94, suffix: "%", label: "accuracy rate reported for predictive analytics" },
      { id: "downloads", value: 2, suffix: "k", label: "downloads of the community app" },
    ],
    source: "Figures as shown on the Geotek Monitor.",
  },
  monitor: {
    eyebrow: "Geotek Monitor",
    title: "The national picture lives on the Monitor.",
    body: "The Monitor is Geotek's live dashboard. This site describes it. The dashboard itself runs at",
    tour: { label: "Tour the features", href: "/monitor" },
  },
  testimonials: {
    eyebrow: "From the communities",
    title: "What changes at the water point",
    items: [
      {
        id: "gadabiu",
        quote:
          "Our community suffered from terrible water scarcity until the Geotek water kiosk came. It serves clean water to everybody without any downtime.",
        name: "Abugu Rachael",
        place: "Gadabiu community",
      },
      {
        id: "ikukumu",
        quote:
          "We are lucky to have a platform where we can communicate and relay information about any issues with our borehole.",
        name: "Bulus Ismail",
        place: "Ikukumu community",
      },
    ],
  },
  cta: {
    title: "See what the agents say about your water points.",
    body: "Tell us what you run or fund. We will walk you through the agents and the Monitor.",
  },
} as const;

/* ------------------------------------------------------------------ agents page */

export const agentsPage = {
  intro: {
    eyebrow: "Infrastructure agents",
    title: "Two agents watch every monitored pump.",
    lede: "The Pump Agent and the Handpump Agent each read eight hours of sensor data, classify the water point, and write a short report.",
  },
  report: {
    eyebrow: "The eight-hour report",
    title: "Four steps, every eight hours",
    steps: [
      {
        title: "Collect",
        body: "Sensors send flow readings, plus TDS on motorized pumps and handle movement on handpumps.",
      },
      {
        title: "Summarize",
        body: "Readings are totaled for the window: volume delivered, average and latest flow, and sample counts.",
      },
      {
        title: "Classify",
        body: "The agent picks one status. A rule-based result is its starting point.",
      },
      {
        title: "Report",
        body: "It writes two to four sentences that cite the numbers and say what they mean.",
      },
    ],
  },
  inputsLabel: "What it reads",
  statusesLabel: "What it returns",
  narrativeLabel: "Example report",
  bandLabel: "Expected flow by pump size",
  details: [
    {
      id: "pump",
      name: "Pump Agent",
      domain: "Motorized pumps",
      summary:
        "Flow is the main signal. The agent compares the average active flow with the band expected for the pump's horsepower, then grades TDS if samples exist.",
      inputs: ["Flow, in liters per minute", "TDS, in ppm, when collected", "Pump horsepower"],
      statuses: [
        {
          word: "normal",
          tone: "ok",
          meaning: "Flow is inside the expected band and water-quality screening is acceptable.",
          next: "Nothing to do.",
        },
        {
          word: "degraded",
          tone: "alert",
          meaning: "Flow is outside the expected band, or the TDS screening is poor.",
          next: "Send someone to inspect the pump.",
        },
        {
          word: "offline",
          tone: "alert",
          meaning: "No active flow was observed in the window.",
          next: "Find out why the pump is not running.",
        },
      ],
      bands: [
        { size: "0.5 HP", flow: "20 to 60 LPM" },
        { size: "1 HP", flow: "30 to 80 LPM" },
        { size: "1.5 HP", flow: "40 to 100 LPM" },
      ],
      narrative:
        "Over the last 8 hours the pump delivered about 5,300 L, averaging 22 LPM across 48 active samples, against an expected 30 to 80 LPM for a 1 HP pump. TDS averaged 310 ppm, which is good. Flow is below the expected range, so the pump is flagged as degraded and a field inspection is recommended.",
      narrativeStatus: "degraded",
    },
    {
      id: "handpump",
      name: "Handpump Agent",
      domain: "Handpumps",
      summary:
        "The agent reads how often the handle moved, for how long, and how much water flowed, then says whether the pump is in use.",
      inputs: ["Flow, in liters per minute", "Handle movement, when collected"],
      statuses: [
        {
          word: "movement_detected",
          tone: "ok",
          meaning: "Handle movement was observed in the window.",
          next: "The pump is in use.",
        },
        {
          word: "no_movement",
          tone: "ok",
          meaning: "Water flowed, and no handle movement was recorded.",
          next: "Read it alongside the flow figures.",
        },
        {
          word: "inactive",
          tone: "alert",
          meaning: "No flow and no handle movement in the window.",
          next: "Find out why nobody is drawing water.",
        },
      ],
      bands: [],
      narrative:
        "Over the last 8 hours the hand pump was in regular use. Flow averaged 12 LPM across 18 samples, and the handle moved 41 times, about 5 times an hour, for roughly 600 seconds of pumping. These readings are consistent with a pump in normal operation.",
      narrativeStatus: "movement_detected",
    },
  ],
  limits: {
    eyebrow: "How far it goes",
    title: "What the agents will not do",
    items: [
      {
        title: "Invent a reading",
        body: "Reports cite only the metrics that were collected. If TDS or handle movement is missing, the report says it was not collected.",
      },
      {
        title: "Treat missing data as a fault",
        body: "A missing sample is not a broken sensor. The agent bases the report on the readings it has.",
      },
      {
        title: "Certify drinking water",
        body: "TDS is a screening signal. A good TDS reading does not certify water as safe to drink.",
      },
      {
        title: "Leave you without a report",
        body: "If the language model fails, the rule-based status and a template report are used instead.",
      },
    ],
  },
} as const;

/* ------------------------------------------------------------------ survey page */

export const surveyPage = {
  intro: {
    eyebrow: "Survey intelligence",
    title: "From a field table to a drill decision.",
    lede: "Three agents work in sequence on every survey. One interprets the resistivity data, one adds climate context, and one writes the report.",
  },
  pipeline: {
    eyebrow: "The pipeline",
    title: "Five stages, one report",
    steps: [
      {
        id: "table",
        agent: "Input",
        title: "Field table",
        body: "A VES or ERT table from the field, as CSV, XLSX, TXT, DAT, or XYZ.",
      },
      {
        id: "layers",
        agent: "Survey Agent",
        title: "Layers",
        body: "Cleans the readings, groups resistivity into depth layers, and labels each layer with a rock type. Produces 1D, 2D, and 3D figures.",
      },
      {
        id: "drill",
        agent: "Survey Agent",
        title: "Drill recommendation",
        body: "Rates the yield from the thickness of the water-bearing layers, then names the stations and the depth to drill.",
      },
      {
        id: "climate",
        agent: "Climate Agent",
        title: "Climate context",
        body: "Reads twelve months of NASA POWER and CHIRPS data at the survey coordinates and describes recharge and the dry season.",
      },
      {
        id: "report",
        agent: "Report Agent",
        title: "PDF report",
        body: "Writes the introduction, geology, hydroclimate, conclusion, and executive summary around the measured results.",
      },
    ],
  },
  column: {
    eyebrow: "What comes back",
    title: "Layers, a yield class, and a depth",
    body: "The Survey Agent works from the values you measured. Layer depths, the yield class, and the drill depth are calculated from the table, and the language models never change them.",
    caption: "Illustration of a layered column. It is not a measured profile.",
    layers: [
      { id: "overburden", label: "Topsoil and lateritic overburden" },
      { id: "weathered", label: "Slightly fractured, weathered rock" },
      { id: "aquifer", label: "Fractured rock, possibly water-bearing" },
      { id: "fresh", label: "Fresh rock" },
    ],
    output: [
      { label: "Overburden", value: "9 m" },
      { label: "Water-bearing zone", value: "38 to 62 m" },
      { label: "Expected yield", value: "Low to moderate" },
      { label: "Recommended depth", value: "62 m" },
      { label: "Recommended station", value: "4" },
    ],
  },
  limits: {
    eyebrow: "How far it goes",
    title: "What the survey agents will not claim",
    items: [
      {
        title: "A true inversion",
        body: "The Survey Agent interprets measured and apparent resistivity values. It does not run a resistivity inversion.",
      },
      {
        title: "A catchment model",
        body: "Climate is read at the survey point. It does not represent a whole catchment.",
      },
      {
        title: "A forecast",
        body: "The climate window is the last twelve months. Nothing is predicted beyond it.",
      },
      {
        title: "A pump-test result",
        body: "The yield class is an expectation from layer thickness. A pump test still decides the real yield.",
      },
      {
        title: "Every terrain",
        body: "The rock-type thresholds are tuned for basement terrain in Nigeria. Other regions need calibration.",
      },
    ],
  },
} as const;

/* ----------------------------------------------------------------- monitor page */

export type Risk = "low" | "medium" | "high";

export const monitorPage = {
  intro: {
    eyebrow: "Geotek Monitor",
    title: "The national picture, on one dashboard.",
    lede: "The Geotek Monitor is the National Water Intelligence System. This page is a tour of it. Every panel below is a static preview with sample data.",
    liveNote: "The live dashboard runs at",
  },
  tour: {
    eyebrow: "Feature tour",
    title: "What you will find on the dashboard",
  },
  mapCaption: "Stylized map with sample markers. It is not a live view.",
  riskLabels: { low: "Low risk", medium: "Medium risk", high: "High risk" },
  features: [
    {
      id: "states",
      title: "State Navigator",
      body: "Every state is listed with a risk level and an uptime figure, so you can see at a glance where water points are struggling.",
    },
    {
      id: "insights",
      title: "AI Insights",
      body: "A feed of predictions and alerts: contamination risk, water scarcity forecasts, maintenance that is due, and community impact.",
    },
    {
      id: "summary",
      title: "Summary strip",
      body: "Four headline figures for the country: Water Quality Index, people served, system uptime, and daily water delivery, each with its recent change.",
    },
    {
      id: "map",
      title: "Map and satellite view",
      body: "Water points and partner locations plotted on a map, with a satellite layer.",
    },
    {
      id: "app",
      title: "Community Android app",
      body: "An Android app for the communities around each water point, available from the dashboard.",
    },
    {
      id: "request",
      title: "Request Data",
      body: "Ask for water-point data straight from the dashboard.",
    },
  ],
  /** Sample values for the preview panels. None of this is live data. */
  sample: {
    states: [
      { name: "Adamawa", risk: "high", uptime: 76 },
      { name: "Anambra", risk: "low", uptime: 95 },
      { name: "Bauchi", risk: "medium", uptime: 81 },
      { name: "Cross River", risk: "low", uptime: 90 },
      { name: "Kano", risk: "medium", uptime: 85 },
      { name: "Sokoto", risk: "high", uptime: 78 },
    ] satisfies { name: string; risk: Risk; uptime: number }[],
    insights: [
      {
        id: "turbidity",
        level: "high",
        title: "Turbidity rising",
        body: "Three sites in one state show rising turbidity. Contamination risk flagged for the next 48 hours.",
        time: "12 minutes ago",
      },
      {
        id: "scarcity",
        level: "medium",
        title: "Water scarcity forecast",
        body: "Groundwater levels are falling across one region. Early intervention recommended.",
        time: "1 hour ago",
      },
      {
        id: "maintenance",
        level: "low",
        title: "Maintenance queue",
        body: "Five sites are due for maintenance in the next 7 days.",
        time: "3 hours ago",
      },
      {
        id: "impact",
        level: "low",
        title: "Community impact",
        body: "More people gained water access in one state this week.",
        time: "5 hours ago",
      },
    ] satisfies { id: string; level: Risk; title: string; body: string; time: string }[],
    summary: [
      { label: "Water Quality Index", value: "58 / 100", change: "-1.8%" },
      { label: "People served", value: "12,400", change: "+8.1%" },
      { label: "System uptime", value: "87%", change: "+0.3%" },
      { label: "Daily water delivery", value: "310 m³", change: "+12.4%" },
    ],
    mapLayers: ["Map", "Satellite"],
    app: { title: "Water point", status: "normal", badge: "2k downloads", platform: "Android" },
    requestButton: "Request Data",
  },
  /** Names and screen-reader descriptions for the preview panels. */
  panels: {
    states: {
      name: "State Navigator",
      description: "A list of states, each with a risk level and an uptime percentage.",
    },
    insights: {
      name: "AI Insights",
      description:
        "A feed of cards covering contamination risk, a water scarcity forecast, a maintenance queue, and community impact.",
    },
    summary: {
      name: "Summary",
      description:
        "Four headline figures: Water Quality Index, people served, system uptime, and daily water delivery, each with a recent change.",
    },
    map: {
      name: "Map",
      description:
        "A dotted map of Nigeria with markers colored by risk level, and a switch between map and satellite layers.",
    },
    app: {
      name: "Community app",
      description: "A phone showing a water point and its status, next to a downloads badge.",
    },
    request: {
      name: "Request Data",
      description: "A short request form with a Request Data button.",
    },
  },
  closing: {
    title: "The dashboard is live.",
    body: "Explore the map and see current figures on the Monitor.",
  },
} as const;

/* ----------------------------------------------------------------- company page */

export const companyPage = {
  intro: {
    eyebrow: "Company",
    title: "A water company that became an AI company.",
    lede: "Geotek monitors handpumps, runs water kiosks, explores for groundwater, and drills boreholes in communities across Nigeria. That field work is where the AI gets its data.",
  },
  field: {
    eyebrow: "Field operations",
    title: "The work on the ground, and the agent that goes with it",
    items: [
      {
        id: "handpumps",
        title: "Handpump borehole monitoring",
        body: "Sensors on handpumps report flow and handle movement.",
        agent: "Handpump Agent",
      },
      {
        id: "kiosks",
        title: "Geotek water kiosks",
        body: "Kiosks serve clean water to communities.",
        agent: "Pump Agent",
      },
      {
        id: "exploration",
        title: "Groundwater exploration",
        body: "Field teams run resistivity surveys to find water before anyone drills.",
        agent: "Survey and Climate Agents",
      },
      {
        id: "drilling",
        title: "Borehole drilling and installation",
        body: "Drilling follows the survey. The recommended station and depth tell the rig where to go.",
        agent: "Survey and Report Agents",
      },
    ],
    agentLabel: "Agent",
  },
  principles: {
    eyebrow: "How Geotek builds AI",
    title: "Three rules the agents follow",
    items: [
      {
        title: "Numbers come from measurements",
        body: "Flow, TDS, layer depths, and drill depth are measured or calculated. Language models write around them and never change them.",
      },
      {
        title: "Missing is reported as missing",
        body: "When a reading was not collected, the report says so. The agents do not guess a value or raise a false alarm.",
      },
      {
        title: "Every status has a rule behind it",
        body: "Each classification starts from a rule-based result, and that result is the fallback if a model fails.",
      },
    ],
  },
  partners: {
    eyebrow: "Partners and press",
    title: "Who Geotek works with",
    items: [
      {
        id: "swarovski",
        kind: "Partner",
        name: "Swarovski Foundation",
        body: "Geotek is partnered with the Swarovski Foundation.",
      },
      {
        id: "bbc",
        kind: "Press",
        name: "BBC",
        body: "Geotek's work has been featured by the BBC.",
      },
    ],
  },
} as const;

/* ----------------------------------------------------------------- contact page */

export const contactPage = {
  intro: {
    eyebrow: "Request a demo",
    title: "Tell us what you run or fund.",
    lede: "Three questions, so we know what to show you.",
  },
  fields: {
    name: { label: "Name", error: "Enter your name." },
    organization: { label: "Organization", error: "Enter your organization." },
    interest: { label: "What do you want to see?" },
  },
  interests: [
    { value: "agents", label: "Pump monitoring agents" },
    { value: "survey", label: "Survey intelligence" },
    { value: "monitor", label: "Geotek Monitor" },
    { value: "partnership", label: "Partnership" },
  ],
  submit: "Request a demo",
  success: {
    title: "Form complete",
    body: "This form is not connected to an inbox yet, so nothing was sent. Your answers stayed in this browser.",
    reset: "Start again",
  },
  aside: {
    title: "Prefer to look first?",
    body: "The Monitor is live. Open it and explore the national picture.",
  },
} as const;

/* ----------------------------------------------------------------------- footer */

export const footer = {
  line: "AI agents for water points and groundwater surveys.",
  columns: [
    {
      title: "Product",
      links: [
        { label: "Agents", href: "/agents" },
        { label: "Survey", href: "/survey" },
        { label: "Monitor", href: "/monitor" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Company", href: "/company" },
        { label: "Request a demo", href: "/contact" },
      ],
    },
  ],
  live: { title: "Live product", label: dashboardHost, href: dashboardUrl },
} as const;
