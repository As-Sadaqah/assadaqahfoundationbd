export type Language = 'bn' | 'en';

export interface Project {
  id: string;
  title: string;
  titleBn: string;
  description: string;
  descriptionBn: string;
  image?: string;
  gallery?: string[];
  targetAmount?: number;
  raisedAmount: number;
  category: 
    | 'Education' 
    | 'Social' 
    | 'Emergency' 
    | 'Religious' 
    | 'Eid Gift for Helpless People'
    | 'Self Reliance'
    | 'Safe Drinking Water'
    | 'Mosque Preservation'
    | 'Iftar Distribution';
  daysLeft?: number;
  alwaysShowRaised?: boolean;
}

export interface PrayerTimes {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}