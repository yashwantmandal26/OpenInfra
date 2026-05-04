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
  { id: "c2", name: "Afcons Infrastructure", total_projects: 92, incident_count: 2 },
  { id: "c3", name: "Dilip Buildcon", total_projects: 225, incident_count: 7 },
  { id: "c4", name: "HCC (Hindustan Construction Company)", total_projects: 110, incident_count: 4 },
  { id: "c5", name: "Gammon India", total_projects: 130, incident_count: 9 },
  { id: "c6", name: "SP Singla Constructions", total_projects: 48, incident_count: 5 },
  { id: "c7", name: "NHAI (Direct Oversight)", total_projects: 600, incident_count: 15 },
  { id: "c8", name: "KNR Constructions", total_projects: 85, incident_count: 1 },
  { id: "c9", name: "IRB Infrastructure", total_projects: 120, incident_count: 3 },
  { id: "c10", name: "GR Infraprojects", total_projects: 95, incident_count: 2 },
  { id: "c11", name: "J Kumar Infraprojects", total_projects: 70, incident_count: 1 }
];

export const BRIDGES: Bridge[] = [
  // High Profile Stable Projects
  { id: "b1", name: "Atal Setu (MTHL)", type: "bridge", state: "Maharashtra", river: "Thane Creek", start_year: 2018, completion_year: 2024, planned_duration_months: 60, actual_duration_months: 70, estimated_cost_crore: 14712, actual_cost_crore: 17843, status: "completed", company_id: "c1", lat: 18.9950, lng: 72.9460, satellite_hint: "mthl bridge", real_image_hint: "atal setu bridge" },
  { id: "b2", name: "Bandra-Worli Sea Link", type: "bridge", state: "Maharashtra", river: "Mahim Bay", start_year: 2000, completion_year: 2009, planned_duration_months: 60, actual_duration_months: 108, estimated_cost_crore: 1306, actual_cost_crore: 1600, status: "completed", company_id: "c4", lat: 19.0360, lng: 72.8170, satellite_hint: "sea link mumbai", real_image_hint: "bandra worli sea link" },
  { id: "b6", name: "Chenab Rail Bridge", type: "bridge", state: "Jammu & Kashmir", river: "Chenab", start_year: 2004, completion_year: 2023, planned_duration_months: 120, actual_duration_months: 228, estimated_cost_crore: 512, actual_cost_crore: 1486, status: "completed", company_id: "c2", lat: 33.1500, lng: 74.8800, satellite_hint: "chenab arch bridge", real_image_hint: "chenab bridge kashmir" },
  
  // High Profile Failures / Compromised Projects
  { id: "b3", name: "Agwani-Sultanganj Bridge", type: "bridge", state: "Bihar", river: "Ganges", start_year: 2014, completion_year: 2024, planned_duration_months: 48, actual_duration_months: 120, estimated_cost_crore: 1710, actual_cost_crore: 1710, status: "compromised", company_id: "c6", lat: 25.2440, lng: 86.7370, satellite_hint: "bridge gap bihar", real_image_hint: "collapsed bridge bihar" },
  { id: "b4", name: "Mahatma Gandhi Setu", type: "bridge", state: "Bihar", river: "Ganges", start_year: 1972, completion_year: 1982, planned_duration_months: 120, actual_duration_months: 120, estimated_cost_crore: 87, actual_cost_crore: 87, status: "completed", company_id: "c5", lat: 25.6110, lng: 85.2100, satellite_hint: "patna ganges bridge", real_image_hint: "mg setu patna" },
  { id: "b25", name: "Siwan-Saran Bridge", type: "bridge", state: "Bihar", river: "Gandak", start_year: 2021, completion_year: 2024, planned_duration_months: 24, actual_duration_months: 36, estimated_cost_crore: 5, actual_cost_crore: 5, status: "compromised", company_id: "c7", lat: 26.2196, lng: 84.3567, satellite_hint: "collapsed canal bridge", real_image_hint: "broken bridge bihar" },
  
  // Roads / Expressways
  { id: "r1", name: "Samruddhi Mahamarg (Sec 1)", type: "road", state: "Maharashtra", start_year: 2019, completion_year: 2022, planned_duration_months: 36, actual_duration_months: 40, estimated_cost_crore: 5000, actual_cost_crore: 5500, status: "completed", company_id: "c3", lat: 19.8760, lng: 75.3430, lat_end: 20.1230, lng_end: 76.5430, satellite_hint: "maharashtra expressway", real_image_hint: "samruddhi highway" },
  { id: "r4", name: "Yamuna Expressway", type: "road", state: "Uttar Pradesh", start_year: 2007, completion_year: 2012, planned_duration_months: 60, actual_duration_months: 60, estimated_cost_crore: 12839, actual_cost_crore: 13300, status: "completed", company_id: "c3", lat: 28.5355, lng: 77.3910, lat_end: 27.1767, lng_end: 78.0081, satellite_hint: "agra delhi highway", real_image_hint: "yamuna expressway" },
  { id: "r10", name: "Bengaluru-Mysuru Expressway", type: "road", state: "Karnataka", start_year: 2019, completion_year: 2023, planned_duration_months: 36, actual_duration_months: 48, estimated_cost_crore: 8480, actual_cost_crore: 9000, status: "completed", company_id: "c3", lat: 12.9716, lng: 77.5946, lat_end: 12.2958, lng_end: 76.6394, satellite_hint: "karnataka expressway", real_image_hint: "bengaluru mysuru road" },

  // Signature Projects
  { id: "b11", name: "Howrah Bridge", type: "bridge", state: "West Bengal", river: "Hooghly", start_year: 1936, completion_year: 1943, planned_duration_months: 84, actual_duration_months: 84, estimated_cost_crore: 2.5, actual_cost_crore: 2.5, status: "completed", company_id: "c4", lat: 22.5850, lng: 88.3460, satellite_hint: "kolkata cantilever bridge", real_image_hint: "howrah bridge" },
  { id: "b26", name: "Signature Bridge (Delhi)", type: "bridge", state: "Delhi", river: "Yamuna", start_year: 2004, completion_year: 2018, planned_duration_months: 48, actual_duration_months: 168, estimated_cost_crore: 464, actual_cost_crore: 1518, status: "completed", company_id: "c1", lat: 28.7180, lng: 77.2340, satellite_hint: "signature bridge yamuna", real_image_hint: "signature bridge delhi" },
  { id: "b24", name: "Pamban Rail Bridge", type: "bridge", state: "Tamil Nadu", river: "Palk Strait", start_year: 1911, completion_year: 1914, planned_duration_months: 36, actual_duration_months: 36, estimated_cost_crore: 0.2, actual_cost_crore: 0.2, status: "completed", company_id: "c2", lat: 9.2800, lng: 79.2100, satellite_hint: "rameswaram sea bridge", real_image_hint: "pamban bridge" },
  
  // More Projects to reach 40+
  { id: "b9", name: "Dhola-Sadiya Bridge", type: "bridge", state: "Assam", river: "Lohit", start_year: 2011, completion_year: 2017, planned_duration_months: 60, actual_duration_months: 72, estimated_cost_crore: 876, actual_cost_crore: 950, status: "completed", company_id: "c2", lat: 27.7950, lng: 95.6850, satellite_hint: "longest river bridge", real_image_hint: "bhupen hazarika setu" },
  { id: "b10", name: "Bogibeel Bridge", type: "bridge", state: "Assam", river: "Brahmaputra", start_year: 2002, completion_year: 2018, planned_duration_months: 72, actual_duration_months: 192, estimated_cost_crore: 1767, actual_cost_crore: 5900, status: "completed", company_id: "c4", lat: 27.4000, lng: 94.7500, satellite_hint: "rail road assam", real_image_hint: "bogibeel bridge" },
  { id: "r20", name: "Bundelkhand Expressway", type: "road", state: "Uttar Pradesh", start_year: 2020, completion_year: 2022, planned_duration_months: 36, actual_duration_months: 28, estimated_cost_crore: 14716, actual_cost_crore: 14716, status: "completed", company_id: "c3", lat: 25.2633, lng: 81.5647, lat_end: 26.7606, lng_end: 79.0222, satellite_hint: "etawah chitrakoot highway", real_image_hint: "bundelkhand road" },
  { id: "b30", name: "Agra Fort Pontoon Bridge", type: "bridge", state: "Uttar Pradesh", river: "Yamuna", start_year: 2020, completion_year: 2021, planned_duration_months: 6, actual_duration_months: 12, estimated_cost_crore: 10, actual_cost_crore: 12, status: "compromised", company_id: "c7", lat: 27.1767, lng: 78.0081, satellite_hint: "yamuna pontoon", real_image_hint: "temporary bridge yamuna" },
  { id: "r30", name: "Delhi-Meerut Expressway", type: "road", state: "Uttar Pradesh", start_year: 2015, completion_year: 2021, planned_duration_months: 30, actual_duration_months: 72, estimated_cost_crore: 8000, actual_cost_crore: 9500, status: "completed", company_id: "c1", lat: 28.6139, lng: 77.2090, lat_end: 28.9845, lng_end: 77.7064, satellite_hint: "urban highway delhi", real_image_hint: "delhi meerut highway" },
  { id: "b31", name: "Zuari Bridge", type: "bridge", state: "Goa", river: "Zuari", start_year: 2016, completion_year: 2022, planned_duration_months: 48, actual_duration_months: 72, estimated_cost_crore: 1400, actual_cost_crore: 2100, status: "completed", company_id: "c3", lat: 15.4136, lng: 73.9142, satellite_hint: "goa cable stayed", real_image_hint: "zuari bridge" },
  { id: "b32", name: "Mandovi Bridge (Atal Setu)", type: "bridge", state: "Goa", river: "Mandovi", start_year: 2014, completion_year: 2019, planned_duration_months: 36, actual_duration_months: 60, estimated_cost_crore: 470, actual_cost_crore: 860, status: "completed", company_id: "c1", lat: 15.5000, lng: 73.8333, satellite_hint: "panjim bridge", real_image_hint: "atal setu goa" },
  { id: "r31", name: "Mumbai-Pune Expressway", type: "road", state: "Maharashtra", start_year: 1997, completion_year: 2002, planned_duration_months: 48, actual_duration_months: 60, estimated_cost_crore: 1600, actual_cost_crore: 2100, status: "completed", company_id: "c4", lat: 18.7500, lng: 73.3500, lat_end: 18.5200, lng_end: 73.8500, satellite_hint: "mumbai pune highway", real_image_hint: "mumbai pune road" },
  { id: "r32", name: "Purvanchal Expressway", type: "road", state: "Uttar Pradesh", start_year: 2018, completion_year: 2021, planned_duration_months: 36, actual_duration_months: 40, estimated_cost_crore: 22494, actual_cost_crore: 22500, status: "completed", company_id: "c3", lat: 26.7606, lng: 80.9462, lat_end: 25.7500, lng_end: 83.5000, satellite_hint: "lucknow gazipur road", real_image_hint: "purvanchal road" },
  { id: "b33", name: "Sudama Setu", type: "bridge", state: "Gujarat", river: "Gomti", start_year: 2013, completion_year: 2016, planned_duration_months: 24, actual_duration_months: 36, estimated_cost_crore: 10, actual_cost_crore: 15, status: "completed", company_id: "c1", lat: 22.2380, lng: 68.9680, satellite_hint: "dwarka suspension", real_image_hint: "sudama setu" },
  { id: "b34", name: "Vikramshila Setu", type: "bridge", state: "Bihar", river: "Ganges", start_year: 1991, completion_year: 2001, planned_duration_months: 60, actual_duration_months: 120, estimated_cost_crore: 150, actual_cost_crore: 200, status: "completed", company_id: "c2", lat: 25.2650, lng: 87.0250, satellite_hint: "bhagalpur bridge", real_image_hint: "vikramshila setu" },
  { id: "r33", name: "Ahmedabad-Vadodara Expressway", type: "road", state: "Gujarat", start_year: 2000, completion_year: 2004, planned_duration_months: 36, actual_duration_months: 48, estimated_cost_crore: 475, actual_cost_crore: 500, status: "completed", company_id: "c3", lat: 23.0225, lng: 72.5714, lat_end: 22.3072, lng_end: 73.1812, satellite_hint: "ne1 highway", real_image_hint: "ahmedabad vadodara road" },
  { id: "b35", name: "Narmada Bridge (Bharuch)", type: "bridge", state: "Gujarat", river: "Narmada", start_year: 2014, completion_year: 2017, planned_duration_months: 30, actual_duration_months: 34, estimated_cost_crore: 379, actual_cost_crore: 400, status: "completed", company_id: "c1", lat: 21.7051, lng: 72.9959, satellite_hint: "bharuch narmada bridge", real_image_hint: "narmada bridge" },
  { id: "b36", name: "Jubilee Bridge", type: "bridge", state: "West Bengal", river: "Hooghly", start_year: 1882, completion_year: 1887, planned_duration_months: 60, actual_duration_months: 60, estimated_cost_crore: 0.1, actual_cost_crore: 0.1, status: "completed", company_id: "c4", lat: 22.9300, lng: 88.4000, satellite_hint: "historic hooghly bridge", real_image_hint: "jubilee bridge" },
  { id: "r34", name: "Agra-Lucknow Expressway", type: "road", state: "Uttar Pradesh", start_year: 2014, completion_year: 2016, planned_duration_months: 24, actual_duration_months: 24, estimated_cost_crore: 13200, actual_cost_crore: 13200, status: "completed", company_id: "c3", lat: 27.1767, lng: 78.0081, lat_end: 26.8467, lng_end: 80.9462, satellite_hint: "agra lucknow highspeed", real_image_hint: "agra lucknow road" },
  { id: "b37", name: "Vidyasagar Setu", type: "bridge", state: "West Bengal", river: "Hooghly", start_year: 1978, completion_year: 1992, planned_duration_months: 72, actual_duration_months: 168, estimated_cost_crore: 150, actual_cost_crore: 388, status: "completed", company_id: "c1", lat: 22.5580, lng: 88.3280, satellite_hint: "second hooghly bridge", real_image_hint: "vidyasagar setu" },
  { id: "b38", name: "Godavari Arch Bridge", type: "bridge", state: "Andhra Pradesh", river: "Godavari", start_year: 1991, completion_year: 1997, planned_duration_months: 60, actual_duration_months: 72, estimated_cost_crore: 100, actual_cost_crore: 120, status: "completed", company_id: "c4", lat: 17.0000, lng: 81.7800, satellite_hint: "rajahmundry bridge", real_image_hint: "godavari bridge" },
  { id: "b39", name: "Digha-Sonpur Bridge", type: "bridge", state: "Bihar", river: "Ganges", start_year: 2003, completion_year: 2016, planned_duration_months: 60, actual_duration_months: 156, estimated_cost_crore: 600, actual_cost_crore: 1570, status: "completed", company_id: "c2", lat: 25.6433, lng: 85.1100, satellite_hint: "jp setu patna", real_image_hint: "digha sonpur bridge" },

  // New Projects for New Companies
  { id: "r40", name: "Hubli-Dharwad Bypass", type: "road", state: "Karnataka", start_year: 2020, completion_year: 2024, planned_duration_months: 36, actual_duration_months: 48, estimated_cost_crore: 1200, actual_cost_crore: 1400, status: "completed", company_id: "c9", lat: 15.3647, lng: 75.1240, lat_end: 15.4589, lng_end: 75.0078, satellite_hint: "karnataka bypass road", real_image_hint: "hubli dharwad highway" },
  { id: "r41", name: "Hyderabad ORR (Sec 3)", type: "road", state: "Telangana", start_year: 2012, completion_year: 2018, planned_duration_months: 60, actual_duration_months: 72, estimated_cost_crore: 2500, actual_cost_crore: 2800, status: "completed", company_id: "c8", lat: 17.3850, lng: 78.4867, lat_end: 17.5000, lng_end: 78.6000, satellite_hint: "hyderabad ring road", real_image_hint: "outer ring road hyderabad" },
  { id: "b40", name: "Majerhat Bridge (New)", type: "bridge", state: "West Bengal", start_year: 2018, completion_year: 2020, planned_duration_months: 24, actual_duration_months: 26, estimated_cost_crore: 200, actual_cost_crore: 215, status: "completed", company_id: "c11", lat: 22.5200, lng: 88.3200, satellite_hint: "kolkata cable bridge", real_image_hint: "majerhat bridge" },
  { id: "r42", name: "Dwaraka Expressway (Pkg 4)", type: "road", state: "Haryana", start_year: 2019, completion_year: 2024, planned_duration_months: 48, actual_duration_months: 60, estimated_cost_crore: 3500, actual_cost_crore: 4000, status: "completed", company_id: "c1", lat: 28.4595, lng: 77.0266, lat_end: 28.5500, lng_end: 77.1000, satellite_hint: "gurgaon expressway", real_image_hint: "dwarka expressway" }
];

export const INCIDENTS: Incident[] = [
  { id: "i1", bridge_id: "b3", type: "collapse", date: "2023-06-04", description: "Multiple spans of the under-construction bridge collapsed into the Ganges for the second time in 14 months.", severity: "high", source_url: "https://example.com/bihar-bridge-collapse-news", image_url: "https://picsum.photos/seed/bihar-collapse/600/400" },
  { id: "i5", bridge_id: "b25", type: "collapse", date: "2024-06-22", description: "Small bridge over Gandak canal collapsed within few months of partial opening.", severity: "high", source_url: "https://example.com/siwan-bridge-news", image_url: "https://picsum.photos/seed/siwan-broken/600/400" },
  { id: "i2", bridge_id: "r1", type: "deterioration", date: "2023-08-10", description: "Surface cracks and potholes reported on the newly inaugurated expressway near Nagpur.", severity: "medium", source_url: "https://example.com/samruddhi-damage", image_url: "https://picsum.photos/seed/highway-crack/600/400" },
  { id: "i3", bridge_id: "r10", type: "damage", date: "2023-05-15", description: "Severe waterlogging on the Bengaluru-Mysuru expressway causing traffic halts.", severity: "medium", source_url: "https://example.com/mysuru-rain-damage", image_url: "https://picsum.photos/seed/waterlog/600/400" },
  { id: "i4", bridge_id: "b4", type: "deterioration", date: "2021-02-10", description: "Old structural pillars showing signs of rust and concrete erosion; ongoing repairs active.", severity: "high", source_url: "https://example.com/mg-setu-repairs", image_url: "https://picsum.photos/seed/mgsetu-damage/600/400" },
  { id: "i6", bridge_id: "b30", type: "closure", date: "2023-07-20", description: "Pontoon bridge dismantled during high monsoon water levels; deemed unsafe for transit.", severity: "medium", source_url: "https://example.com/agra-pontoon-closure", image_url: "https://picsum.photos/seed/pontoon-closed/600/400" }
];

export const SOURCES: Source[] = [
  { id: "s1", bridge_id: "b1", source_url: "https://mmrda.maharashtra.gov.in/mthl", source_type: "government", verified: true },
  { id: "s2", bridge_id: "b3", source_url: "https://state.bihar.gov.in/prdbihar", source_type: "government", verified: true },
  { id: "s3", bridge_id: "r10", source_url: "https://nhai.gov.in/project-info", source_type: "government", verified: true }
];