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
  image_url?: string;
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
  lat: number;
  lng: number;
  satellite_hint: string;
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
  { id: "c5", name: "Gammon India", total_projects: 35, incident_count: 3 },
  { id: "c6", name: "SP Singla Constructions", total_projects: 15, incident_count: 2 }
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
    company_id: "c1",
    lat: 18.9950,
    lng: 72.9460,
    satellite_hint: "bridge ocean"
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
    company_id: "c2",
    lat: 33.1500,
    lng: 74.8800,
    satellite_hint: "mountain river"
  },
  {
    id: "b3",
    name: "Agwani-Sultanganj Bridge",
    type: "bridge",
    state: "Bihar",
    river: "Ganges",
    start_year: 2014,
    completion_year: 2023,
    planned_duration_months: 48,
    actual_duration_months: 108,
    estimated_cost_crore: 1710,
    actual_cost_crore: 1710,
    status: "completed",
    company_id: "c6",
    lat: 25.2440,
    lng: 86.7370,
    satellite_hint: "bridge river"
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
    company_id: "c3",
    lat: 19.8760,
    lng: 75.3430,
    satellite_hint: "expressway aerial"
  },
  {
    id: "b4",
    name: "Bandra-Worli Sea Link",
    type: "bridge",
    state: "Maharashtra",
    river: "Mahim Bay",
    start_year: 2000,
    completion_year: 2009,
    planned_duration_months: 60,
    actual_duration_months: 108,
    estimated_cost_crore: 1306,
    actual_cost_crore: 1600,
    status: "completed",
    company_id: "c4",
    lat: 19.0360,
    lng: 72.8170,
    satellite_hint: "sea link"
  }
];

export const INCIDENTS: Incident[] = [
  {
    id: "i1",
    bridge_id: "b3",
    type: "collapse",
    date: "2023-06-04",
    description: "Multiple spans of the under-construction bridge collapsed for the second time in 14 months.",
    severity: "high",
    source_url: "https://example.com/bihar-bridge-collapse",
    image_url: "https://picsum.photos/seed/collapse1/600/400"
  },
  {
    id: "i3",
    bridge_id: "r1",
    type: "deterioration",
    date: "2023-08-10",
    description: "Potholes and surface cracks reported within 6 months of inauguration.",
    severity: "medium",
    source_url: "https://example.com/samruddhi-damage",
    image_url: "https://picsum.photos/seed/pothole/600/400"
  }
];

export const SOURCES: Source[] = [
  { id: "s1", bridge_id: "b1", source_url: "https://mmrda.maharashtra.gov.in/mthl", source_type: "government", verified: true },
  { id: "s2", bridge_id: "b3", source_url: "https://state.bihar.gov.in/prdbihar", source_type: "government", verified: true }
];
