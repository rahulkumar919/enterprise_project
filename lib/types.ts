// ─── Types ────────────────────────────────────────────────────
export interface NavLink {
  label: string;
  href: string;
}

export interface ValueProp {
  icon: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
  note?: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  company: string;
  initials: string;
}

export interface TrustLogo {
  label: string;
  placeholder: boolean;
}

export interface LeadFormData {
  name: string;
  email: string;
  company: string;
  teamSize: string;
  message: string;
}
