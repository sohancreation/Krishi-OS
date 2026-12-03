export interface MockProfile {
  id: string;
  user_id: string;
  full_name: string;
  email: string;
  phone: string;
  district: string;
  upazila: string;
  avatar_url: string | null;
  farmer_type: string[];
  land_size_category: string;
  land_ownership: string;
  irrigation_source: string;
  farming_method: string;
  biggest_challenges: string[];
  onboarding_completed: boolean;
}

export interface MockFarm {
  id: string;
  user_id: string;
  name: string;
  type: string;
  district: string | null;
  upazila: string | null;
  created_at: string;
}

export interface MockCrop {
  id: string;
  farm_id: string;
  name: string;
  variety: string | null;
  land_size: number | null;
  land_unit: string;
  planting_date: string | null;
  growth_stage: string;
  health_status: string;
  irrigation_method: string | null;
  estimated_harvest: string | null;
  fertilizer_usage: string | null;
  last_irrigation_date: string | null;
  last_fertilizer_date: string | null;
  soil_type: string | null;
  created_at: string;
}

export interface MockLivestock {
  id: string;
  farm_id: string;
  animal_type: string;
  breed: string | null;
  count: number;
  age_group: string | null;
  feed_cost: number;
  medicine_cost: number;
  daily_production_amount: number;
  daily_production_unit: string | null;
  last_illness_date: string | null;
  vaccination_history: any[];
  production_data: Record<string, any>;
  created_at: string;
}

export interface MockFishPond {
  id: string;
  farm_id: string;
  pond_number: number;
  area_decimal: number;
  depth_feet: number | null;
  water_source: string | null;
  fish_species: string[];
  stocking_date: string | null;
  fingerling_count: number;
  fingerling_cost: number;
  daily_feed_amount: number;
  feed_cost: number;
  current_avg_weight_g: number;
  expected_sale_date: string | null;
  status: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface MockFishLog {
  id: string;
  farm_id: string;
  pond_id: string | null;
  log_date: string;
  avg_weight_g: number;
  mortality_count: number;
  feed_amount_kg: number;
  feed_cost: number;
  medicine_cost: number;
  water_quality_notes: string | null;
  notes: string | null;
  created_at: string;
}

export interface MockHarvestRecord {
  id: string;
  farm_id: string;
  crop_id: string | null;
  crop_name: string;
  land_size: number;
  land_unit: string;
  planting_date: string | null;
  harvest_date: string | null;
  total_production: number;
  production_unit: string;
  fertilizer_cost: number;
  labor_cost: number;
  irrigation_cost: number;
  medicine_cost: number;
  total_sale_price: number;
  season: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface MockLivestockLog {
  id: string;
  farm_id: string;
  livestock_id: string | null;
  animal_type: string;
  log_date: string;
  production_amount: number;
  production_unit: string;
  feed_cost: number;
  medicine_cost: number;
  sale_price: number;
  animal_count: number;
  notes: string | null;
  created_at: string;
}

export interface MockTransaction {
  id: string;
  farm_id: string;
  type: 'revenue' | 'expense';
  amount: number;
  category: string;
  description: string | null;
  transaction_date: string;
  created_at: string;
}

export interface MockFarmTask {
  id: string;
  farm_id: string;
  title: string;
  title_bn?: string;
  due_date: string;
  priority: string;
  task_type: string;
  source: string;
  is_completed: boolean;
  created_at: string;
}

export interface MockAlert {
  id: string;
  farm_id: string;
  user_id: string;
  alert_type: string;
  severity: 'high' | 'medium' | 'low';
  title_bn: string;
  message_bn: string;
  is_read: boolean;
  created_at: string;
}

export interface MockMarketPrice {
  id: string;
  product: string;
  unit: string;
  price: number;
  source: string;
  recorded_at: string;
}

const FARM_ID = 'demo-farm-bogura-01';
const USER_ID = 'demo-farmer-01';

const futureDate = (daysAhead: number) => {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString().split('T')[0];
};

const pastDate = (daysAgo: number) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split('T')[0];
};

export const mockPrototypeState = {
  profile: {
    id: 'profile-01',
    user_id: USER_ID,
    full_name: 'আব্দুল করিম (Round 1 Demo)',
    email: 'demo.farmer@krishios.org',
    phone: '+880 1711-000000',
    district: 'বগুড়া (Bogura)',
    upazila: 'শেরপুর (Sherpur)',
    avatar_url: null,
    farmer_type: ['crops', 'livestock', 'fish'],
    land_size_category: 'medium',
    land_ownership: 'own',
    irrigation_source: 'deep_tubewell',
    farming_method: 'mixed',
    biggest_challenges: ['disease', 'weather', 'market_price'],
    onboarding_completed: true,
  } as MockProfile,

  farms: [
    {
      id: FARM_ID,
      user_id: USER_ID,
      name: 'সবুজ বাংলা সমন্বিত খামার',
      type: 'mixed',
      district: 'বগুড়া (Bogura)',
      upazila: 'শেরপুর (Sherpur)',
      created_at: new Date().toISOString(),
    },
  ] as MockFarm[],

  crops: [
    {
      id: 'crop-01',
      farm_id: FARM_ID,
      name: 'বোরো ধান (BRRI-28)',
      variety: 'BRRI Dhan-28',
      land_size: 4.5,
      land_unit: 'bigha',
      planting_date: pastDate(48),
      growth_stage: 'flowering',
      health_status: 'healthy',
      irrigation_method: 'deep_tubewell',
      estimated_harvest: futureDate(32),
      fertilizer_usage: 'Urea + TSP + MOP',
      last_irrigation_date: pastDate(3),
      last_fertilizer_date: pastDate(12),
      soil_type: 'loam',
      created_at: new Date().toISOString(),
    },
    {
      id: 'crop-02',
      farm_id: FARM_ID,
      name: 'আলু (Diamant)',
      variety: 'Diamant',
      land_size: 2.0,
      land_unit: 'bigha',
      planting_date: pastDate(35),
      growth_stage: 'vegetative',
      health_status: 'warning',
      irrigation_method: 'canal',
      estimated_harvest: futureDate(28),
      fertilizer_usage: 'Organic Compost + DAP',
      last_irrigation_date: pastDate(5),
      last_fertilizer_date: pastDate(10),
      soil_type: 'sandy_loam',
      created_at: new Date().toISOString(),
    },
    {
      id: 'crop-03',
      farm_id: FARM_ID,
      name: 'টমেটো (BARI-14)',
      variety: 'BARI Tomato-14',
      land_size: 1.0,
      land_unit: 'bigha',
      planting_date: pastDate(55),
      growth_stage: 'fruiting',
      health_status: 'healthy',
      irrigation_method: 'drip',
      estimated_harvest: futureDate(12),
      fertilizer_usage: 'Vermicompost + Boron',
      last_irrigation_date: pastDate(2),
      last_fertilizer_date: pastDate(15),
      soil_type: 'loam',
      created_at: new Date().toISOString(),
    },
  ] as MockCrop[],

  livestock: [
    {
      id: 'live-01',
      farm_id: FARM_ID,
      animal_type: 'cattle',
      breed: 'Holstein Friesian Cross',
      count: 6,
      age_group: 'adult',
      feed_cost: 8500,
      medicine_cost: 1200,
      daily_production_amount: 42,
      daily_production_unit: 'লিটার',
      last_illness_date: null,
      vaccination_history: [{ status: 'FMD + Anthrax Complete', date: pastDate(30) }],
      production_data: { amount: 42, unit: 'লিটার' },
      created_at: new Date().toISOString(),
    },
    {
      id: 'live-02',
      farm_id: FARM_ID,
      animal_type: 'chicken',
      breed: 'Sonali Poultry',
      count: 180,
      age_group: 'layer',
      feed_cost: 6200,
      medicine_cost: 750,
      daily_production_amount: 145,
      daily_production_unit: 'ডিম',
      last_illness_date: null,
      vaccination_history: [{ status: 'Ranikhet Vaccine Up-to-date', date: pastDate(21) }],
      production_data: { amount: 145, unit: 'ডিম' },
      created_at: new Date().toISOString(),
    },
  ] as MockLivestock[],

  fishPonds: [
    {
      id: 'pond-01',
      farm_id: FARM_ID,
      pond_number: 1,
      area_decimal: 35,
      depth_feet: 6,
      water_source: 'deep_tubewell',
      fish_species: ['রুই', 'কাতলা', 'মৃগেল'],
      stocking_date: pastDate(90),
      fingerling_count: 2500,
      fingerling_cost: 12500,
      daily_feed_amount: 14,
      feed_cost: 18500,
      current_avg_weight_g: 640,
      expected_sale_date: futureDate(35),
      status: 'active',
      notes: 'ভালো অক্সিজেন স্তর; pH ৭.৪',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: 'pond-02',
      farm_id: FARM_ID,
      pond_number: 2,
      area_decimal: 25,
      depth_feet: 5.5,
      water_source: 'rain_fed',
      fish_species: ['তেলাপিয়া', 'পাঙ্গাস'],
      stocking_date: pastDate(120),
      fingerling_count: 3200,
      fingerling_cost: 9600,
      daily_feed_amount: 18,
      feed_cost: 22400,
      current_avg_weight_g: 820,
      expected_sale_date: futureDate(6),
      status: 'active',
      notes: 'আগামী সপ্তাহে বিক্রয়যোগ্য',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ] as MockFishPond[],

  fishLogs: [
    {
      id: 'flog-01',
      farm_id: FARM_ID,
      pond_id: 'pond-01',
      log_date: pastDate(2),
      avg_weight_g: 640,
      mortality_count: 2,
      feed_amount_kg: 14,
      feed_cost: 920,
      medicine_cost: 0,
      water_quality_notes: 'পানি পরিষ্কার ও স্বাভাবিক',
      notes: 'সকালে ভাসমান ফিড দেওয়া হয়েছে',
      created_at: new Date().toISOString(),
    },
  ] as MockFishLog[],

  harvestRecords: [
    {
      id: 'harv-01',
      farm_id: FARM_ID,
      crop_id: 'crop-01',
      crop_name: 'বোরো ধান (আগের মৌসুম)',
      land_size: 4.5,
      land_unit: 'bigha',
      planting_date: pastDate(180),
      harvest_date: pastDate(65),
      total_production: 96,
      production_unit: 'মণ',
      fertilizer_cost: 11200,
      labor_cost: 14500,
      irrigation_cost: 6800,
      medicine_cost: 2900,
      total_sale_price: 124800,
      season: 'Boro',
      notes: 'উচ্চ ফলন',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: 'harv-02',
      farm_id: FARM_ID,
      crop_id: 'crop-02',
      crop_name: 'আলু (ডায়মন্ড)',
      land_size: 2.0,
      land_unit: 'bigha',
      planting_date: pastDate(150),
      harvest_date: pastDate(45),
      total_production: 72,
      production_unit: 'মণ',
      fertilizer_cost: 6400,
      labor_cost: 7200,
      irrigation_cost: 3400,
      medicine_cost: 2200,
      total_sale_price: 75600,
      season: 'Rabi',
      notes: 'বাজারদর ভালো পাওয়া গেছে',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ] as MockHarvestRecord[],

  livestockLogs: [
    {
      id: 'llog-01',
      farm_id: FARM_ID,
      livestock_id: 'live-01',
      animal_type: 'গরু (দুধ)',
      log_date: pastDate(3),
      production_amount: 42,
      production_unit: 'লিটার',
      feed_cost: 1450,
      medicine_cost: 200,
      sale_price: 3150,
      animal_count: 6,
      notes: 'সকাল ও বিকেলের মোট সংগ্রহ',
      created_at: new Date().toISOString(),
    },
    {
      id: 'llog-02',
      farm_id: FARM_ID,
      livestock_id: 'live-02',
      animal_type: 'মুরগি (ডিম)',
      log_date: pastDate(1),
      production_amount: 145,
      production_unit: 'টি',
      feed_cost: 980,
      medicine_cost: 120,
      sale_price: 1740,
      animal_count: 180,
      notes: 'বড় সাইজের ডিম ৮৫%',
      created_at: new Date().toISOString(),
    },
  ] as MockLivestockLog[],

  transactions: [
    {
      id: 'tx-01',
      farm_id: FARM_ID,
      type: 'revenue',
      amount: 124800,
      category: 'crop_sales',
      description: 'বোরো ধান পাইকারি বিক্রি (৯৬ মণ)',
      transaction_date: pastDate(18),
      created_at: new Date().toISOString(),
    },
    {
      id: 'tx-02',
      farm_id: FARM_ID,
      type: 'revenue',
      amount: 38400,
      category: 'milk_sales',
      description: 'মাসিক দুধ ও ডিম বিক্রি',
      transaction_date: pastDate(6),
      created_at: new Date().toISOString(),
    },
    {
      id: 'tx-03',
      farm_id: FARM_ID,
      type: 'expense',
      amount: 18500,
      category: 'fertilizer',
      description: 'ইউরিয়া ও এমওপি সার ক্রয়',
      transaction_date: pastDate(14),
      created_at: new Date().toISOString(),
    },
    {
      id: 'tx-04',
      farm_id: FARM_ID,
      type: 'expense',
      amount: 14200,
      category: 'feed',
      description: 'পশু ও মাছের দানাদার খাদ্য',
      transaction_date: pastDate(9),
      created_at: new Date().toISOString(),
    },
  ] as MockTransaction[],

  tasks: [
    {
      id: 'task-01',
      farm_id: FARM_ID,
      title: 'Apply Urea & Potash top dressing on Boro plot',
      title_bn: 'বোরো ধানের জমিতে দ্বিতীয় কিস্তি ইউরিয়া ও পটাশ সার প্রয়োগ',
      due_date: futureDate(1),
      priority: 'high',
      task_type: 'fertilizer',
      source: 'ai_generated',
      is_completed: false,
      created_at: new Date().toISOString(),
    },
    {
      id: 'task-02',
      farm_id: FARM_ID,
      title: 'Pause Potato irrigation ahead of weekend humidity spike',
      title_bn: 'উচ্চ আর্দ্রতার কারণে আলু জমিতে ২ দিন সেচ বন্ধ রাখুন',
      due_date: futureDate(2),
      priority: 'high',
      task_type: 'irrigation',
      source: 'ai_generated',
      is_completed: false,
      created_at: new Date().toISOString(),
    },
    {
      id: 'task-03',
      farm_id: FARM_ID,
      title: 'Check dissolved oxygen & feed Fish Pond #2',
      title_bn: 'পুকুর #২-এ পাঙ্গাস ও তেলাপিয়ার গড় ওজন ও অক্সিজেন পরীক্ষা',
      due_date: futureDate(3),
      priority: 'medium',
      task_type: 'feeding',
      source: 'manual',
      is_completed: true,
      created_at: new Date().toISOString(),
    },
  ] as MockFarmTask[],

  alerts: [
    {
      id: 'alert-01',
      farm_id: FARM_ID,
      user_id: USER_ID,
      alert_type: 'disease',
      severity: 'high',
      title_bn: 'আলু ফসলে লেট ব্লাইট (মড়ক) ছত্রাক ঝুঁকি',
      message_bn: 'আর্দ্রতা ৮৪% ছাড়িয়েছে — আগামী ৪৮ ঘণ্টায় ছত্রাকনাশক স্প্রে ও নিষ্কাশন নালা পরিষ্কার রাখুন।',
      is_read: false,
      created_at: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    },
    {
      id: 'alert-02',
      farm_id: FARM_ID,
      user_id: USER_ID,
      alert_type: 'weather',
      severity: 'medium',
      title_bn: 'বগুড়ায় হালকা বৃষ্টির পূর্বাভাস — সেচ স্থগিত পরামর্শ',
      message_bn: 'আগামী ২৪ ঘণ্টায় বৃষ্টিপাতের সম্ভাবনা থাকায় ধান ও আলুর সেচ ৪৮ ঘণ্টা পিছিয়ে দিন।',
      is_read: false,
      created_at: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    },
    {
      id: 'alert-03',
      farm_id: FARM_ID,
      user_id: USER_ID,
      alert_type: 'harvest',
      severity: 'low',
      title_bn: 'পুকুর #২ মাছ বাজারজাতকরণ উপযোগী',
      message_bn: 'তেলাপিয়া ও পাঙ্গাসের গড় ওজন ৮২০ গ্রাম হয়েছে — বর্তমান বাজারদরে বিক্রি লাভজনক।',
      is_read: true,
      created_at: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    },
  ] as MockAlert[],

  marketPrices: [
    { id: 'mp-01', product: 'বোরো ধান (BRRI-28)', unit: 'মণ (৪০ কেজি)', price: 1320, source: 'বগুড়া পাইকারি বাজার', recorded_at: new Date().toISOString() },
    { id: 'mp-02', product: 'আলু (ডায়মন্ড)', unit: 'কেজি', price: 38, source: 'কারওয়ান বাজার, ঢাকা', recorded_at: new Date().toISOString() },
    { id: 'mp-03', product: 'টমেটো (তাজা)', unit: 'কেজি', price: 54, source: 'চট্টগ্রাম আড়ত', recorded_at: new Date().toISOString() },
    { id: 'mp-04', product: 'রুই মাছ (১-২ কেজি)', unit: 'কেজি', price: 340, source: 'রাজশাহী মৎস্য বাজার', recorded_at: new Date().toISOString() },
    { id: 'mp-05', product: 'গরুর খাঁটি দুধ', unit: 'লিটার', price: 75, source: 'সিরাজগঞ্জ ডেইরি হাব', recorded_at: new Date().toISOString() },
    { id: 'mp-06', product: 'সোনালী মুরগির ডিম', unit: 'হালি (৪টি)', price: 48, source: 'সিলেট বাজার', recorded_at: new Date().toISOString() },
  ] as MockMarketPrice[],
};

export const MOCK_WEATHER = {
  current: {
    temp: 27,
    feels_like: 29,
    humidity: 78,
    wind: 11,
    weather: 'Clouds',
    description: 'আংশিক মেঘলা • কৃষি-বান্ধব',
    icon: '02d',
    city: 'বগুড়া (Mockup Preview)',
  },
  forecast: [
    { date: futureDate(0), temp: 27, humidity: 78, weather: 'Clouds', icon: '02d', description: 'আংশিক মেঘলা', wind: 11 },
    { date: futureDate(1), temp: 26, humidity: 84, weather: 'Rain', icon: '10d', description: 'হালকা বৃষ্টি', wind: 14 },
    { date: futureDate(2), temp: 28, humidity: 72, weather: 'Clear', icon: '01d', description: 'পরিষ্কার রোদ', wind: 9 },
    { date: futureDate(3), temp: 29, humidity: 68, weather: 'Clear', icon: '01d', description: 'পরিষ্কার রোদ', wind: 8 },
    { date: futureDate(4), temp: 27, humidity: 75, weather: 'Clouds', icon: '03d', description: 'মেঘলা', wind: 12 },
  ],
  alerts: [
    {
      type: 'weather',
      severity: 'medium',
      title_bn: 'Round 1 আবহাওয়া সিমুলেশন — আর্দ্রতা ৭৮%',
      message_bn: 'আগামীকাল বৃষ্টির পূর্বাভাস; কীটনাশক স্প্রে এবং সেচ ৪৮ ঘণ্টা বিরতি রাখুন।',
    },
  ],
};

export const MOCK_RECOMMENDATIONS = [
  {
    type: 'irrigation',
    emoji: '💧',
    title_bn: 'আগামী ৪৮ ঘণ্টা সেচ স্থগিত রাখুন',
    title_en: 'Pause Irrigation for Next 48 Hours',
    description_bn: 'আর্দ্রতা ৭৮% ও সম্ভাব্য বৃষ্টির কারণে বোরো ও আলু জমিতে অতিরিক্ত সেচের প্রয়োজন নেই।',
    description_en: 'With 78% humidity and upcoming light rain forecast, pause irrigation to prevent root rot.',
    explanation_bn: 'সেচ সাশ্রয়ে আনুমানিক ৳১,৪০০ জ্বালানি খরচ বাঁচবে।',
    explanation_en: 'Saves approximately ৳1,400 in pump fuel.',
    action_steps_bn: ['জমির নিষ্কাশন নালা পরিষ্কার রাখুন', 'বৃষ্টি শেষে মাটির আর্দ্রতা পরীক্ষা করুন'],
    urgency: 'জরুরি',
    confidence: 92,
    priority: 'high' as const,
  },
  {
    type: 'disease',
    emoji: '🛡️',
    title_bn: 'আলু পাতায় আগাম ছত্রাক প্রতিরোধ ব্যবস্থা',
    title_en: 'Preventive Fungal Care for Potato Plot',
    description_bn: 'আর্দ্রতা বৃদ্ধি লেট ব্লাইটের ঝুঁকি বাড়ায় — সকালের রোদে ম্যানকোজেব গ্রুপ স্প্রে বিবেচনা করুন।',
    description_en: 'High evening humidity increases late blight risk; inspect lower leaves at dawn.',
    explanation_bn: 'প্রাথমিক পর্যায়ে দমন করলে ৩৫% পর্যন্ত ফলন ক্ষতি রোধ করা সম্ভব।',
    explanation_en: 'Early preventive action helps avoid up to 35% yield loss.',
    action_steps_bn: ['আক্রান্ত পাতা আলাদা করে সরিয়ে ফেলুন', 'বাতাস চলাচলের জন্য সারি ফাঁকা রাখুন'],
    urgency: 'মাঝারি',
    confidence: 88,
    priority: 'medium' as const,
  },
  {
    type: 'market',
    emoji: '📈',
    title_bn: 'পুকুর #২ মাছ বাজারজাতকরণের সেরা সময়',
    title_en: 'Optimal Selling Window for Pond #2 Fish',
    description_bn: 'বর্তমান গড় ওজন ৮২০ গ্রাম ও পাইকারি দর ভালো থাকায় এই সপ্তাহে বিক্রি সর্বোচ্চ লাভ দেবে।',
    description_en: 'Avg weight reached 820g while regional demand stays strong this week.',
    explanation_bn: 'ফিড খরচ কমিয়ে আনুমানিক +১৮% বেশি মুনাফা অর্জন সম্ভব।',
    explanation_en: 'Reduces holding feed cost and maximizes net margin.',
    action_steps_bn: ['রাজশাহী ও বগুড়া আড়তের দর যাচাই করুন', 'জাল টানার ১২ ঘণ্টা আগে খাবার বন্ধ রাখুন'],
    urgency: 'সাধারণ',
    confidence: 85,
    priority: 'low' as const,
  },
];

export const MOCK_DAILY_USAGE = {
  voice_count: 2,
  image_count: 1,
  question_count: 3,
  last_subscription_reminder: new Date().toISOString().split('T')[0],
};

let seq = 100;
export function nextMockId(prefix: string): string {
  seq += 1;
  return `${prefix}-${Date.now()}-${seq}`;
}
