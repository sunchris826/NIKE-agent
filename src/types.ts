export type PersonaId = 'campus' | 'retro' | 'runner' | 'office' | 'collector' | 'outdoor' | 'skater' | 'fitness' | 'casual' | 'yoga' | 'historic' | 'golf' | 'tennis' | 'frisbee' | 'hoops' | 'hypegirl' | 'cyclist' | 'minimalist' | 'classic' | 'dancer' | 'cyberpunk' | 'climber' | 'snowboard' | 'camper';

export interface Persona {
  id: PersonaId;
  name: string;
  tags: string[];
  target: string;
  avatarColor: string;
  cycle: string; // e.g. "2周发售周潮"
  categoryPrefs: string[];
  colorPrefs: string[];
  heatHistory: { month: string; value: number }[];
}

export type ProductType = 'NA' | 'CO'; // NA = 新品, CO = 经典款

export interface Product {
  id: string;
  name: string;
  price: number;
  type: ProductType;
  matchScore: number;
  primaryPersonaId: PersonaId;
  recommendReason: string;
  status: 'idle' | 'scheduled';
}

export interface LaunchItem {
  id: string;
  shoeId: string;
  shoeName: string;
  date: string; // YYYY-MM-DD
  channel: '店铺首页' | '直播间' | '会员日';
  copywriting: string;
}

export interface TrendItem {
  name: string;
  momentum: string;
  reason: string;
}

export interface TrendInsight {
  title: string;
  desc: string;
}

export interface ForecastData {
  trendPoints: { month: string; value: number }[];
  warnings: TrendItem[];
  insights: TrendInsight[];
}

export interface MerchReport {
  id: string;
  title: string;
  type: 'monthly' | 'culture';
  createdAt: string;
  status: 'generating' | 'completed';
  progress: number;
  markdownContent?: string;
}

export interface DateDetails {
  dateStr: string;
  items: LaunchItem[];
}
