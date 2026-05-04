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
  status: "completed" | "under-construction";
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
  { id: "c1", name: "L&T Construction", total_projects: 120, incident_count: 0 },
  { id: "c2", name: "Afcons Infrastructure", total_projects: 85, incident_count: 2 },
  { id: "c3", name: "Dilip Buildcon", total_projects: 210, incident_count: 5 },
  { id: "c4", name: "HCC (Hindustan Construction Company)", total_projects: 95, incident_count: 3 },
  { id: "c5", name: "Gammon India", total_projects: 110, incident_count: 8 },
  { id: "c6", name: "SP Singla Constructions", total_projects: 45, incident_count: 4 },
  { id: "c7", name: "NHAI (Direct Oversight)", total_projects: 500, incident_count: 12 }
];

export const BRIDGES: Bridge[] = [
  // Maharashtra
  { id: "b1", name: "Atal Setu (MTHL)", type: "bridge", state: "Maharashtra", river: "Thane Creek", start_year: 2018, completion_year: 2024, planned_duration_months: 60, actual_duration_months: 70, estimated_cost_crore: 14712, actual_cost_crore: 17843, status: "completed", company_id: "c1", lat: 18.9950, lng: 72.9460, satellite_hint: "bridge ocean", real_image_hint: "atal setu aerial" },
  { id: "b2", name: "Bandra-Worli Sea Link", type: "bridge", state: "Maharashtra", river: "Mahim Bay", start_year: 2000, completion_year: 2009, planned_duration_months: 60, actual_duration_months: 108, estimated_cost_crore: 1306, actual_cost_crore: 1600, status: "completed", company_id: "c4", lat: 19.0360, lng: 72.8170, satellite_hint: "sea link", real_image_hint: "bandra worli sea link" },
  { id: "r1", name: "Samruddhi Mahamarg (Sec 1)", type: "road", state: "Maharashtra", start_year: 2019, completion_year: 2022, planned_duration_months: 36, actual_duration_months: 40, estimated_cost_crore: 5000, actual_cost_crore: 5500, status: "completed", company_id: "c3", lat: 19.8760, lng: 75.3430, lat_end: 20.1230, lng_end: 76.5430, satellite_hint: "expressway aerial", real_image_hint: "samruddhi mahamarg road" },
  { id: "r2", name: "Mumbai-Pune Expressway", type: "road", state: "Maharashtra", start_year: 1997, completion_year: 2002, planned_duration_months: 48, actual_duration_months: 60, estimated_cost_crore: 1600, actual_cost_crore: 2100, status: "completed", company_id: "c4", lat: 18.7500, lng: 73.3500, lat_end: 18.5200, lng_end: 73.8500, satellite_hint: "expressway mountain", real_image_hint: "mumbai pune expressway" },
  
  // Bihar
  { id: "b3", name: "Agwani-Sultanganj Bridge", type: "bridge", state: "Bihar", river: "Ganges", start_year: 2014, completion_year: 2023, planned_duration_months: 48, actual_duration_months: 108, estimated_cost_crore: 1710, actual_cost_crore: 1710, status: "completed", company_id: "c6", lat: 25.2440, lng: 86.7370, satellite_hint: "bridge river", real_image_hint: "collapsed bridge bihar" },
  { id: "b4", name: "Mahatma Gandhi Setu", type: "bridge", state: "Bihar", river: "Ganges", start_year: 1972, completion_year: 1982, planned_duration_months: 120, actual_duration_months: 120, estimated_cost_crore: 87, actual_cost_crore: 87, status: "completed", company_id: "c5", lat: 25.6110, lng: 85.2100, satellite_hint: "long bridge", real_image_hint: "mahatma gandhi setu patna" },
  { id: "b5", name: "Vikramshila Setu", type: "bridge", state: "Bihar", river: "Ganges", start_year: 1991, completion_year: 2001, planned_duration_months: 60, actual_duration_months: 120, estimated_cost_crore: 150, actual_cost_crore: 200, status: "completed", company_id: "c2", lat: 25.2650, lng: 87.0250, satellite_hint: "river bridge", real_image_hint: "vikramshila setu bhagalpur" },
  
  // Jammu & Kashmir
  { id: "b6", name: "Chenab Bridge", type: "bridge", state: "Jammu & Kashmir", river: "Chenab", start_year: 2004, completion_year: 2023, planned_duration_months: 120, actual_duration_months: 228, estimated_cost_crore: 512, actual_cost_crore: 1486, status: "completed", company_id: "c2", lat: 33.1500, lng: 74.8800, satellite_hint: "mountain river", real_image_hint: "chenab rail bridge" },
  { id: "b7", name: "Anji Khad Bridge", type: "bridge", state: "Jammu & Kashmir", river: "Anji Khad", start_year: 2017, completion_year: 2023, planned_duration_months: 48, actual_duration_months: 72, estimated_cost_crore: 450, actual_cost_crore: 600, status: "completed", company_id: "c4", lat: 33.0500, lng: 74.9500, satellite_hint: "cable bridge", real_image_hint: "anji khad cable bridge" },
  
  // Gujarat
  { id: "b8", name: "Sudama Setu", type: "bridge", state: "Gujarat", river: "Gomti", start_year: 2013, completion_year: 2016, planned_duration_months: 24, actual_duration_months: 36, estimated_cost_crore: 10, actual_cost_crore: 15, status: "completed", company_id: "c1", lat: 22.2380, lng: 68.9680, satellite_hint: "pedestrian bridge", real_image_hint: "sudama setu dwarka" },
  { id: "r3", name: "NE-1 (Ahm-Vad Expressway)", type: "road", state: "Gujarat", start_year: 2000, completion_year: 2004, planned_duration_months: 36, actual_duration_months: 48, estimated_cost_crore: 475, actual_cost_crore: 500, status: "completed", company_id: "c3", lat: 23.0225, lng: 72.5714, lat_end: 22.3072, lng_end: 73.1812, satellite_hint: "highway", real_image_hint: "ahmedabad vadodara expressway" },
  
  // Assam
  { id: "b9", name: "Dhola-Sadiya Bridge", type: "bridge", state: "Assam", river: "Lohit", start_year: 2011, completion_year: 2017, planned_duration_months: 60, actual_duration_months: 72, estimated_cost_crore: 876, actual_cost_crore: 950, status: "completed", company_id: "c2", lat: 27.7950, lng: 95.6850, satellite_hint: "long river bridge", real_image_hint: "dhola sadiya bridge assam" },
  { id: "b10", name: "Bogibeel Bridge", type: "bridge", state: "Assam", river: "Brahmaputra", start_year: 2002, completion_year: 2018, planned_duration_months: 72, actual_duration_months: 192, estimated_cost_crore: 1767, actual_cost_crore: 5900, status: "completed", company_id: "c4", lat: 27.4000, lng: 94.7500, satellite_hint: "rail road bridge", real_image_hint: "bogibeel bridge dibrugarh" },
  
  // West Bengal
  { id: "b11", name: "Howrah Bridge", type: "bridge", state: "West Bengal", river: "Hooghly", start_year: 1936, completion_year: 1943, planned_duration_months: 84, actual_duration_months: 84, estimated_cost_crore: 2.5, actual_cost_crore: 2.5, status: "completed", company_id: "c4", lat: 22.5850, lng: 88.3460, satellite_hint: "cantilever bridge", real_image_hint: "howrah bridge kolkata" },
  { id: "b12", name: "Vidyasagar Setu", type: "bridge", state: "West Bengal", river: "Hooghly", start_year: 1978, completion_year: 1992, planned_duration_months: 72, actual_duration_months: 168, estimated_cost_crore: 150, actual_cost_crore: 388, status: "completed", company_id: "c1", lat: 22.5580, lng: 88.3280, satellite_hint: "cable stayed bridge", real_image_hint: "vidyasagar setu kolkata" },
  
  // Uttar Pradesh
  { id: "r4", name: "Yamuna Expressway", type: "road", state: "Uttar Pradesh", start_year: 2007, completion_year: 2012, planned_duration_months: 60, actual_duration_months: 60, estimated_cost_crore: 12839, actual_cost_crore: 13300, status: "completed", company_id: "c3", lat: 28.5355, lng: 77.3910, lat_end: 27.1767, lng_end: 78.0081, satellite_hint: "expressway aerial", real_image_hint: "yamuna expressway highway" },
  { id: "r5", name: "Purvanchal Expressway", type: "road", state: "Uttar Pradesh", start_year: 2018, completion_year: 2021, planned_duration_months: 36, actual_duration_months: 40, estimated_cost_crore: 22494, actual_cost_crore: 22500, status: "completed", company_id: "c3", lat: 26.7606, lng: 80.9462, lat_end: 25.7500, lng_end: 83.5000, satellite_hint: "highway infrastructure", real_image_hint: "purvanchal expressway road" },
  { id: "r6", name: "Delhi-Meerut Expressway", type: "road", state: "Uttar Pradesh", start_year: 2015, completion_year: 2021, planned_duration_months: 30, actual_duration_months: 72, estimated_cost_crore: 8000, actual_cost_crore: 9500, status: "completed", company_id: "c1", lat: 28.6139, lng: 77.2090, lat_end: 28.9845, lng_end: 77.7064, satellite_hint: "urban highway", real_image_hint: "delhi meerut expressway" },
  
  // Additional projects to reach 30
  { id: "b18", name: "New Ganga Bridge", type: "bridge", state: "Bihar", river: "Ganges", start_year: 2016, completion_year: 2024, planned_duration_months: 48, actual_duration_months: 96, estimated_cost_crore: 5000, actual_cost_crore: 5000, status: "under-construction", company_id: "c2", lat: 25.5941, lng: 85.1376, satellite_hint: "huge river bridge", real_image_hint: "ganga bridge construction" },
  { id: "r11", name: "Agra-Lucknow Expressway", type: "road", state: "Uttar Pradesh", start_year: 2014, completion_year: 2016, planned_duration_months: 24, actual_duration_months: 24, estimated_cost_crore: 13200, actual_cost_crore: 13200, status: "completed", company_id: "c3", lat: 27.1767, lng: 78.0081, lat_end: 26.8467, lng_end: 80.9462, satellite_hint: "long expressway", real_image_hint: "agra lucknow expressway" },
  { id: "b19", name: "Narmada Bridge (Bharuch)", type: "bridge", state: "Gujarat", river: "Narmada", start_year: 2014, completion_year: 2017, planned_duration_months: 30, actual_duration_months: 34, estimated_cost_crore: 379, actual_cost_crore: 400, status: "completed", company_id: "c1", lat: 21.7051, lng: 72.9959, satellite_hint: "extra dosed bridge", real_image_hint: "narmada bridge bharuch" },
  { id: "r12", name: "NH-16 (Golden Quad East)", type: "road", state: "Odisha", start_year: 2002, completion_year: 2012, planned_duration_months: 120, actual_duration_months: 120, estimated_cost_crore: 8000, actual_cost_crore: 8000, status: "completed", company_id: "c7", lat: 20.2961, lng: 85.8245, lat_end: 17.6868, lng_end: 83.2185, satellite_hint: "coastal highway", real_image_hint: "nh16 odisha highway" },
  { id: "b20", name: "Mandovi Bridge (Atal Setu Goa)", type: "bridge", state: "Goa", river: "Mandovi", start_year: 2014, completion_year: 2019, planned_duration_months: 36, actual_duration_months: 60, estimated_cost_crore: 470, actual_cost_crore: 860, status: "completed", company_id: "c1", lat: 15.5000, lng: 73.8333, satellite_hint: "cable stayed bridge goa", real_image_hint: "atal setu goa mandovi" },
  { id: "r13", name: "Bundelkhand Expressway", type: "road", state: "Uttar Pradesh", start_year: 2020, completion_year: 2022, planned_duration_months: 36, actual_duration_months: 28, estimated_cost_crore: 14716, actual_cost_crore: 14716, status: "completed", company_id: "c3", lat: 25.2633, lng: 81.5647, lat_end: 26.7606, lng_end: 79.0222, satellite_hint: "new expressway", real_image_hint: "bundelkhand expressway" },
  { id: "b21", name: "Zuari Bridge", type: "bridge", state: "Goa", river: "Zuari", start_year: 2016, completion_year: 2022, planned_duration_months: 48, actual_duration_months: 72, estimated_cost_crore: 1400, actual_cost_crore: 2100, status: "completed", company_id: "c3", lat: 15.4136, lng: 73.9142, satellite_hint: "dual bridge", real_image_hint: "zuari bridge goa" },
  { id: "r14", name: "Lucknow-Outer Ring Road", type: "road", state: "Uttar Pradesh", start_year: 2016, completion_year: 2024, planned_duration_months: 48, actual_duration_months: 96, estimated_cost_crore: 5000, actual_cost_crore: 5500, status: "completed", company_id: "c7", lat: 26.8467, lng: 80.9462, lat_end: 26.9467, lng_end: 81.0462, satellite_hint: "ring road aerial", real_image_hint: "lucknow ring road" },
  { id: "b22", name: "Panipat Elevated Expressway", type: "road", state: "Haryana", start_year: 2005, completion_year: 2008, planned_duration_months: 30, actual_duration_months: 36, estimated_cost_crore: 325, actual_cost_crore: 410, status: "completed", company_id: "c1", lat: 29.3909, lng: 76.9635, lat_end: 29.4909, lng_end: 77.0635, satellite_hint: "elevated highway", real_image_hint: "panipat elevated road" },
  { id: "b23", name: "Chenab Bridge (Arch)", type: "bridge", state: "Jammu & Kashmir", river: "Chenab", start_year: 2004, completion_year: 2022, planned_duration_months: 120, actual_duration_months: 216, estimated_cost_crore: 1200, actual_cost_crore: 1486, status: "completed", company_id: "c2", lat: 33.1500, lng: 74.8800, satellite_hint: "high arch bridge", real_image_hint: "chenab arch bridge rail" },
  { id: "r15", name: "NH-4 (Mumbai-Bangalore)", type: "road", state: "Karnataka", start_year: 2001, completion_year: 2012, planned_duration_months: 120, actual_duration_months: 132, estimated_cost_crore: 15000, actual_cost_crore: 16500, status: "completed", company_id: "c7", lat: 15.3647, lng: 75.1240, lat_end: 12.9716, lng_end: 77.5946, satellite_hint: "national highway", real_image_hint: "nh4 mumbai bangalore road" },
  { id: "b24", name: "Pamban Rail Bridge", type: "bridge", state: "Tamil Nadu", river: "Palk Strait", start_year: 1911, completion_year: 1914, planned_duration_months: 36, actual_duration_months: 36, estimated_cost_crore: 0.2, actual_cost_crore: 0.2, status: "completed", company_id: "c2", lat: 9.2800, lng: 79.2100, satellite_hint: "historic rail bridge", real_image_hint: "pamban bridge rameswaram" }
];

export const INCIDENTS: Incident[] = [
  { id: "i1", bridge_id: "b3", type: "collapse", date: "2023-06-04", description: "Multiple spans of the under-construction bridge collapsed for the second time in 14 months.", severity: "high", source_url: "https://example.com/bihar-bridge-collapse", image_url: "https://picsum.photos/seed/collapse1/600/400" },
  { id: "i2", bridge_id: "r1", type: "deterioration", date: "2023-08-10", description: "Potholes and surface cracks reported within 6 months of inauguration.", severity: "medium", source_url: "https://example.com/samruddhi-damage", image_url: "https://picsum.photos/seed/pothole/600/400" },
  { id: "i3", bridge_id: "r10", type: "damage", date: "2023-05-15", description: "Waterlogging issues on expressway during first monsoon.", severity: "medium", source_url: "https://example.com/mysuru-expressway-drainage", image_url: "https://picsum.photos/seed/waterlog/600/400" },
  { id: "i4", bridge_id: "b4", type: "deterioration", date: "2021-02-10", description: "Structural deterioration reported in some segments requiring immediate repairs.", severity: "high", source_url: "https://example.com/mg-setu-damage", image_url: "https://picsum.photos/seed/deterioration/600/400" }
];

export const SOURCES: Source[] = [
  { id: "s1", bridge_id: "b1", source_url: "https://mmrda.maharashtra.gov.in/mthl", source_type: "government", verified: true },
  { id: "s2", bridge_id: "b3", source_url: "https://state.bihar.gov.in/prdbihar", source_type: "government", verified: true },
  { id: "s3", bridge_id: "r10", source_url: "https://nhai.gov.in/project-info", source_type: "government", verified: true }
];
