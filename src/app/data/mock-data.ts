export interface Company {
  id: string;
  name: string;
  total_projects: number;
  incident_count: number;
}

export interface Incident {
  id: string;
  bridge_id: string;
  type: "collapse" | "damage" | "closure" | "deterioration";
  date: string;
  description: string;
  severity: "low" | "medium" | "high";
  source_url: string;
}

export interface Bridge {
  id: string;
  name: string;
  type: "bridge" | "road";
  state: string;
  river?: string;
  start_year: number;
  completion_year: number;
  planned_duration_months: number;
  actual_duration_months: number;
  estimated_cost_crore: number;
  actual_cost_crore: number;
  status: "completed";
  company_id: string;
}

export interface Source {
  id: string;
  bridge_id: string;
  source_url: string;
  source_type: "government" | "news";
  verified: boolean;
}

export const COMPANIES: Company[] = [
  { id: "c1", name: "L&T Construction", total_projects: 45, incident_count: 0 },
  { id: "c2", name: "Afcons Infrastructure", total_projects: 22, incident_count: 1 },
  { id: "c3", name: "Dilip Buildcon", total_projects: 30, incident_count: 2 },
  { id: "c4", name: "HCC (Hindustan Construction Company)", total_projects: 28, incident_count: 1 },
  { id: "c5", name: "Gammon India", total_projects: 35, incident_count: 3 }
];

export const BRIDGES: Bridge[] = [
  {
    id: "b1",
    name: "Atal Setu (MTHL)",
    type: "bridge",
    state: "Maharashtra",
    river: "Thane Creek",
    start_year: 2018,
    completion_year: 2024,
    planned_duration_months: 60,
    actual_duration_months: 70,
    estimated_cost_crore: 14712,
    actual_cost_crore: 17843,
    status: "completed",
    company_id: "c1"
  },
  {
    id: "r1",
    name: "Samruddhi Mahamarg (Section 1)",
    type: "road",
    state: "Maharashtra",
    start_year: 2019,
    completion_year: 2022,
    planned_duration_months: 36,
    actual_duration_months: 40,
    estimated_cost_crore: 5000,
    actual_cost_crore: 5500,
    status: "completed",
    company_id: "c3"
  },
  {
    id: "b2",
    name: "Chenab Bridge",
    type: "bridge",
    state: "Jammu & Kashmir",
    river: "Chenab",
    start_year: 2004,
    completion_year: 2023,
    planned_duration_months: 120,
    actual_duration_months: 228,
    estimated_cost_crore: 512,
    actual_cost_crore: 1486,
    status: "completed",
    company_id: "c2"
  },
  {
    id: "r2",
    name: "Purvanchal Expressway",
    type: "road",
    state: "Uttar Pradesh",
    start_year: 2018,
    completion_year: 2021,
    planned_duration_months: 36,
    actual_duration_months: 42,
    estimated_cost_crore: 22494,
    actual_cost_crore: 22494,
    status: "completed",
    company_id: "c3"
  }
];

export const INCIDENTS: Incident[] = [
  {
    id: "i1",
    bridge_id: "b7",
    type: "damage",
    date: "2018-06-20",
    description: "Suspension cable maintenance issues reported after heavy usage.",
    severity: "low",
    source_url: "https://example.com/news/vidyasagar-setu-repair"
  },
  {
    id: "i3",
    bridge_id: "r1",
    type: "deterioration",
    date: "2023-08-10",
    description: "Potholes and surface deterioration reported within first year of operation on Section 1.",
    severity: "medium",
    source_url: "https://example.com/news/samruddhi-deterioration"
  }
];

export const SOURCES: Source[] = [
  { id: "s1", bridge_id: "b1", source_url: "https://mmrda.maharashtra.gov.in/mthl", source_type: "government", verified: true }
];
