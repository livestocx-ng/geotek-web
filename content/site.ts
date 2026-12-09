/** Geotek Monitor content from Klarna + Rockefeller applications. JM UI shell preserved. */

export const dashboardUrl = "https://dashboard.geotekwater.com";
export const documentaryUrl = "https://www.youtube.com/watch?v=RmqrTZ-xEsQ";

export const brand = {
  name: "Geotek",
  legalName: "Geotek Water Solutions Ltd",
  tagline: "Climate-resilient water",
  title: "Geotek | AI Groundwater & Water Infrastructure",
  description:
    "Geotek builds AI-powered systems for groundwater exploration and water infrastructure monitoring, securing climate-resilient water access for underserved communities.",
  copyright: "© 2026 Geotek Water Solutions Ltd",
} as const;

export const nav = {
  primary: [
    {
      label: "Applications",
      href: "/applications/groundwater-exploration",
      children: [
        {
          label: "Groundwater exploration",
          href: "/applications/groundwater-exploration",
        },
        {
          label: "Infrastructure monitoring",
          href: "/applications/infrastructure-monitoring",
        },
        {
          label: "Community and governance",
          href: "/applications/community-governance",
        },
      ],
    },
    // {
    //   label: "Products",
    //   href: "/monitoring-systems",
    //   children: [
    //     { label: "Monitoring systems", href: "/monitoring-systems" },
    //     { label: "Cloud platform", href: "/monitor" },
    //     { label: "Sensors", href: "/sensors" },
    //     { label: "Dashboards", href: "/graph-generator" },
    //   ],
    // },
    { label: "Monitoring systems", href: "/monitoring-systems" },
    { label: "Impact", href: "/impact" },
    { label: "Our Story", href: "/our-story" },
  ],
  // login: { label: "Monitor Login", href: dashboardUrl, external: true },
  contact: { label: "Get in touch", href: "/contact-us" },
} as const;

export const social = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100063586226079",
  },
  { label: "X", href: "https://x.com/Geotekwater" },
  { label: "Instagram", href: "https://www.instagram.com/geotek_water/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/geotekwater/" },
] as const;

export const contact = {
  address: [
    "No 2 Opposite Old Government House Junction Rayfield, Jos, Nigeria.",
  ],
  email: "support@geotekwater.com",
  // phone: "+234 000 000 0000",
} as const;

export const contactPage = {
  eyebrow: "Contact us",
  title: "Let’s scale climate resilient water together",
  lede: "Whether you need groundwater exploration, infrastructure monitoring, school WASH deployments, partnerships, or press, reach out and the Geotek team will help configure the right path.",
  responseTime: {
    label: "Typical response time",
    value: "Within 1 to 2 business days",
  },
  channel: {
    label: "Primary contact channel",
    value: contact.email,
  },
  topicsTitle: "What would you like to discuss?",
  topics: [
    {
      id: "monitoring",
      title: "Monitoring & pilots",
      body: "Geotek Monitor, sensor kits, predictive alerts, and community deployments.",
    },
    {
      id: "exploration",
      title: "Groundwater exploration",
      body: "VES/ERT survey intelligence, drill guidance, and climate aware siting.",
    },
    {
      id: "partnerships",
      title: "Partnerships & programmes",
      body: "Agency MoUs, NGO collaborations, grants, and scale up across many sites.",
    },
    {
      id: "general",
      title: "General enquiries",
      body: "Press, documentary requests, careers, or anything else.",
    },
  ],
  infoTitle: "Contact information",
  infoLede:
    "Connect with us directly, or follow Geotek for field updates and climate resilience work.",
  formTitle: "Send us a message",
  formLede: "Share a little context and we will respond as soon as possible.",
} as const;

export const footer = {
  blurb:
    "AI-powered groundwater exploration and water infrastructure monitoring for climate-resilient communities.",
  columns: [
    {
      title: "Applications",
      links: [
        {
          label: "Groundwater exploration",
          href: "/applications/groundwater-exploration",
        },
        {
          label: "Infrastructure monitoring",
          href: "/applications/infrastructure-monitoring",
        },
        {
          label: "Community and governance",
          href: "/applications/community-governance",
        },
      ],
    },
    // {
    //   title: "Products",
    //   links: [
    //     { label: "Monitoring systems", href: "/monitoring-systems" },
    //     { label: "Cloud platform", href: "/monitor" },
    //     { label: "Sensors", href: "/sensors" },
    //     { label: "Dashboards", href: "/graph-generator" },
    //   ],
    // },
    {
      title: "Explore",
      links: [
        { label: "Monitoring systems", href: "/monitoring-systems" },
        { label: "About", href: "/our-story" },
        { label: "Cases", href: "/case-studies" },
        // { label: "Monitor Login", href: dashboardUrl, external: true },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms of Service", href: "/terms-of-service" },
      ],
    },
  ],
} as const;

export const home = {
  hero: {
    headline: "Secure groundwater. Keep water systems online.",
    subhead:
      "AI-powered systems for groundwater exploration and water infrastructure monitoring climate-resilient water access for underserved communities.",
    cta: { label: "Explore Geotek Monitor", href: "/monitoring-systems" },
    stats: [
      { value: "25+", label: "Pilot sites" },
      { value: "30%+", label: "Downtime reduction" },
      { value: "1,000+", label: "Infrastructures" },
    ],
  },
  sponsors: {
    eyebrow: "Supported by",
    items: [
      { name: "776 Foundation", src: "/sponsors/776_foundation.png" },
      { name: "Grand Challenges Canada", src: "/sponsors/grand_challenge_canada.jpg" },
      { name: "Swarovski Foundation", src: "/sponsors/swarovski.png" },
      { name: "The Water Council", src: "/sponsors/water_council.svg" },
      { name: "Waislitz Foundation", src: "/sponsors/waislitz_foundation.png" },
      { name: "Xylem", src: "/sponsors/xylem.svg" },
      { name: "Young Climate Prize", src: "/sponsors/young_climate_prize.png" },
    ],
  },
  intro: {
    lead: "Over 400 million people in Sub-Saharan Africa lack basic drinking water. Droughts deplete aquifers, floods contaminate wells, and 30 to 40% of boreholes fail within a few years of installation.",
    body: "Geotek Monitor connects groundwater intelligence, infrastructure telemetry, and community reports so crews can site systems correctly and act before a water point fails.",
  },
  steps: {
    title: "From aquifer to action",
    items: [
      {
        number: "01",
        title: "Explore",
        body: "Interpret VES/ERT survey tables into layers, yield class, and drill guidance, then add climate context and a written report.",
      },
      {
        number: "02",
        title: "Instrument",
        body: "Install compact sensor kits on boreholes, kiosks and community systems.",
      },
      {
        number: "03",
        title: "Stream",
        body: "Telemetry flows via NB-IoT or LoRa into Geotek Monitor.",
      },
      {
        number: "04",
        title: "Act",
        body: "Predictive alerts, community reports and technician tasks keep systems online.",
      },
    ],
    caption:
      "Geotek Monitor shows live sites, alerts, coverage and guided maintenance for field crews and water agencies.",
  },
  applications: {
    title: "Where Geotek Monitor works",
    lede: "Choose the part of the water chain that matches your programme.",
  },
  benefits: {
    title: "See the data. Make the decision.",
    items: [
      {
        title: "Real-time infrastructure data",
        body: "Flow, pressure, pump current and quality proxies stream from the field as conditions change.",
      },
      {
        title: "One Monitor platform",
        body: "Groundwater insights, sensor telemetry and community reports in a single cloud workflow.",
      },
      {
        title: "Field-proven sensors",
        body: "Compact kits designed for boreholes, water kiosks and community systems in climate-vulnerable regions.",
      },
      {
        title: "Configurable per site",
        body: "Match sensors, alert thresholds and technician workflows to each community and agency.",
      },
    ],
  },
  setupCta: {
    title: "Scale climate-resilient water access with Geotek Monitor.",
    body: "Tell us about your communities, schools or agency network. We’ll help configure exploration, sensors and monitoring for your programme.",
    cta: { label: "Get started", href: "/contact-us" },
  },
  mission: {
    title:
      "The goal is to secure Africa’s groundwater reserves and keep community water systems resilient.",
    cta: { label: "About Geotek", href: "/our-story" },
    secondary: { label: "Watch the documentary", href: documentaryUrl },
  },
} as const;

export type ProductBadge = "Subscription" | "Consultancy";

export type Product = {
  slug: string;
  name: string;
  badge: ProductBadge;
  category: string;
  summary: string;
  parameters: string[];
  href: string;
  applications: string[];
  whatYouGet: { title: string; body: string }[];
  body: string[];
};

export const products: Product[] = [
  {
    slug: "aquifer-intelligence",
    name: "Aquifer Intelligence",
    badge: "Subscription",
    category: "Groundwater exploration analytics",
    summary:
      "Survey intelligence that turns a VES/ERT field table into geoelectric layers, yield class, and drill guidance, then adds point-scale climate context and a written PDF report without overwriting the resistivity results.",
    parameters: ["Yield class", "Layers", "Drill depth", "Climate context"],
    href: "/products/aquifer-intelligence",
    applications: ["groundwater-exploration"],
    whatYouGet: [
      {
        title: "Resistivity interpretation",
        body: "Rule-based engine reads the VES/ERT table and returns layers, figures, yield class, drill stations, and depth for basement terrain.",
      },
      {
        title: "Climate context",
        body: "NASA POWER and CHIRPS over a trailing 12-month window at the survey point for recharge and seasonal access.",
      },
      {
        title: "Written survey report",
        body: "Executive summary and narratives for the PDF, with template fallbacks if an agent fails.",
      },
      {
        title: "Monitor integration",
        body: "Survey outputs feed the same Geotek Monitor workflow used after commissioning.",
      },
    ],
    body: [
      "Aquifer Intelligence is the exploration layer of Geotek Monitor, built around how surveys are actually run in climate-vulnerable communities.",
      "Layer depths, yield class, and drill recommendations come from the resistivity survey engine. Language-model agents prepare climate narrative and report text only. They do not rewrite the survey numbers.",
    ],
  },
  {
    slug: "sensor-kits",
    name: "Sensor Kits",
    badge: "Subscription",
    category: "Real-time infrastructure monitoring",
    summary:
      "Compact IoT kits on boreholes, water kiosks, piped schemes and community systems measure flow, pressure, pump current and water-quality proxies, streaming via NB-IoT or LoRa.",
    parameters: ["Flow", "Pressure", "Pump current", "Quality proxies"],
    href: "/products/sensor-kits",
    applications: ["infrastructure-monitoring"],
    whatYouGet: [
      {
        title: "Multi-parameter telemetry",
        body: "Capture the signals that reveal pump stress, downtime and contamination risk.",
      },
      {
        title: "NB-IoT and LoRa connectivity",
        body: "Keep remote sites connected with modular protocols suited to field conditions.",
      },
      {
        title: "One Monitor platform",
        body: "Live readings, thresholds and exports in a single portal for crews and agencies.",
      },
      {
        title: "Works across assets",
        body: "Deploy on boreholes, kiosks, solar water systems and school WASH points.",
      },
    ],
    body: [
      "Sensor Kits turn invisible community water infrastructure into a live, monitored network.",
      "Telemetry feeds predictive models that forecast faults and quality risks before systems fail.",
    ],
  },
  {
    slug: "predictive-maintenance",
    name: "Predictive Maintenance",
    badge: "Subscription",
    category: "AI failure and disruption forecasting",
    summary:
      "Predictive AI analyzes flow patterns, pump current, runtime irregularities and turbidity trends to forecast pump faults, aquifer decline and service disruptions days to weeks ahead.",
    parameters: ["Fault risk", "Downtime", "Stress alerts", "Contamination risk"],
    href: "/products/predictive-maintenance",
    applications: ["infrastructure-monitoring"],
    whatYouGet: [
      {
        title: "High-stress alerts",
        body: "Signals such as falling flow with rising motor current trigger actionable warnings for technicians.",
      },
      {
        title: "Early contamination cues",
        body: "Correlate turbidity and related proxies with rainfall and seasonal groundwater shifts.",
      },
      {
        title: "Guided maintenance",
        body: "Local technicians receive prioritized tasks before communities lose access.",
      },
      {
        title: "Network resilience metrics",
        body: "Governments see uptime, risk and coverage across the monitored portfolio.",
      },
    ],
    body: [
      "Predictive Maintenance is how Geotek Monitor turns telemetry into prevention.",
      "Pilot results show 30%+ reduction in downtime and a path toward 90 to 95% uptime versus typical national averages of 60 to 70%.",
    ],
  },
  {
    slug: "community-app",
    name: "Geotek Water App",
    badge: "Subscription",
    category: "Community reporting and technician tasking",
    summary:
      "Residents report outages, wait times and water-quality concerns on a low-bandwidth mobile app. Trained women and youth technicians receive AI-guided maintenance tasks.",
    parameters: ["Outages", "Wait times", "Quality reports", "Work orders"],
    href: "/products/community-app",
    applications: ["community-governance"],
    whatYouGet: [
      {
        title: "Community reporting",
        body: "Capture outages and quality concerns from the people who use the water point every day.",
      },
      {
        title: "Technician workflows",
        body: "Route guided maintenance to local women and youth technicians.",
      },
      {
        title: "Inclusive governance",
        body: "Water committees co-decide siting, oversee installs and interpret dashboards.",
      },
      {
        title: "Agency visibility",
        body: "State water agencies and partners see live coverage alongside field reports.",
      },
    ],
    body: [
      "The Geotek Water App closes the loop between infrastructure telemetry and lived experience.",
      "Community feedback retrains models and keeps ownership with local institutions.",
    ],
  },
  {
    slug: "field-water-systems",
    name: "Field Water Systems",
    badge: "Consultancy",
    category: "Boreholes, kiosks and school WASH",
    summary:
      "Design, drill, rehabilitate and commission boreholes, water kiosks and school WASH systems, then instrument them so every new point teaches the next decision.",
    parameters: ["Boreholes", "Water kiosks", "School WASH", "Rehab"],
    href: "/products/field-water-systems",
    applications: ["infrastructure-monitoring", "community-governance"],
    whatYouGet: [
      {
        title: "Climate-aware siting",
        body: "Pair drilling and rehab with Aquifer Intelligence so systems are placed to last.",
      },
      {
        title: "Commissioning with sensors",
        body: "New and rehabilitated assets leave the field already streaming into Monitor.",
      },
      {
        title: "School WASH programmes",
        body: "Support Education WASH deployments such as SUBEB school sites.",
      },
      {
        title: "Local delivery capacity",
        body: "Backed by fabrication labs, rotary drilling and sensor manufacturing capacity in Nigeria.",
      },
    ],
    body: [
      "Geotek has installed over 1,000 water infrastructures across northern Nigeria with partners including the British Council’s #DestinationZero, the World Bank and state ministries.",
      "Field Water Systems keep exploration, construction and monitoring in one chain.",
    ],
  },
];

export type Application = {
  slug: string;
  title: string;
  summary: string;
  whyTitle: string;
  whyBody: string;
  parameters: string[];
  productSlugs: string[];
  imageTone: string;
};

export const applications: Application[] = [
  {
    slug: "groundwater-exploration",
    title: "Groundwater exploration",
    summary:
      "Survey intelligence that turns a VES/ERT field table into layers, yield class, and drill guidance, plus climate context and a written report.",
    whyTitle: "Why groundwater intelligence?",
    whyBody:
      "Communities depend on groundwater that is poorly mapped and increasingly stressed by drought and heat. Without timely hydro-climatic data, drilling fails and scarce reserves are put at risk.",
    parameters: [
      "Geoelectric layers",
      "Yield class",
      "Drill depth",
      "Climate context",
    ],
    productSlugs: ["aquifer-intelligence"],
    imageTone: "from-blue-950 to-indigo-800",
  },
  {
    slug: "infrastructure-monitoring",
    title: "Infrastructure monitoring",
    summary:
      "Keep boreholes, water kiosks and community systems online with sensor telemetry and predictive maintenance.",
    whyTitle: "Why continuous infrastructure monitoring?",
    whyBody:
      "Thirty to forty percent of community water infrastructures fail within a few years due to poor siting and lack of monitoring. Real-time telemetry lets crews act before outages and contamination spread.",
    parameters: ["Flow", "Pressure", "Pump current", "Quality proxies", "Uptime"],
    productSlugs: ["sensor-kits", "predictive-maintenance", "field-water-systems"],
    imageTone: "from-slate-800 to-teal-800",
  },
  {
    slug: "community-governance",
    title: "Community and governance",
    summary:
      "Put communities, technicians and water agencies in the same loop, with reports, alerts and dashboards for equitable, local ownership.",
    whyTitle: "Why community integration?",
    whyBody:
      "Donor-driven systems collapse when external support ends. Local committees, women and youth technicians, and formal MoUs with state agencies keep Geotek Monitor owned where water is used.",
    parameters: [
      "Community reports",
      "Technician tasks",
      "Committee oversight",
      "Agency dashboards",
    ],
    productSlugs: ["community-app", "field-water-systems"],
    imageTone: "from-sky-900 to-cyan-700",
  },
];

export const cases = [
  {
    slug: "nigerian-community-pilots",
    kind: "Pilots",
    place: "Nigeria",
    tag: "PILOTS · 776 FOUNDATION & SWAROVSKI",
    title: "Geotek Monitor pilots across vulnerable Nigerian communities",
    summary:
      "Since 2023, pilots across 50+ sites delivered improved access, 30%+ downtime reduction, early contamination detection and cost savings.",
    challenge:
      "Climate shocks and unmanaged boreholes left communities reacting only after wells failed or contamination spread.",
    solution:
      "Deployed Geotek Monitor with exploration analytics, sensor kits and community participation, backed by the 776 Foundation and Swarovski.",
    result:
      "Measurable reliability gains and a validated model ready to scale from dozens to hundreds of communities.",
    image: {
      src: "/media/applications/community/water-point-nigeria.jpg",
      alt: "Child drinking from a hand-pump borehole spout in rural Nigeria",
    },
  },
  {
    slug: "bbc-storyworks-documentary",
    kind: "Media",
    place: "Nigeria",
    tag: "MEDIA · BBC STORYWORKS",
    title: "Creatives for Our Future film by BBC StoryWorks",
    summary:
      "In ‘The Climate and Us’ for the Global Climate and Health Alliance, the Swarovski Foundation’s BBC StoryWorks film follows Joshua Ichor safeguarding water sources in Nigeria.",
    challenge:
      "Climate pressure on clean water access in Nigeria needed a clear public story linking health risk to local solutions already in the field.",
    solution:
      "A 6-minute BBC StoryWorks feature follows Creatives for Our Future alumnus Joshua Ichor as he develops Geotek Monitor and water kiosks, with mentor insights from Tosin Oshinowo.",
    result:
      "Geotek’s work reached a BBC.com hub of 31 climate-and-health stories spanning six continents.",
    documentaryHref: documentaryUrl,
    image: {
      src: "/media/cases/bbc-storyworks-01.jpg",
      alt: "Joshua Ichor and a teammate with a Geotek Borehole Monitor during BBC StoryWorks filming",
    },
    gallery: [
      {
        src: "/media/cases/bbc-storyworks-02.jpg",
        alt: "Installing a Geotek Borehole Monitor on a community water point",
      },
      {
        src: "/media/cases/bbc-storyworks-03.jpg",
        alt: "Community water use and daily life captured for the BBC StoryWorks film",
      },
      {
        src: "/media/cases/bbc-storyworks-04.jpg",
        alt: "Woman carrying water with a child on her back in a Nigerian community",
      },
    ],
  },
  {
    slug: "subeb-education-wash",
    kind: "Schools",
    place: "North-central Nigeria",
    tag: "SCHOOLS · SUBEB EDUCATION WASH",
    title: "Monitored water access for 20 schools",
    summary:
      "Deployments spanning north-central Nigeria include 20 schools under SUBEB’s Education WASH initiative.",
    challenge:
      "School WASH points lacked continuous monitoring, leaving students exposed to outages and quality risks.",
    solution:
      "Instrument school water systems and connect them to Geotek Monitor with local technician support.",
    result:
      "Schools join the same resilience network as community boreholes and kiosks, visible to agencies and partners.",
    image: {
      src: "/media/applications/infrastructure/assets/community-system.jpg",
      alt: "Children collecting water from a standpipe in a Nigerian city centre",
    },
  },
  {
    slug: "global-citizen-plateau",
    kind: "Recognition",
    place: "Plateau State",
    tag: "RECOGNITION · GLOBAL CITIZEN & PLATEAU STATE",
    title: "Waislitz Award 2025 and Plateau State endorsement",
    summary:
      "Geotek earned the 2025 Global Citizen Waislitz Award; Plateau State formally endorsed Geotek Monitor for statewide infrastructure resilience.",
    challenge:
      "State water agencies needed a trusted, locally proven system for reliability, contamination risk and drought/flood response.",
    solution:
      "Pilot delivery plus partnership with Plateau State government aligned Monitor with state water priorities.",
    result:
      "Award recognition, government endorsement, and a path to embed Monitor in day-to-day utility operations.",
    image: {
      src: "/media/cases/joshua-ichor-waislitz.jpg",
      alt: "Joshua Ichor, Founder and CEO of Geotek Water Solutions, 2025 Global Citizen Waislitz People’s Choice winner",
    },
  },
] as const;

export const about = {
  title: "About Geotek",
  eyebrow: "Geotek Water Solutions",
  lede: "Practical, research-driven technology for groundwater discovery, infrastructure monitoring, and climate-resilient water access across sub-Saharan Africa.",
  story: [
    "At Geotek, our mission is to develop practical and cutting-edge solutions to water shortage and to offer knowledge that supports groundwater management in sub-Saharan Africa. Water scarcity is a combined concern of climate stress, weak data, and systems that fail after they are built.",
    "We advance the sustainability of water use by encouraging ethical groundwater discovery and management, and by supporting local efforts to build resilience against the damaging effects of climate change.",
    "Geotek Water Solutions Ltd is a Nigeria-registered company based in Jos, Plateau State. Our tools enhance understanding of groundwater and help communities, crews, and agencies make better decisions in a region most threatened by water scarcity and freshwater depletion.",
    "Today that work runs through Geotek Monitor: survey intelligence, live telemetry, predictive alerts, and community ownership so every water point stays visible, predictable, and locally governed.",
  ],
  pillars: [
    {
      title: "Mission",
      body: "Founded by passionate builders, our integrated design comes from a research-driven approach. We turn field measurement into decisions communities and agencies can trust.",
    },
    {
      title: "Values",
      body: "Sub-Saharan Africa is among the regions most affected by water scarcity. Roughly one in three residents experience shortage. We build with equity, local ownership, and scientific rigor.",
    },
    {
      title: "Vision",
      body: "Groundwater aquifers, among the most significant freshwater sources, are stressed by rising drought. We work toward climate-resilient access that lasts beyond any single project cycle.",
    },
  ],
  why: {
    title: "Why Geotek",
    body: "We connect exploration, instrumentation, and governance in one chain. That means fewer dry wells from poor siting, earlier alerts before pumps fail, and community reports that reach technicians and agencies in the same loop.",
  },
  stats: [
    { value: "50+", label: "Monitored pilot sites" },
    { value: "$500k+", label: "Invested in field delivery" },
    { value: "1,000+", label: "Water infrastructures installed" },
    { value: "1M+", label: "People reached across operations" },
  ],
  founders: [
    {
      name: "Joshua Ichor",
      role: "Founder & CEO",
      image: {
        src: "/media/about/joshua-ichor.jpg",
        alt: "Joshua Ichor, Founder and CEO of Geotek Water Solutions",
      },
      bio: "Award-winning geologist and Global Citizen Waislitz 2025 People’s Choice winner. A 776 Fellow whose work spans Africa and Europe, Joshua leads Geotek’s mission to secure groundwater and keep community water systems online. Growing up with water insecurity shaped a company built to make aquifers and infrastructure visible, predictable, and locally owned.",
    },
    {
      name: "Steve Odinkaru",
      role: "Co-Founder & CTO",
      image: {
        src: "/media/about/steve-odinkaru.jpg",
        alt: "Steve Odinkaru, Co-Founder and CTO of Geotek Water Solutions",
      },
      bio: "Technologist and innovator who co-founded Geotek Water Solutions and leads product and systems engineering. Steve has driven IoT and AI monitoring for water quality and infrastructure, including work recognized through Swarovski Foundation and 776 Climate Fellowship support, and represents Geotek in global climate-resilience forums.",
    },
  ],
  team: [
    {
      name: "Nandom Mampak",
      role: "Hydrogeologist",
      bio: "Ensures scientific rigor in aquifer analysis.",
    },
    {
      name: "Grace Pam",
      role: "Hydrogeologist",
      bio: "Leading woman hydrogeologist promoting gender inclusion.",
    },
    {
      name: "Gabriel Daigbe",
      role: "Data scientist",
      bio: "Develops predictive AI models for Geotek Monitor.",
    },
    {
      name: "Anjorin Blessing",
      role: "CFO",
      bio: "Manages financial operations and grant compliance.",
    },
  ],
  partners: [
    "Klarna",
    "Milkywire",
    "776 Foundation",
    "Global Citizen",
    "UNDP",
    "UNICEF",
    "Swarovski",
    "BBC StoryWorks",
  ],
} as const;

export const monitorPage = {
  title: "Geotek Monitor",
  eyebrow: "Cloud platform",
  lede: "Full-chain water intelligence in one place.",
  intro:
    "Geotek Monitor is our AI-enabled water intelligence system. It combines hydro-climatic data, groundwater exploration analytics, infrastructure monitoring and community feedback so agencies and crews can see risk early and keep water points online.",
  features: [
    {
      title: "Live sites and alerts",
      body: "View monitored water points, uptime, contamination risk and high-stress alerts on a shared map and dashboard.",
    },
    {
      title: "Groundwater to infrastructure",
      body: "Connect aquifer sustainability insights with sensor telemetry from boreholes, kiosks and school systems.",
    },
    {
      title: "Community and agency views",
      body: "Community reports and technician tasks sit alongside ministry and partner dashboards.",
    },
  ],
  actions: [
    "Predictive fault alerts",
    "Quality and scarcity forecasts",
    "Technician work orders",
    "Open data APIs for partners",
  ],
} as const;

export const sensorsPage = {
  title: "Sensors",
  lede: "Parameters Geotek Monitor uses across exploration, infrastructure and community workflows.",
  parameters: [
    "Flow rate",
    "Pressure",
    "Pump current",
    "Turbidity",
    "pH",
    "Water-quality proxies",
    "Runtime / downtime",
    "Rainfall / soil moisture (satellite)",
    "Pump-test yield",
    "Groundwater anomaly proxies",
  ],
} as const;

export const graphGeneratorPage = {
  title: "Dashboards",
  lede: "Network resilience and decision-support views for communities, ministries and partners.",
  body: "Advance from site telemetry to a national decision-support portal, linking real-time water data with ministries, NGOs and UNICEF/UNDP WASH frameworks. Explore live coverage at dashboard.geotekwater.com.",
} as const;
