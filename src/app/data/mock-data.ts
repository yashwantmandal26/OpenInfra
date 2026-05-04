
export interface Company {
  id: string;
  name: string;
  total_projects: number;
  incident_count: number;
}

export interface Incident {
  id: string;
  bridge_id: string;
  type: "collapse" | "damage" | "closure";
  date: string;
  description: string;
  severity: "low" | "medium" | "high";
  source_url: string;
}

export interface Bridge {
  id: string;
  name: string;
  state: string;
  river: string;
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
    id: "b2",
    name: "Chenab Bridge",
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
    id: "b3",
    name: "Bandra-Worli Sea Link",
    state: "Maharashtra",
    river: "Mahim Bay",
    start_year: 2000,
    completion_year: 2009,
    planned_duration_months: 60,
    actual_duration_months: 108,
    estimated_cost_crore: 660,
    actual_cost_crore: 1600,
    status: "completed",
    company_id: "c4"
  },
  {
    id: "b4",
    name: "Bogibeel Bridge",
    state: "Assam",
    river: "Brahmaputra",
    start_year: 2002,
    completion_year: 2018,
    planned_duration_months: 72,
    actual_duration_months: 192,
    estimated_cost_crore: 1767,
    actual_cost_crore: 5900,
    status: "completed",
    company_id: "c4"
  },
  {
    id: "b5",
    name: "Dhola-Sadiya Bridge",
    state: "Assam",
    river: "Lohit",
    start_year: 2011,
    completion_year: 2017,
    planned_duration_months: 60,
    actual_duration_months: 72,
    estimated_cost_crore: 876,
    actual_cost_crore: 950,
    status: "completed",
    company_id: "c3"
  },
  {
    id: "b6",
    name: "Mahatma Gandhi Setu (Redevelopment)",
    state: "Bihar",
    river: "Ganga",
    start_year: 2017,
    completion_year: 2022,
    planned_duration_months: 42,
    actual_duration_months: 60,
    estimated_cost_crore: 1742,
    actual_cost_crore: 1900,
    status: "completed",
    company_id: "c2"
  },
  {
    id: "b7",
    name: "Vidyasagar Setu",
    state: "West Bengal",
    river: "Hooghly",
    start_year: 1978,
    completion_year: 1992,
    planned_duration_months: 84,
    actual_duration_months: 168,
    estimated_cost_crore: 6.8,
    actual_cost_crore: 388,
    status: "completed",
    company_id: "c5"
  },
  {
    id: "b8",
    name: "Pamban Bridge (Vertical Lift)",
    state: "Tamil Nadu",
    river: "Palk Strait",
    start_year: 2019,
    completion_year: 2024,
    planned_duration_months: 24,
    actual_duration_months: 60,
    estimated_cost_crore: 250,
    actual_cost_crore: 535,
    status: "completed",
    company_id: "c2"
  },
  {
    id: "b9",
    name: "Narmada Bridge (3rd Bridge)",
    state: "Gujarat",
    river: "Narmada",
    start_year: 2014,
    completion_year: 2017,
    planned_duration_months: 36,
    actual_duration_months: 34,
    estimated_cost_crore: 379,
    actual_cost_crore: 379,
    status: "completed",
    company_id: "c1"
  },
  {
    id: "b10",
    name: "Zuari Bridge (New)",
    state: "Goa",
    river: "Zuari",
    start_year: 2016,
    completion_year: 2023,
    planned_duration_months: 48,
    actual_duration_months: 84,
    estimated_cost_crore: 1430,
    actual_cost_crore: 1430,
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
    id: "i2",
    bridge_id: "b6",
    type: "closure",
    date: "2020-05-15",
    description: "Temporary closure for span replacement works during redevelopment.",
    severity: "medium",
    source_url: "https://example.com/news/mg-setu-closure"
  }
];

export const SOURCES: Source[] = [
  { id: "s1", bridge_id: "b1", source_url: "https://mmrda.maharashtra.gov.in/mthl", source_type: "government", verified: true },
  { id: "s2", bridge_id: "b2", source_url: "https://nr.indianrailways.gov.in/", source_type: "government", verified: true },
  { id: "s3", bridge_id: "b3", source_url: "https://msrdc.in/ProjectDetails.aspx?ID=3", source_type: "government", verified: true }
];
