export interface Company {
  id: string;
  name: string;
  total_projects: number;
  incident_count: number;
  founded?: number;
  founder?: string;
  ceo?: string;
  headquarters?: string;
  description?: string;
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

export const COMPANIES: Company[] = [
  { 
    id: "c1", 
    name: "L&T Construction", 
    total_projects: 145, 
    incident_count: 0,
    founded: 1938,
    founder: "Henning Holck-Larsen & Søren Kristian Toubro",
    ceo: "S. N. Subrahmanyan",
    headquarters: "Mumbai, Maharashtra",
    description: "India's largest technology, engineering, construction, and manufacturing conglomerate with a global presence."
  },
  { 
    id: "c2", 
    name: "Afcons Infrastructure", 
    total_projects: 92, 
    incident_count: 1,
    founded: 1959,
    founder: "Rodio Foundation Engineering & Hazarat & Co",
    ceo: "S. Paramasivan (MD)",
    headquarters: "Mumbai, Maharashtra",
    description: "Part of the Shapoorji Pallonji Group, specializing in extreme engineering and marine infrastructure."
  },
  { 
    id: "c3", 
    name: "Dilip Buildcon", 
    total_projects: 225, 
    incident_count: 4,
    founded: 1987,
    founder: "Dilip Suryavanshi",
    ceo: "Dilip Suryavanshi",
    headquarters: "Bhopal, Madhya Pradesh",
    description: "A leading full-service EPC player in India with a strong focus on high-speed road development."
  },
  { 
    id: "c4", 
    name: "HCC (Hindustan Construction Company)", 
    total_projects: 110, 
    incident_count: 3,
    founded: 1926,
    founder: "Seth Walchand Hirachand",
    ceo: "Arjun Dhawan (Exec VC)",
    headquarters: "Mumbai, Maharashtra",
    description: "Legacy infrastructure giant responsible for building India's most complex hydro and nuclear plants."
  },
  { 
    id: "c5", 
    name: "Gammon India", 
    total_projects: 130, 
    incident_count: 6,
    founded: 1922,
    founder: "John C. Gammon",
    ceo: "Abhijit Rajan (Chairman)",
    headquarters: "Mumbai, Maharashtra",
    description: "One of the oldest civil engineering firms in India, known for major bridge and cooling tower projects."
  },
  { 
    id: "c6", 
    name: "SP Singla Constructions", 
    total_projects: 48, 
    incident_count: 3,
    founded: 1996,
    founder: "Sat Paul Singla",
    ceo: "Prem Lata (Director)",
    headquarters: "Panchkula, Haryana",
    description: "Specialized bridge construction firm with a focus on cable-stayed and extradosed structures."
  },
  { id: "c7", name: "NHAI / State PWD", total_projects: 800, incident_count: 22 },
  { 
    id: "c8", 
    name: "KNR Constructions", 
    total_projects: 85, 
    incident_count: 1,
    founded: 1995,
    founder: "K. Narasimha Reddy",
    ceo: "K. Narasimha Reddy",
    headquarters: "Hyderabad, Telangana",
    description: "Infrastructure development firm specializing in roads, highways, and irrigation projects."
  },
  { 
    id: "c9", 
    name: "IRB Infrastructure", 
    total_projects: 120, 
    incident_count: 2,
    founded: 1998,
    founder: "Virendra D. Mhaiskar",
    ceo: "Virendra D. Mhaiskar",
    headquarters: "Mumbai, Maharashtra",
    description: "Pioneers in the BOT (Build-Operate-Transfer) space in India's road and highway sector."
  },
  { 
    id: "c10", 
    name: "GR Infraprojects", 
    total_projects: 95, 
    incident_count: 1,
    founded: 1995,
    founder: "Gumani Ram Agarwal",
    ceo: "Vinod Kumar Agarwal",
    headquarters: "Udaipur, Rajasthan",
    description: "Fast-growing EPC company with an integrated model for road and highway development."
  },
  { 
    id: "c11", 
    name: "J Kumar Infraprojects", 
    total_projects: 70, 
    incident_count: 1,
    founded: 1980,
    founder: "Jagdishkumar M. Gupta",
    ceo: "Kamal J. Gupta (MD)",
    headquarters: "Mumbai, Maharashtra",
    description: "Key player in urban infrastructure, particularly metros, flyovers, and skywalks in metropolitan cities."
  },
  { 
    id: "c12", 
    name: "IVRCL", 
    total_projects: 85, 
    incident_count: 4,
    founded: 1987,
    founder: "E. Sudhir Reddy",
    ceo: "E. Sudhir Reddy",
    headquarters: "Hyderabad, Telangana",
    description: "Infrastructure firm that was a major player in water and transport before facing financial restructuring."
  }
];

export const BRIDGES: Bridge[] = [
  // MAHARASHTRA
  { id: "b1", name: "Atal Setu (MTHL)", type: "bridge", state: "Maharashtra", river: "Thane Creek", start_year: 2018, completion_year: 2024, planned_duration_months: 60, actual_duration_months: 70, estimated_cost_crore: 14712, actual_cost_crore: 17843, status: "completed", company_id: "c1", lat: 18.9950, lng: 72.9460, satellite_hint: "mthl bridge mumbai", real_image_hint: "atal setu bridge" },
  { id: "b2", name: "Bandra-Worli Sea Link", type: "bridge", state: "Maharashtra", river: "Mahim Bay", start_year: 2000, completion_year: 2009, planned_duration_months: 60, actual_duration_months: 108, estimated_cost_crore: 1306, actual_cost_crore: 1600, status: "completed", company_id: "c4", lat: 19.0360, lng: 72.8170, satellite_hint: "sea link mumbai satellite", real_image_hint: "bandra worli sea link" },
  { id: "b49", name: "Mahad Savitri Bridge", type: "bridge", state: "Maharashtra", river: "Savitri", start_year: 1940, completion_year: 1941, planned_duration_months: 12, actual_duration_months: 12, estimated_cost_crore: 0.1, actual_cost_crore: 0.1, status: "compromised", company_id: "c7", lat: 18.0820, lng: 73.4180, satellite_hint: "mahad bridge collapse", real_image_hint: "mahad bridge" },
  { id: "r1", name: "Samruddhi Mahamarg (Ph-1)", type: "road", state: "Maharashtra", start_year: 2019, completion_year: 2022, planned_duration_months: 36, actual_duration_months: 42, estimated_cost_crore: 55335, actual_cost_crore: 58000, status: "completed", company_id: "c3", lat: 21.1458, lng: 79.0882, lat_end: 19.8760, lng_end: 75.3430, satellite_hint: "samruddhi highway nagpur", real_image_hint: "samruddhi expressway" },
  { id: "r51", name: "Mumbai Coastal Road", type: "road", state: "Maharashtra", start_year: 2018, completion_year: 2024, planned_duration_months: 48, actual_duration_months: 72, estimated_cost_crore: 12000, actual_cost_crore: 14000, status: "completed", company_id: "c11", lat: 18.9600, lng: 72.8000, lat_end: 19.0500, lng_end: 72.8200, satellite_hint: "mumbai coastal road", real_image_hint: "mumbai highway" },
  
  // JAMMU & KASHMIR
  { id: "b6", name: "Chenab Rail Bridge", type: "bridge", state: "Jammu & Kashmir", river: "Chenab", start_year: 2004, completion_year: 2023, planned_duration_months: 120, actual_duration_months: 228, estimated_cost_crore: 512, actual_cost_crore: 1486, status: "completed", company_id: "c2", lat: 33.1500, lng: 74.8800, satellite_hint: "chenab arch bridge kashmir", real_image_hint: "chenab railway bridge" },
  { id: "r44", name: "Chenani-Nashri Tunnel", type: "road", state: "Jammu & Kashmir", start_year: 2011, completion_year: 2017, planned_duration_months: 60, actual_duration_months: 72, estimated_cost_crore: 2519, actual_cost_crore: 3720, status: "completed", company_id: "c2", lat: 33.0500, lng: 75.2800, satellite_hint: "syama prasad mookerjee tunnel", real_image_hint: "chenani nashri tunnel" },
  
  // BIHAR
  { id: "b3", name: "Agwani-Sultanganj Bridge", type: "bridge", state: "Bihar", river: "Ganges", start_year: 2014, completion_year: 2024, planned_duration_months: 48, actual_duration_months: 120, estimated_cost_crore: 1710, actual_cost_crore: 1710, status: "compromised", company_id: "c6", lat: 25.2440, lng: 86.7370, satellite_hint: "collapsed bridge sultanganj", real_image_hint: "bihar bridge collapse" },
  { id: "b25", name: "Araria Canal Bridge", type: "bridge", state: "Bihar", river: "Bakra", start_year: 2021, completion_year: 2024, planned_duration_months: 24, actual_duration_months: 36, estimated_cost_crore: 12, actual_cost_crore: 12, status: "compromised", company_id: "c7", lat: 26.3121, lng: 87.4623, satellite_hint: "broken bridge canal bihar", real_image_hint: "araria bridge collapse" },
  { id: "b4", name: "Mahatma Gandhi Setu", type: "bridge", state: "Bihar", river: "Ganges", start_year: 1972, completion_year: 1982, planned_duration_months: 120, actual_duration_months: 120, estimated_cost_crore: 87, actual_cost_crore: 87, status: "completed", company_id: "c5", lat: 25.6110, lng: 85.2100, satellite_hint: "patna ganges bridge", real_image_hint: "mg setu bridge" },
  { id: "b15", name: "Vikramshila Setu", type: "bridge", state: "Bihar", river: "Ganges", start_year: 1991, completion_year: 2001, planned_duration_months: 96, actual_duration_months: 120, estimated_cost_crore: 160, actual_cost_crore: 160, status: "completed", company_id: "c7", lat: 25.2700, lng: 87.0200, satellite_hint: "bhagalpur ganges bridge", real_image_hint: "vikramshila bridge" },

  // WEST BENGAL
  { id: "b46", name: "Vivekananda Road Flyover", type: "bridge", state: "West Bengal", start_year: 2009, completion_year: 2016, planned_duration_months: 36, actual_duration_months: 84, estimated_cost_crore: 164, actual_cost_crore: 164, status: "compromised", company_id: "c12", lat: 22.5830, lng: 88.3580, satellite_hint: "kolkata flyover collapse", real_image_hint: "kolkata flyover" },
  { id: "b47", name: "Majerhat Bridge", type: "bridge", state: "West Bengal", river: "Tolly Nullah", start_year: 1960, completion_year: 1965, planned_duration_months: 60, actual_duration_months: 60, estimated_cost_crore: 10, actual_cost_crore: 10, status: "compromised", company_id: "c7", lat: 22.5200, lng: 88.3240, satellite_hint: "majerhat bridge kolkata", real_image_hint: "majerhat bridge" },
  { id: "b11", name: "Howrah Bridge", type: "bridge", state: "West Bengal", river: "Hooghly", start_year: 1936, completion_year: 1943, planned_duration_months: 84, actual_duration_months: 84, estimated_cost_crore: 2.5, actual_cost_crore: 2.5, status: "completed", company_id: "c4", lat: 22.5850, lng: 88.3460, satellite_hint: "howrah bridge kolkata", real_image_hint: "howrah bridge landmark" },
  { id: "b37", name: "Vidyasagar Setu", type: "bridge", state: "West Bengal", river: "Hooghly", start_year: 1978, completion_year: 1992, planned_duration_months: 72, actual_duration_months: 168, estimated_cost_crore: 150, actual_cost_crore: 388, status: "completed", company_id: "c1", lat: 22.5580, lng: 88.3280, satellite_hint: "second hooghly bridge", real_image_hint: "vidyasagar setu bridge" },

  // DELHI
  { id: "b26", name: "Signature Bridge", type: "bridge", state: "Delhi", river: "Yamuna", start_year: 2004, completion_year: 2018, planned_duration_months: 48, actual_duration_months: 168, estimated_cost_crore: 464, actual_cost_crore: 1518, status: "completed", company_id: "c1", lat: 28.7180, lng: 77.2340, satellite_hint: "signature bridge delhi view", real_image_hint: "signature bridge delhi" },
  
  // GUJARAT
  { id: "b48", name: "Morbi Suspension Bridge", type: "bridge", state: "Gujarat", river: "Machchhu", start_year: 1877, completion_year: 1879, planned_duration_months: 24, actual_duration_months: 24, estimated_cost_crore: 0.1, actual_cost_crore: 0.1, status: "compromised", company_id: "c7", lat: 22.8220, lng: 70.8350, satellite_hint: "morbi bridge satellite", real_image_hint: "morbi bridge" },
  { id: "r43", name: "Narmada Bridge (Bharuch)", type: "road", state: "Gujarat", start_year: 2014, completion_year: 2017, planned_duration_months: 30, actual_duration_months: 36, estimated_cost_crore: 379, actual_cost_crore: 379, status: "completed", company_id: "c1", lat: 21.7200, lng: 73.0000, satellite_hint: "bharuch narmada cable bridge", real_image_hint: "narmada bridge" },
  
  // ROADS & EXPRESSWAYS
  { id: "r4", name: "Yamuna Expressway", type: "road", state: "Uttar Pradesh", start_year: 2007, completion_year: 2012, planned_duration_months: 60, actual_duration_months: 60, estimated_cost_crore: 12839, actual_cost_crore: 13300, status: "completed", company_id: "c3", lat: 28.5355, lng: 77.3910, lat_end: 27.1767, lng_end: 78.0081, satellite_hint: "yamuna expressway satellite", real_image_hint: "yamuna highway" },
  { id: "r10", name: "Bengaluru-Mysuru Exp.", type: "road", state: "Karnataka", start_year: 2019, completion_year: 2023, planned_duration_months: 36, actual_duration_months: 48, estimated_cost_crore: 8480, actual_cost_crore: 9000, status: "completed", company_id: "c3", lat: 12.9716, lng: 77.5946, lat_end: 12.2958, lng_end: 76.6394, satellite_hint: "bengaluru mysuru road view", real_image_hint: "bengaluru mysuru expressway" },
  { id: "r50", name: "Atal Tunnel", type: "road", state: "Himachal Pradesh", start_year: 2010, completion_year: 2020, planned_duration_months: 72, actual_duration_months: 120, estimated_cost_crore: 3200, actual_cost_crore: 4000, status: "completed", company_id: "c1", lat: 32.3600, lng: 77.1300, satellite_hint: "atal tunnel rohtang", real_image_hint: "atal tunnel" },
  { id: "r32", name: "Purvanchal Expressway", type: "road", state: "Uttar Pradesh", start_year: 2018, completion_year: 2021, planned_duration_months: 36, actual_duration_months: 40, estimated_cost_crore: 22494, actual_cost_crore: 22500, status: "completed", company_id: "c3", lat: 26.8467, lng: 80.9462, lat_end: 25.5800, lng_end: 83.5800, satellite_hint: "purvanchal expressway lucknow", real_image_hint: "purvanchal road" },
  { id: "r20", name: "Bundelkhand Expressway", type: "road", state: "Uttar Pradesh", start_year: 2020, completion_year: 2022, planned_duration_months: 36, actual_duration_months: 28, estimated_cost_crore: 14716, actual_cost_crore: 14716, status: "completed", company_id: "c3", lat: 25.1700, lng: 81.1800, lat_end: 26.7300, lng_end: 79.2300, satellite_hint: "bundelkhand road chitrakoot", real_image_hint: "bundelkhand highway" },
  { id: "r42", name: "Delhi-Mumbai Exp (Ph-1)", type: "road", state: "Haryana", start_year: 2019, completion_year: 2023, planned_duration_months: 36, actual_duration_months: 48, estimated_cost_crore: 12150, actual_cost_crore: 12150, status: "completed", company_id: "c10", lat: 28.3500, lng: 77.0500, lat_end: 26.9000, lng_end: 75.8000, satellite_hint: "sohna-dausa expressway", real_image_hint: "delhi mumbai expressway" },
  
  // OTHERS
  { id: "b12", name: "Dhola-Sadiya Bridge", type: "bridge", state: "Assam", river: "Lohit", start_year: 2011, completion_year: 2017, planned_duration_months: 72, actual_duration_months: 72, estimated_cost_crore: 950, actual_cost_crore: 950, status: "completed", company_id: "c7", lat: 27.8000, lng: 95.6800, satellite_hint: "bhupen hazarika setu", real_image_hint: "dhola sadiya bridge" },
  { id: "b24", name: "Pamban Rail Bridge", type: "bridge", state: "Tamil Nadu", river: "Palk Strait", start_year: 1911, completion_year: 1914, planned_duration_months: 36, actual_duration_months: 36, estimated_cost_crore: 0.2, actual_cost_crore: 0.2, status: "completed", company_id: "c2", lat: 9.2800, lng: 79.2100, satellite_hint: "pamban bridge sea view", real_image_hint: "pamban bridge rail" },
  { id: "b31", name: "Zuari Bridge", type: "bridge", state: "Goa", river: "Zuari", start_year: 2016, completion_year: 2022, planned_duration_months: 48, actual_duration_months: 72, estimated_cost_crore: 1400, actual_cost_crore: 2100, status: "completed", company_id: "c3", lat: 15.4136, lng: 73.9142, satellite_hint: "zuari bridge goa satellite", real_image_hint: "zuari bridge new" },
  { id: "b44", name: "Saraighat Bridge", type: "bridge", state: "Assam", river: "Brahmaputra", start_year: 1959, completion_year: 1962, planned_duration_months: 36, actual_duration_months: 36, estimated_cost_crore: 10, actual_cost_crore: 10, status: "completed", company_id: "c4", lat: 26.1700, lng: 91.6800, satellite_hint: "saraighat bridge assam", real_image_hint: "saraighat bridge" },
  { id: "b45", name: "Godavari Arch Bridge", type: "bridge", state: "Andhra Pradesh", river: "Godavari", start_year: 1991, completion_year: 1997, planned_duration_months: 60, actual_duration_months: 72, estimated_cost_crore: 50, actual_cost_crore: 70, status: "completed", company_id: "c4", lat: 17.0000, lng: 81.7700, satellite_hint: "godavari arch bridge rajahmundry", real_image_hint: "godavari bridge" },
  { id: "b10", name: "Bogibeel Bridge", type: "bridge", state: "Assam", river: "Brahmaputra", start_year: 2002, completion_year: 2018, planned_duration_months: 72, actual_duration_months: 192, estimated_cost_crore: 1767, actual_cost_crore: 5900, status: "completed", company_id: "c4", lat: 27.4000, lng: 94.7500, satellite_hint: "bogibeel bridge assam", real_image_hint: "bogibeel bridge" },
  { id: "r41", name: "Hyderabad ORR", type: "road", state: "Telangana", start_year: 2012, completion_year: 2018, planned_duration_months: 60, actual_duration_months: 72, estimated_cost_crore: 2500, actual_cost_crore: 2800, status: "completed", company_id: "c8", lat: 17.3850, lng: 78.4867, lat_end: 17.5000, lng_end: 78.6000, satellite_hint: "hyderabad ring road", real_image_hint: "outer ring road hyderabad" },
  { id: "b14", name: "Jubilee Bridge", type: "bridge", state: "West Bengal", river: "Hooghly", start_year: 1885, completion_year: 1887, planned_duration_months: 24, actual_duration_months: 24, estimated_cost_crore: 0.1, actual_cost_crore: 0.1, status: "completed", company_id: "c7", lat: 22.9000, lng: 88.4000, satellite_hint: "old jubilee bridge hooghly", real_image_hint: "jubilee bridge" }
];

export const INCIDENTS: Incident[] = [
  { id: "i1", bridge_id: "b3", type: "collapse", date: "2023-06-04", description: "The under-construction Agwani-Sultanganj bridge in Bhagalpur collapsed for the second time in 14 months. Technical audit revealed poor concrete quality and design flaws.", severity: "high", source_url: "https://www.ndtv.com/india-news/under-construction-bridge-collapses-in-bihars-bhagalpur-second-time-in-over-a-year-4092606", image_url: "https://picsum.photos/seed/bihar-collapse/600/400" },
  { id: "i5", bridge_id: "b25", type: "collapse", date: "2024-06-18", description: "Newly built bridge over Bakra river in Araria collapsed before its formal inauguration. Heavy monsoon rains exposed structural weakness in the pillars.", severity: "high", source_url: "https://www.thehindu.com/news/national/bihar/araria-bridge-collapse-case-nitish-kumar-government-suspends-9-engineers/article68310344.ece", image_url: "https://picsum.photos/seed/araria-broken/600/400" },
  { id: "i6", bridge_id: "b48", type: "collapse", date: "2022-10-30", description: "The historic Julto Pul (hanging bridge) over Machchhu river collapsed just 4 days after reopening. Over 135 fatalities reported. Audit found rusted cables weren't replaced.", severity: "high", source_url: "https://www.bbc.com/news/world-asia-india-63445111", image_url: "https://picsum.photos/seed/morbi-fail/600/400" },
  { id: "i7", bridge_id: "b46", type: "collapse", date: "2016-03-31", description: "A section of the Vivekananda Road flyover collapsed during construction in North Kolkata. 27 people died. Poor material quality and design negligence were cited.", severity: "high", source_url: "https://www.theguardian.com/world/2016/mar/31/kolkata-flyover-collapse-deaths-india", image_url: "https://picsum.photos/seed/kolkata-collapse/600/400" },
  { id: "i8", bridge_id: "b47", type: "collapse", date: "2018-09-04", description: "The Majerhat Bridge on Diamond Harbour Road collapsed, cutting off South Kolkata. Audit showed lack of maintenance and overload led to the structural failure.", severity: "high", source_url: "https://www.timesofindia.indiatimes.com/city/kolkata/majerhat-bridge-collapse-causes/articleshow/65671234.cms", image_url: "https://picsum.photos/seed/majerhat-broken/600/400" },
  { id: "i9", bridge_id: "b49", type: "collapse", date: "2016-08-02", description: "The British-era bridge over Savitri river on Mumbai-Goa highway collapsed during floods. Two buses and several cars were washed away. Structural health warnings were ignored.", severity: "high", source_url: "https://www.ndtv.com/india-news/savitri-river-bridge-collapse-near-mahad-1439498", image_url: "https://picsum.photos/seed/mahad-fail/600/400" },
  { id: "i2", bridge_id: "r1", type: "deterioration", date: "2023-08-10", description: "Reports of surface cracks and early signs of settlement in the newly opened Nagpur-Shirdi phase. Contractors facing investigation for poor top-layer quality.", severity: "medium", source_url: "https://timesofindia.indiatimes.com/city/mumbai/cracks-appear-on-samruddhi-expway-stretch-opened-recently/articleshow/100918790.cms", image_url: "https://picsum.photos/seed/highway-crack/600/400" },
  { id: "i3", bridge_id: "r10", type: "damage", date: "2023-05-15", description: "Severe waterlogging and drainage failures reported near Ramanagara section during first monsoon rains. Commuters reported large potholes within 3 months of opening.", severity: "medium", source_url: "https://www.deccanherald.com/india/karnataka/bengaluru-mysuru-expressway-faces-first-monsoon-test-service-road-flooded-1201538.html", image_url: "https://picsum.photos/seed/waterlog/600/400" },
  { id: "i10", bridge_id: "b31", type: "damage", date: "2023-12-12", description: "Minor surface damage and expansion joint gaps reported in the new Zuari bridge phase. PWD Goa monitoring structural movement.", severity: "low", source_url: "https://www.thegoan.net/goa-news/pwd-begins-repair-of-potholed-zuari-bridge/98223.html", image_url: "https://picsum.photos/seed/goa-damage/600/400" }
];
