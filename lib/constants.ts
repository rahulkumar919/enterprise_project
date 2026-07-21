import type {
  NavLink,
  ValueProp,
  ProcessStep,
  Stat,
  Testimonial,
  TrustLogo,
} from "./types";

// ─── Navigation (matches reference site sections) ──────────────
export const NAV_LINKS: NavLink[] = [
  { label: "Home",          href: "#hero" },
  { label: "Stats",         href: "#stats" },
  { label: "Clients",       href: "#clients" },
  { label: "Our Edge",      href: "#accredian-edge" },
  { label: "CAT",           href: "#cat" },
  { label: "How It Works",  href: "#how-it-works" },
  { label: "FAQs",          href: "#faqs" },
  { label: "Testimonials",  href: "#testimonials" },
];

// ─── Client Logos ─────────────────────────────────────────────
export const CLIENT_LOGOS: TrustLogo[] = [
  { label: "Reliance", placeholder: true },
  { label: "HCL",      placeholder: true },
  { label: "IBM",      placeholder: true },
  { label: "CRIF",     placeholder: true },
  { label: "ADP",      placeholder: true },
  { label: "Bayer",    placeholder: true },
  { label: "Infosys",  placeholder: true },
  { label: "TCS",      placeholder: true },
];

// ─── Trust Logos (marquee) ─────────────────────────────────────
export const TRUST_LOGOS: TrustLogo[] = [
  { label: "Reliance", placeholder: true },
  { label: "HCL",      placeholder: true },
  { label: "IBM",      placeholder: true },
  { label: "CRIF",     placeholder: true },
  { label: "ADP",      placeholder: true },
  { label: "Bayer",    placeholder: true },
  { label: "Infosys",  placeholder: true },
  { label: "TCS",      placeholder: true },
];

// ─── Track Record Stats (3-col like reference) ────────────────
export const STATS: Stat[] = [
  { value: "10K+",  label: "Professionals Trained For Exceptional Career Success",      note: "placeholder data" },
  { value: "200+",  label: "Sessions Delivered With Unmatched Learning Excellence",    note: "placeholder data" },
  { value: "5K+",   label: "Active Learners Engaged In Dynamic Courses",               note: "placeholder data" },
];

// ─── Accredian Edge Features ──────────────────────────────────
export const EDGE_FEATURES = [
  {
    icon: "💡",
    title: "Tailored Solutions",
    description: "Programs customized to your organization's goals and challenges.",
  },
  {
    icon: "🔬",
    title: "Innovative Framework",
    description: "Proprietary methods for impactful, application-driven results.",
  },
  {
    icon: "📚",
    title: "Diverse Offerings",
    description: "Courses across industries, skill levels, and emerging fields.",
  },
  {
    icon: "🚚",
    title: "Flexible Delivery",
    description: "Online and offline options tailored to your needs.",
  },
  {
    icon: "🤝",
    title: "Expert Mentors",
    description: "Industry practitioners who bring real-world experience to every session.",
  },
  {
    icon: "📊",
    title: "Measurable Impact",
    description: "Real-time analytics and ROI dashboards for leadership visibility.",
  },
  {
    icon: "🏅",
    title: "Certifications",
    description: "Globally recognised credentials that boost learner confidence and careers.",
  },
  {
    icon: "🔄",
    title: "Continuous Learning",
    description: "Adaptive pathways that evolve with your team's growth and business needs.",
  },
];

// ─── CAT Framework ────────────────────────────────────────────
export const CAT_STEPS = [
  {
    letter: "C",
    title: "Concept",
    description: "Foundational knowledge for deep subject understanding.",
    icon: "📖",
    color: "#2060f0",
  },
  {
    letter: "A",
    title: "Application",
    description: "Practical implementation through real-world scenarios.",
    icon: "⚙️",
    color: "#0891b2",
  },
  {
    letter: "T",
    title: "Tools",
    description: "Resources and techniques for effective skill mastery.",
    icon: "🛠️",
    color: "#7c3aed",
  },
];

// ─── FAQs ─────────────────────────────────────────────────────
export const FAQS = [
  {
    question: "What types of organizations do you work with?",
    answer:
      "We partner with mid-market to enterprise organizations across technology, financial services, retail, healthcare, and manufacturing sectors. Our programs are designed to scale from 50 to 5,000+ learners.",
  },
  {
    question: "How long does it take to launch a learning program?",
    answer:
      "A typical program goes from discovery call to first cohort launch in 4–6 weeks. We've also run accelerated timelines of 2 weeks for organizations with urgent upskilling needs.",
  },
  {
    question: "Can programs be customized to our internal processes and tools?",
    answer:
      "Yes — customization is a core part of our offering. Our curriculum architects map content to your specific workflows, internal tools, tech stack, and role expectations before building anything.",
  },
  {
    question: "How do you measure the ROI of a learning program?",
    answer:
      "We track completion rates, skill assessments, manager-rated performance improvements, and time-to-productivity for new hires. All data is visible in your real-time analytics dashboard.",
  },
  {
    question: "Do you offer both online and in-person delivery?",
    answer:
      "We offer fully online cohort-based programs, hybrid formats with in-person workshops, and self-paced tracks. The right format depends on your team's geography and learning culture.",
  },
  {
    question: "What certifications do learners receive?",
    answer:
      "Completions come with verifiable digital certificates that learners can share on LinkedIn and professional profiles. Enterprise clients can also co-brand certificates with their company logo.",
  },
];

// ─── Value Propositions ───────────────────────────────────────
export const VALUE_PROPS: ValueProp[] = [
  {
    icon: "🎯",
    title: "Curated, Role-Ready Curriculum",
    description:
      "Every program is built around what your teams actually need to do — not generic content dumped into a library. We map skills to job outcomes from day one.",
  },
  {
    icon: "🧑‍🏫",
    title: "Live Mentorship from Practitioners",
    description:
      "Your learners connect with working professionals — not just instructors. Real feedback, real scenarios, real growth that sticks beyond the course completion.",
  },
  {
    icon: "📊",
    title: "Real-Time Analytics Dashboard",
    description:
      "See exactly where your teams are in their learning journey. Track completion, engagement, and skill acquisition — per cohort, per department, or org-wide.",
  },
  {
    icon: "🧩",
    title: "Custom Program Design",
    description:
      "We don't hand you a catalogue. Our learning architects work with you to design programs that match your internal workflows, tools, and strategic goals.",
  },
  {
    icon: "🏅",
    title: "Verifiable Credentials",
    description:
      "Completions come with industry-recognised certifications that learners can add to their profiles — giving your L&D investments a visible, shareable impact.",
  },
  {
    icon: "🤖",
    title: "Adaptive Learning Paths",
    description:
      "The platform adjusts pacing and content recommendations based on each learner's progress — so fast movers aren't slowed down and those who need more time get it.",
  },
];

// ─── Process Steps ────────────────────────────────────────────
export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: "Discovery Call",
    description:
      "We spend time understanding your team's current skill gaps, existing tools, and business goals before recommending anything.",
  },
  {
    step: 2,
    title: "Custom Program Design",
    description:
      "Our curriculum team builds a learning roadmap tailored to your org — mapped to real roles and measurable outcomes.",
  },
  {
    step: 3,
    title: "Team Onboarding",
    description:
      "We handle the setup. Your learners join a structured cohort experience with live sessions, async content, and mentor access.",
  },
  {
    step: 4,
    title: "Analytics & Ongoing Reviews",
    description:
      "Your L&D lead gets a live dashboard. We schedule monthly check-ins to review progress and refine the program as you scale.",
  },
];

// ─── Testimonials ─────────────────────────────────────────────
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "We've tried off-the-shelf LMS platforms before. The difference here is that the curriculum actually reflected what our engineers work on every day. Completion rates went from 40% to 88% in one quarter.",
    name: "Priya S.",
    title: "Head of Learning & Development",
    company: "Mid-size Tech Company",
    initials: "PS",
  },
  {
    quote:
      "The real-time dashboard changed how our leadership thinks about L&D. For the first time, we could tie learning investment to measurable skill improvement — not just seat time.",
    name: "James R.",
    title: "VP of People & Culture",
    company: "Financial Services Firm",
    initials: "JR",
  },
  {
    quote:
      "What stood out was the mentorship layer. Our managers could ask real questions to practitioners who'd solved the same problems. That's not something you get with recorded video content alone.",
    name: "Anika T.",
    title: "Chief Human Resources Officer",
    company: "Retail & E-Commerce Group",
    initials: "AT",
  },
];

// ─── Team Size Options ────────────────────────────────────────
export const TEAM_SIZES = ["1–10", "11–50", "51–200", "201–500", "500+"] as const;
