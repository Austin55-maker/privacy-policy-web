export interface PolicySection {
  id: string;
  title: string;
  icon: string; // name of Lucide icon to render dynamically
  content: string;
  bullets?: string[];
  subText?: string;
}

export interface UserPreferences {
  fontSize: 'sm' | 'base' | 'lg' | 'xl';
  density: 'compact' | 'comfortable';
  isHighContrast: boolean;
}
