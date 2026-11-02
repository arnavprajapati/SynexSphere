export const JHARKHAND_DISTRICTS = [
  'Ranchi',
  'Dhanbad',
  'Bokaro',
  'East Singhbhum (Jamshedpur)',
  'West Singhbhum (Chaibasa)',
  'Hazaribagh',
  'Deoghar',
  'Giridih',
  'Ramgarh',
  'Palamu',
  'Sahebganj',
  'Dumka',
  'Pakur',
  'Latehar',
  'Simdega',
  'Garhwa',
  'Chatra',
  'Koderma',
  'Jamtara',
  'Godda',
  'Khunti',
  'Gumla',
  'Seraikela Kharsawan',
  'Lohardaga',
] as const;

export type JharkhandDistrict = (typeof JHARKHAND_DISTRICTS)[number];

export const JHARKHAND_LOCATION_DATA: Record<string, Record<string, string[]>> = {
  'Ranchi': {
    'Kanke': ['Sukurhutu (834006)', 'Arsande (834006)', 'Boreya (834006)', 'Pithoria (834006)', 'Bargaon (834006)', 'Choreya (834006)'],
    'Ormanjhi': ['Kuchchu (835219)', 'Chakla (835219)', 'Dardag (835219)', 'Sikidiri (835103)', 'Gagari (835219)'],
    'Namkum': ['Rampur (834010)', 'Barganwa (834010)', 'Rajaulatu (834010)', 'Sidroll (834010)', 'Tati (834010)'],
    'Ratu': ['Ratu Chatti (835222)', 'Kamre (835222)', 'Simaliya (835222)', 'Hurhuri (835222)', 'Tigra (835222)'],
    'Nagri': ['Nagri (835303)', 'Kudlong (835303)', 'Saparam (835303)', 'Tupudana (834003)'],
    'Mandar': ['Mandar (835214)', 'Kaimbo (835214)', 'Bishakhatanga (835214)', 'Tangar (835214)'],
    'Bundu': ['Bundu Ward 1-5 (835204)', 'Humta (835204)', 'Edalhatu (835204)', 'Taimara (835204)'],
    'Angara': ['Jonha (835103)', 'Getalsud (835103)', 'Hesal (835103)', 'Nawagarh (835103)'],
    'Bero': ['Bero (835202)', 'Khukra (835202)', 'Karanj (835202)', 'Itaki Road (835202)'],
    'Chanho': ['Chanho (835214)', 'Beano (835214)', 'Choreya (835214)', 'Patratu (835214)'],
    'Silli': ['Silli (835102)', 'Muri (835101)', 'Lota (835102)', 'Banta (835102)'],
  },
  'Dhanbad': {
    'Dhanbad Sadar': ['Hirapur (826001)', 'Saraidhela (826004)', 'Bank More (826001)', 'Dhansar (826001)', 'Bartand (826001)'],
    'Jharia': ['Bastacola (828111)', 'Lodna (828131)', 'Tisra (828115)', 'Bhagatdih (828111)', 'Baniahir (828111)'],
    'Baghmara': ['Katras (828113)', 'Barora (828306)', 'Mahuda (828305)', 'Muraidih (828113)'],
    'Govindpur': ['Govindpur (828109)', 'Rajganj (828113)', 'Ratanpur (828109)', 'Khalsi (828109)'],
    'Nirsa': ['Nirsa (828205)', 'Mugma (828204)', 'Chirkunda (828202)', 'Kumardhubi (828203)'],
    'Baliapur': ['Baliapur (828201)', 'Pradhankhanta (828201)', 'Dudhia (828201)'],
    'Topchanchi': ['Topchanchi (828402)', 'Gomoh (828401)', 'Matari (828402)'],
  },
  'Bokaro': {
    'Chas': ['Chas Ward 1-10 (827013)', 'Kura (827013)', 'Bandhgora (827013)', 'Pindrajora (827013)', 'Kala Pathar (827013)'],
    'Bermo': ['Phusro (829144)', 'Bermo Seam (829104)', 'Dhori (829144)', 'Kargali (829104)'],
    'Chandankiyari': ['Chandankiyari (828134)', 'Batbinor (828134)', 'Silhor (828134)', 'Amdadih (828134)'],
    'Gomia': ['Gomia Town (829111)', 'IEL Colony (829112)', 'Swang (829128)', 'Kathara (829116)'],
    'Petarwar': ['Petarwar (829121)', 'Tenughat (829123)', 'Angwali (829121)', 'Chari (829121)'],
    'Jaridih': ['Jainamore (829301)', 'Tupkadih (829302)', 'Bandhdih (829301)'],
  },
  'East Singhbhum (Jamshedpur)': {
    'Golmuri-cum-Jugsalai': ['Sakchi (831001)', 'Bistupur (831001)', 'Kadma (831005)', 'Sonari (831011)', 'Telco (831004)', 'Mango (831012)'],
    'Potka': ['Potka (831002)', 'Haldipokhar (831002)', 'Kowali (831002)', 'Hata (831002)'],
    'Ghatshila': ['Ghatshila (832303)', 'Moubhandar (832303)', 'Dahigora (832303)', 'Kashida (832303)'],
    'Baharagora': ['Baharagora (832101)', 'Barasol (832101)', 'Gamharia (832101)'],
    'Chakulia': ['Chakulia Town (832301)', 'Bhedia (832301)', 'Kanimahuli (832301)'],
    'Musabani': ['Musabani (832104)', 'Badia (832104)', 'Surda (832104)'],
  },
  'West Singhbhum (Chaibasa)': {
    'Chaibasa': ['Chaibasa Sadar (833201)', 'Tambo (833201)', 'Gitilpi (833201)', 'Nimdih (833201)'],
    'Chakradharpur': ['Chakradharpur (833102)', 'Toklo (833102)', 'Chainpur (833102)', 'Lotapahar (833102)'],
    'Noamundi': ['Noamundi (833217)', 'Gua (833213)', 'Kiriburu (833222)', 'Meghahatuburu (833223)'],
    'Jhinkpani': ['Jhinkpani (833215)', 'Asura (833215)', 'Dokatta (833215)'],
    'Jagannathpur': ['Jagannathpur (833203)', 'Maluka (833203)', 'Jamda (833203)'],
  },
  'Hazaribagh': {
    'Sadar': ['Hazaribagh Town (825301)', 'Okni (825301)', 'Matwari (825301)', 'Korrah (825301)', 'Canary Hill (825301)'],
    'Barhi': ['Barhi (825405)', 'Konra (825405)', 'Kariyatpur (825405)', 'Padma (825411)'],
    'Barkagaon': ['Barkagaon (825311)', 'Badam (825311)', 'Harli (825311)', 'Sikri (825311)'],
    'Chouparan': ['Chouparan (825406)', 'Barhmor (825406)', 'Tajpur (825406)'],
    'Katkamsandi': ['Katkamsandi (825319)', 'Pelawal (825319)', 'Dhanwar (825319)'],
    'Bishnugarh': ['Bishnugarh (825312)', 'Govindpur (825312)', 'Bermo Border (825312)'],
  },
  'Deoghar': {
    'Deoghar': ['Castairs Town (814112)', 'Jasidih (814142)', 'Rohini (814152)', 'Kunda (814112)', 'Bilandih (814112)'],
    'Madhupur': ['Madhupur (815353)', 'Bhelwa (815353)', 'Pathrol (815353)', 'Karon Road (815353)'],
    'Sarath': ['Sarath (814149)', 'Dumaria (814149)', 'Palojori (814146)'],
    'Devipur': ['Devipur (814152)', 'Bhadaria (814152)', 'Khoripan (814152)'],
    'Mohanpur': ['Mohanpur (814157)', 'Choupa (814157)', 'Ghormara (814120)'],
  },
  'Giridih': {
    'Giridih Sadar': ['Pachamba (815316)', 'Buxidih (815301)', 'Makatpur (815301)', 'Sirsiya (815301)', 'Beniadih (815316)'],
    'Dumri': ['Dumri (825106)', 'Isri Bazar (825167)', 'Madhuban (825108)', 'Nimiaghat (825106)'],
    'Bagodar': ['Bagodar (825322)', 'Atka (825322)', 'Aura (825322)', 'Chouki (825322)'],
    'Bengabad': ['Bengabad (815312)', 'Chhotki Kharagdiha (815312)', 'Golgo (815312)'],
    'Jamua': ['Jamua (815318)', 'Dhuraita (815318)', 'Chitardih (815318)'],
    'Dhanwar': ['Rajdhanwar (825412)', 'Gandey (815312)', 'Baddiha (825412)'],
  },
  'Ramgarh': {
    'Ramgarh': ['Ramgarh Cantt (829122)', 'Kaitha (829122)', 'Bijulia (829122)', 'Murram Kalan (829122)'],
    'Patratu': ['Patratu Thermal (829119)', 'Saunda (829126)', 'Barkakana (829103)', 'Bhurkunda (829135)'],
    'Gola': ['Gola (829110)', 'Kumhardaga (829110)', 'Barlanga (829110)'],
    'Mandu': ['Mandu (825316)', 'Kuju (825316)', 'Karma (825316)', 'Topa (825316)'],
    'Chitarpur': ['Chitarpur (825101)', 'Lari (825101)', 'Rajrappa (829110)'],
  },
  'Palamu': {
    'Medininagar (Daltonganj)': ['Sudna (822101)', 'Kund Mohalla (822101)', 'Chianki (822102)', 'Shahpur (822101)', 'Singra (822101)'],
    'Chainpur': ['Chainpur (822110)', 'Shahpur (822110)', 'Kalyanpur (822110)'],
    'Hussainabad': ['Hussainabad Japla (822116)', 'Deori (822116)', 'Dangwar (822116)'],
    'Bishrampur': ['Bishrampur (822120)', 'Rehla (822124)', 'Pandu (822120)'],
    'Chhatarpur': ['Chhatarpur (822113)', 'Kachhuar (822113)', 'Mahuawan (822113)'],
  },
  'Sahebganj': {
    'Sahebganj Sadar': ['Sakrigali (816115)', 'Chhoti Kodarma (816109)', 'Mirzachauki (816115)'],
    'Rajmahal': ['Rajmahal (816108)', 'Kanhaiyastan (816108)', 'Mangalhat (816108)'],
    'Barharwa': ['Barharwa (816101)', 'Kotallpokhar (816105)', 'Bindu (816101)'],
    'Borio': ['Borio (816120)', 'Bara Rakshi (816120)', 'Banjhi (816120)'],
  },
  'Dumka': {
    'Dumka Sadar': ['Rasikpur (814101)', 'Dudhani (814101)', 'Kurwa (814101)', 'Gharbhanga (814101)'],
    'Jarmundi': ['Basukinath (814118)', 'Haripur (814118)', 'Sahara (814118)'],
    'Shikaripara': ['Shikaripara (816103)', 'Pinargaria (816103)', 'Mohalpahari (816103)'],
    'Raneshwar': ['Raneshwar (814148)', 'Asanjore (814148)', 'Rangalia (814148)'],
  },
  'Pakur': {
    'Pakur': ['Pakur Town (816107)', 'Harindanga (816107)', 'Kalikapur (816107)', 'Rahamatpur (816107)'],
    'Hiranpur': ['Hiranpur (816104)', 'Sundarpur (816104)', 'Durgapur (816104)'],
    'Maheshpur': ['Maheshpur (816106)', 'Rolagram (816106)', 'Bansloi (816106)'],
  },
  'Latehar': {
    'Latehar': ['Latehar Town (829206)', 'Dethawa (829206)', 'Demu (829206)', 'Nawatoli (829206)'],
    'Chandwa': ['Chandwa (829203)', 'Tori (829203)', 'Sasang (829203)'],
    'Balumath': ['Balumath (829202)', 'Mahuamilan (829202)', 'Mahuadand (829202)'],
    'Mahuadanr': ['Netarhat (835235)', 'Mahuadanr (822119)', 'Aksi (822119)'],
  },
  'Simdega': {
    'Simdega': ['Simdega Town (835223)', 'Saldega (835223)', 'Bara Toli (835223)', 'Konmenjra (835223)'],
    'Kolebira': ['Kolebira (835211)', 'Lachragarh (835211)', 'Turtan Toli (835211)'],
    'Thethaitangar': ['Thethaitangar (835235)', 'Bolba (835235)', 'Tukupani (835235)'],
  },
  'Garhwa': {
    'Garhwa': ['Garhwa Town (822114)', 'Tandwa (822114)', 'Pipra Kalan (822114)', 'Sahijana (822114)'],
    'Nagar Untari': ['Banshidhar Nagar (822121)', 'Bilaspur (822121)', 'Kadhwan (822121)'],
    'Ranka': ['Ranka (822125)', 'Chinia (822125)', 'Bhandaria (822125)'],
  },
  'Chatra': {
    'Chatra': ['Chatra Town (825401)', 'Gadha (825401)', 'Dantar (825401)', 'Marha (825401)'],
    'Hunterganj': ['Hunterganj (825403)', 'Kowahi (825403)', 'Jabda (825403)'],
    'Itkhori': ['Itkhori (825408)', 'Bhadrakali (825408)', 'Koni (825408)'],
    'Tandwa': ['Tandwa (825321)', 'Simaria (825103)', 'Gari Kalan (825321)'],
  },
  'Koderma': {
    'Koderma': ['Koderma Town (825410)', 'Bekabar (825410)', 'Lakhpdih (825410)'],
    'Jhumri Telaiya': ['Telaiya Ward 1-8 (825409)', 'Bishnupur Road (825409)', 'Ranchi-Patna Rd (825409)'],
    'Domchanch': ['Domchanch (825418)', 'Dhab (825418)', 'Kathaidih (825418)'],
  },
  'Jamtara': {
    'Jamtara': ['Jamtara Town (815351)', 'Beriathol (815351)', 'Mihijam (815354)', 'Chirudih (815351)'],
    'Narayanpur': ['Narayanpur (815352)', 'Champa (815352)', 'Bandarchua (815352)'],
    'Nala': ['Nala (815355)', 'Kundhit (815359)', 'Afzalpur (815355)'],
  },
  'Godda': {
    'Godda': ['Godda Town (814133)', 'Rautara (814133)', 'Pathargama (814147)', 'Sunderpahari (814156)'],
    'Mahagama': ['Mahagama (814154)', 'Meherma (814160)', 'Boarijor (814165)', 'Lalmatia (814165)'],
  },
  'Khunti': {
    'Khunti': ['Khunti Town (835210)', 'Dungra (835210)', 'Kalamati (835210)', 'Birhu (835210)'],
    'Murhu': ['Murhu (835216)', 'Panchghagh (835216)', 'Gutuhatu (835216)'],
    'Torpa': ['Torpa (835227)', 'Karra (835209)', 'Dolda (835227)', 'Rania (835227)'],
  },
  'Gumla': {
    'Gumla': ['Gumla Town (835207)', 'Dhurwa Toli (835207)', 'Karaundi (835207)', 'Pugu (835207)'],
    'Ghaghra': ['Ghaghra (835208)', 'Adar (835208)', 'Tirla (835208)'],
    'Sisai': ['Sisai (835224)', 'Bharno (835224)', 'Nagfen (835224)'],
  },
  'Seraikela Kharsawan': {
    'Seraikela': ['Seraikela Town (833219)', 'Kandra (832402)', 'Sini (833220)'],
    'Adityapur': ['Adityapur Phase 1-6 (831013)', 'Gamharia (832108)', 'Dindli (831013)'],
    'Chandil': ['Chandil (832401)', 'Chowka (832404)', 'Ichagarh (832403)', 'Tiruldih (832401)'],
  },
  'Lohardaga': {
    'Lohardaga': ['Lohardaga Town (835302)', 'Juriasan (835302)', 'Nadia (835302)', 'Hirhi (835302)'],
    'Kisko': ['Kisko (835302)', 'Peshrar (835302)', 'Bagru (835302)'],
    'Kuru': ['Kuru (835324)', 'Bhandra (835325)', 'Senha (835302)'],
  },
};

export interface CategoryOption {
  id: string;
  name: string;
  iconName: string;
  color: string;
  badgeBg: string;
  badgeText: string;
  description: string;
}

export const PROBLEM_CATEGORIES: CategoryOption[] = [
  {
    id: 'Water & Sanitation',
    name: 'Water & Sanitation',
    iconName: 'Droplets',
    color: '#0284C7',
    badgeBg: 'bg-sky-50',
    badgeText: 'text-sky-700',
    description: 'Groundwater contamination, water supply, sewage, drinking water purity',
  },
  {
    id: 'Healthcare & Medicine',
    name: 'Healthcare & Medicine',
    iconName: 'HeartPulse',
    color: '#E11D48',
    badgeBg: 'bg-rose-50',
    badgeText: 'text-rose-700',
    description: 'Primary health centres, diagnostic access, maternal health, medicine delivery',
  },
  {
    id: 'Agriculture & Rural Economy',
    name: 'Agriculture & Rural Economy',
    iconName: 'Sprout',
    color: '#16A34A',
    badgeBg: 'bg-green-50',
    badgeText: 'text-green-700',
    description: 'Crop diseases, soil health, irrigation efficiency, mandi access, cold storage',
  },
  {
    id: 'Clean Energy & Power',
    name: 'Clean Energy & Power',
    iconName: 'Zap',
    color: '#D97706',
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-700',
    description: 'Off-grid village electrification, solar microgrids, transmission outages',
  },
  {
    id: 'Quality Education',
    name: 'Quality Education',
    iconName: 'GraduationCap',
    color: '#4F46E5',
    badgeBg: 'bg-indigo-50',
    badgeText: 'text-indigo-700',
    description: 'Rural school infrastructure, digital classrooms, teacher allocation, vocational skills',
  },
  {
    id: 'Environment & Waste',
    name: 'Environment & Waste',
    iconName: 'Trees',
    color: '#0D9488',
    badgeBg: 'bg-teal-50',
    badgeText: 'text-teal-700',
    description: 'Mining residue management, forest conservation, solid waste processing',
  },
  {
    id: 'Infrastructure & Roads',
    name: 'Infrastructure & Roads',
    iconName: 'Road',
    color: '#475569',
    badgeBg: 'bg-slate-50',
    badgeText: 'text-slate-700',
    description: 'Village road connectivity, bridge safety, public transit availability',
  },
  {
    id: 'Digital Literacy & Public Services',
    name: 'Digital Literacy & Public Services',
    iconName: 'Cpu',
    color: '#7C3AED',
    badgeBg: 'bg-purple-50',
    badgeText: 'text-purple-700',
    description: 'CSC centres, broadband connectivity, e-governance service adoption',
  },
];

export const URGENCY_LEVELS = [
  {
    value: 'critical',
    label: 'Critical',
    desc: 'Direct risk to lives, urgent health hazards, severe water crisis',
    color: 'border-red-500 text-red-700 bg-red-50 hover:bg-red-100',
    badge: 'bg-red-100 text-red-800 border-red-200',
  },
  {
    value: 'high',
    label: 'High',
    desc: 'Severe impact on community livelihood, health, or education',
    color: 'border-amber-500 text-amber-700 bg-amber-50 hover:bg-amber-100',
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  {
    value: 'medium',
    label: 'Medium',
    desc: 'Important systemic improvement or developmental requirement',
    color: 'border-blue-500 text-blue-700 bg-blue-50 hover:bg-blue-100',
    badge: 'bg-blue-100 text-blue-800 border-blue-200',
  },
] as const;

export const STATUS_STEPS = [
  { key: 'pending', label: 'Submitted & Pending Verification', order: 1 },
  { key: 'validated', label: 'Validated by Department', order: 2 },
  { key: 'assigned', label: 'Assigned to University HEI', order: 3 },
  { key: 'in-progress', label: 'R&D Solution in Progress', order: 4 },
  { key: 'resolved', label: 'Solution Field-Tested & Resolved', order: 5 },
] as const;

export const JHARKHAND_DEPARTMENTS = [
  'Dept. of Drinking Water & Sanitation (DWSD)',
  'Dept. of Health, Medical Education & Family Welfare',
  'Dept. of Agriculture, Animal Husbandry & Co-operative',
  'Dept. of Rural Development & Panchayati Raj',
  'Dept. of Energy & JREDA (Renewable Energy)',
  'Dept. of Higher & Technical Education',
  'Dept. of Forest, Environment & Climate Change',
  'Road Construction Department (RCD) & PWD',
  'Dept. of Information Technology & e-Governance',
  'District Magistrate & Administration Cell',
] as const;

export const JHARKHAND_UNIVERSITIES = [
  'BIT Mesra (Birla Institute of Technology)',
  'NIT Jamshedpur (National Institute of Technology)',
  'IIT (ISM) Dhanbad',
  'Ranchi University (RU)',
  'AIIMS Deoghar',
  'XLRI Xavier School of Management',
  'Birsa Agricultural University (BAU Kanke)',
  'Central University of Jharkhand (CUJ)',
  'Jharkhand Rai University (JRU)',
  'Vinoba Bhave University (VBU Hazaribagh)',
  'Kolhan University Chaibasa',
] as const;


