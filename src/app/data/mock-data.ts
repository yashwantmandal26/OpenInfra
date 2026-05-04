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
  status: "completed" | "under-construction" | "compromised";
  company_id: string;
  lat: number;
  lng: number;
  lat_end?: number;
  lng_end?: number;
  satellite_hint: string;
  real_image_hint: string;
}

export interface Source {
  id: string;
  bridge_id: string;
  source_url: string;
  source_type: "government" | "news";
  verified: boolean;
}

export const COMPANIES: Company[] = [
  { id: "c1", name: "L&T Construction", total_projects: 145, incident_count: 0 },
  { id: "c2", name: "Afcons Infrastructure", total_projects: 92, incident_count: 1 },
  { id: "c3", name: "Dilip Buildcon", total_projects: 225, incident_count: 4 },
  { id: "c4", name: "HCC (Hindustan Construction Company)", total_projects: 110, incident_count: 3 },
  { id: "c5", name: "Gammon India", total_projects: 130, incident_count: 6 },
  { id: "c6", name: "SP Singla Constructions", total_projects: 48, incident_count: 3 },
  { id: "c7", name: "NHAI / State PWD", total_projects: 800, incident_count: 22 },
  { id: "c8", name: "KNR Constructions", total_projects: 85, incident_count: 1 },
  { id: "c9", name: "IRB Infrastructure", total_projects: 120, incident_count: 2 },
  { id: "c10", name: "GR Infraprojects", total_projects: 95, incident_count: 1 },
  { id: "c11", name: "J Kumar Infraprojects", total_projects: 70, incident_count: 1 }
];

export const BRIDGES: Bridge[] = [
  // MAHARASHTRA
  { id: "b1", name: "Atal Setu (MTHL)", type: "bridge", state: "Maharashtra", river: "Thane Creek", start_year: 2018, completion_year: 2024, planned_duration_months: 60, actual_duration_months: 70, estimated_cost_crore: 14712, actual_cost_crore: 17843, status: "completed", company_id: "c1", lat: 18.9950, lng: 72.9460, satellite_hint: "mthl bridge mumbai", real_image_hint: "atal setu bridge" },
  { id: "b2", name: "Bandra-Worli Sea Link", type: "bridge", state: "Maharashtra", river: "Mahim Bay", start_year: 2000, completion_year: 2009, planned_duration_months: 60, actual_duration_months: 108, estimated_cost_crore: 1306, actual_cost_crore: 1600, status: "completed", company_id: "c4", lat: 19.0360, lng: 72.8170, satellite_hint: "sea link mumbai satellite", real_image_hint: "bandra worli sea link" },
  { id: "r1", name: "Samruddhi Mahamarg (Ph-1)", type: "road", state: "Maharashtra", start_year: 2019, completion_year: 2022, planned_duration_months: 36, actual_duration_months: 42, estimated_cost_crore: 55335, actual_cost_crore: 58000, status: "completed", company_id: "c3", lat: 21.1458, lng: 79.0882, lat_end: 19.8760, lng_end: 75.3430, satellite_hint: "samruddhi highway nagpur", real_image_hint: "samruddhi expressway" },
  
  // JAMMU & KASHMIR
  { id: "b6", name: "Chenab Rail Bridge", type: "bridge", state: "Jammu & Kashmir", river: "Chenab", start_year: 2004, completion_year: 2023, planned_duration_months: 120, actual_duration_months: 228, estimated_cost_crore: 512, actual_cost_crore: 1486, status: "completed", company_id: "c2", lat: 33.1500, lng: 74.8800, satellite_hint: "chenab arch bridge kashmir", real_image_hint: "chenab railway bridge" },
  
  // BIHAR - HIGH INCIDENT ZONE
  { id: "b3", name: "Agwani-Sultanganj Bridge", type: "bridge", state: "Bihar", river: "Ganges", start_year: 2014, completion_year: 2024, planned_duration_months: 48, actual_duration_months: 120, estimated_cost_crore: 1710, actual_cost_crore: 1710, status: "compromised", company_id: "c6", lat: 25.2440, lng: 86.7370, satellite_hint: "collapsed bridge sultanganj", real_image_hint: "bihar bridge collapse" },
  { id: "b25", name: "Araria Canal Bridge", type: "bridge", state: "Bihar", river: "Bakra", start_year: 2021, completion_year: 2024, planned_duration_months: 24, actual_duration_months: 36, estimated_cost_crore: 12, actual_cost_crore: 12, status: "compromised", company_id: "c7", lat: 26.3121, lng: 87.4623, satellite_hint: "broken bridge canal bihar", real_image_hint: "araria bridge collapse" },
  { id: "b4", name: "Mahatma Gandhi Setu", type: "bridge", state: "Bihar", river: "Ganges", start_year: 1972, completion_year: 1982, planned_duration_months: 120, actual_duration_months: 120, estimated_cost_crore: 87, actual_cost_crore: 87, status: "completed", company_id: "c5", lat: 25.6110, lng: 85.2100, satellite_hint: "patna ganges bridge", real_image_hint: "mg setu bridge" },

  // DELHI
  { id: "b26", name: "Signature Bridge", type: "bridge", state: "Delhi", river: "Yamuna", start_year: 2004, completion_year: 2018, planned_duration_months: 48, actual_duration_months: 168, estimated_cost_crore: 464, actual_cost_crore: 1518, status: "completed", company_id: "c1", lat: 28.7180, lng: 77.2340, satellite_hint: "signature bridge delhi view", real_image_hint: "signature bridge delhi" },
  
  // UTTAR PRADESH
  { id: "r4", name: "Yamuna Expressway", type: "road", state: "Uttar Pradesh", start_year: 2007, completion_year: 2012, planned_duration_months: 60, actual_duration_months: 60, estimated_cost_crore: 12839, actual_cost_crore: 13300, status: "completed", company_id: "c3", lat: 28.5355, lng: 77.3910, lat_end: 27.1767, lng_end: 78.0081, satellite_hint: "yamuna expressway satellite", real_image_hint: "yamuna highway" },
  { id: "r32", name: "Purvanchal Expressway", type: "road", state: "Uttar Pradesh", start_year: 2018, completion_year: 2021, planned_duration_months: 36, actual_duration_months: 40, estimated_cost_crore: 22494, actual_cost_crore: 22500, status: "completed", company_id: "c3", lat: 26.8467, lng: 80.9462, lat_end: 25.5800, lng_end: 83.5800, satellite_hint: "purvanchal expressway lucknow", real_image_hint: "purvanchal road" },
  { id: "r20", name: "Bundelkhand Expressway", type: "road", state: "Uttar Pradesh", start_year: 2020, completion_year: 2022, planned_duration_months: 36, actual_duration_months: 28, estimated_cost_crore: 14716, actual_cost_crore: 14716, status: "completed", company_id: "c3", lat: 25.1700, lng: 81.1800, lat_end: 26.7300, lng_end: 79.2300, satellite_hint: "bundelkhand road chitrakoot", real_image_hint: "bundelkhand highway" },

  // WEST BENGAL
  { id: "b11", name: "Howrah Bridge", type: "bridge", state: "West Bengal", river: "Hooghly", start_year: 1936, completion_year: 1943, planned_duration_months: 84, actual_duration_months: 84, estimated_cost_crore: 2.5, actual_cost_crore: 2.5, status: "completed", company_id: "c4", lat: 22.5850, lng: 88.3460, satellite_hint: "howrah bridge kolkata", real_image_hint: "howrah bridge landmark" },
  { id: "b37", name: "Vidyasagar Setu", type: "bridge", state: "West Bengal", river: "Hooghly", start_year: 1978, completion_year: 1992, planned_duration_months: 72, actual_duration_months: 168, estimated_cost_crore: 150, actual_cost_crore: 388, status: "completed", company_id: "c1", lat: 22.5580, lng: 88.3280, satellite_hint: "second hooghly bridge", real_image_hint: "vidyasagar setu bridge" },

  // TAMIL NADU
  { id: "b24", name: "Pamban Rail Bridge", type: "bridge", state: "Tamil Nadu", river: "Palk Strait", start_year: 1911, completion_year: 1914, planned_duration_months: 36, actual_duration_months: 36, estimated_cost_crore: 0.2, actual_cost_crore: 0.2, status: "completed", company_id: "c2", lat: 9.2800, lng: 79.2100, satellite_hint: "pamban bridge sea view", real_image_hint: "pamban bridge rail" },
  
  // GUJARAT
  { id: "b33", name: "Sudama Setu", type: "bridge", state: "Gujarat", river: "Gomti", start_year: 2013, completion_year: 2016, planned_duration_months: 24, actual_duration_months: 36, estimated_cost_crore: 10, actual_cost_crore: 15, status: "completed", company_id: "c1", lat: 22.2380, lng: 68.9680, satellite_hint: "dwarka suspension bridge", real_image_hint: "sudama setu dwarka" },
  { id: "r33", name: "Ahmedabad-Vadodara Exp.", type: "road", state: "Gujarat", start_year: 2000, completion_year: 2004, planned_duration_months: 36, actual_duration_months: 48, estimated_cost_crore: 475, actual_cost_crore: 500, status: "completed", company_id: "c3", lat: 23.0225, lng: 72.5714, lat_end: 22.3072, lng_end: 73.1812, satellite_hint: "ahmedabad expressway ne1", real_image_hint: "ahmedabad vadodara road" },

  // ASSAM
  { id: "b10", name: "Bogibeel Bridge", type: "bridge", state: "Assam", river: "Brahmaputra", start_year: 2002, completion_year: 2018, planned_duration_months: 72, actual_duration_months: 192, estimated_cost_crore: 1767, actual_cost_crore: 5900, status: "completed", company_id: "c4", lat: 27.4000, lng: 94.7500, satellite_hint: "bogibeel bridge assam", real_image_hint: "bogibeel bridge" },
  { id: "b9", name: "Dhola-Sadiya Bridge", type: "bridge", state: "Assam", river: "Lohit", start_year: 2011, completion_year: 2017, planned_duration_months: 60, actual_duration_months: 72, estimated_cost_crore: 876, actual_cost_crore: 950, status: "completed", company_id: "c2", lat: 27.7950, lng: 95.6850, satellite_hint: "dhola sadiya bridge assam", real_image_hint: "dhola sadiya bridge" },

  // GOA
  { id: "b31", name: "Zuari Bridge", type: "bridge", state: "Goa", river: "Zuari", start_year: 2016, completion_year: 2022, planned_duration_months: 48, actual_duration_months: 72, estimated_cost_crore: 1400, actual_cost_crore: 2100, status: "completed", company_id: "c3", lat: 15.4136, lng: 73.9142, satellite_hint: "zuari bridge goa satellite", real_image_hint: "zuari bridge new" },

  // KARNATAKA
  { id: "r10", name: "Bengaluru-Mysuru Exp.", type: "road", state: "Karnataka", start_year: 2019, completion_year: 2023, planned_duration_months: 36, actual_duration_months: 48, estimated_cost_crore: 8480, actual_cost_crore: 9000, status: "completed", company_id: "c3", lat: 12.9716, lng: 77.5946, lat_end: 12.2958, lng_end: 76.6394, satellite_hint: "bengaluru mysuru road view", real_image_hint: "bengaluru mysuru expressway" },
  { id: "r40", name: "Hubli-Dharwad Bypass", type: "road", state: "Karnataka", start_year: 2020, completion_year: 2024, planned_duration_months: 36, actual_duration_months: 48, estimated_cost_crore: 1200, actual_cost_crore: 1400, status: "completed", company_id: "c9", lat: 15.3647, lng: 75.1240, lat_end: 15.4589, lng_end: 75.0078, satellite_hint: "hubli dharwad road", real_image_hint: "hubli bypass road" },

  // TELANGANA
  { id: "r41", name: "Hyderabad ORR (Ph-3)", type: "road", state: "Telangana", start_year: 2012, completion_year: 2018, planned_duration_months: 60, actual_duration_months: 72, estimated_cost_crore: 2500, actual_cost_crore: 2800, status: "completed", company_id: "c8", lat: 17.3850, lng: 78.4867, lat_end: 17.5000, lng_end: 78.6000, satellite_hint: "hyderabad ring road", real_image_hint: "outer ring road hyderabad" }
];

export const INCIDENTS: Incident[] = [
  { id: "i1", bridge_id: "b3", type: "collapse", date: "2023-06-04", description: "Massive collapse of multiple spans into the Ganges during construction. Major safety violation identified.", severity: "high", source_url: "https://www.ndtv.com/india-news/under-construction-bridge-collapses-in-bihars-bhagalpur-second-time-in-over-a-year-4092606", image_url: "https://picsum.photos/seed/bihar-collapse/600/400" },
  { id: "i5", bridge_id: "b25", type: "collapse", date: "2024-06-18", description: "Structural failure during monsoon onset. Bridge over Bakra river collapsed before inauguration.", severity: "high", source_url: "https://www.thehindu.com/news/national/bihar/under-construction-bridge-collapses-in-bihars-araria/article68303038.ece", image_url: "https://picsum.photos/seed/araria-broken/600/400" },
  { id: "i2", bridge_id: "r1", type: "deterioration", date: "2023-08-10", description: "Reports of surface cracks and early signs of settlement in the newly opened phase.", severity: "medium", source_url: "https://timesofindia.indiatimes.com/city/nagpur/cracks-on-samruddhi-mahamarg/articleshow/10100000.cms", image_url: "https://picsum.photos/seed/highway-crack/600/400" },
  { id: "i3", bridge_id: "r10", type: "damage", date: "2023-05-15", description: "Severe waterlogging and drainage issues reported near Ramanagara section during first rains.", severity: "medium", source_url: "https://www.deccanherald.com/india/karnataka/bengaluru-mysuru-expressway-flooded-again-1200000.html", image_url: "https://picsum.photos/seed/waterlog/600/400" },
  { id: "i4", bridge_id: "b4", type: "deterioration", date: "2021-02-10", description: "Older structure showing concrete spalling and reinforcement corrosion. Required major overhaul.", severity: "high", source_url: "https://www.patnabihar.com/mg-setu-repair-update", image_url: "https://picsum.photos/seed/mgsetu-damage/600/400" }
];

export const SOURCES: Source[] = [
  { id: "s1", bridge_id: "b1", source_url: "https://mmrda.maharashtra.gov.in/mthl", source_type: "government", verified: true },
  { id: "s2", bridge_id: "b3", source_url: "https://state.bihar.gov.in/prdbihar", source_type: "government", verified: true },
  { id: "s3", bridge_id: "r10", source_url: "https://nhai.gov.in/project-info", source_type: "government", verified: true }
];
