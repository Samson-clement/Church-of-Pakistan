export interface Diocese {
  id: string;
  name: string;
  bishop: string;
  location: string;
  founded?: number;
  description: string;
}

export interface HistoryEvent {
  year: string;
  title: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum Section {
  HOME = 'home',
  ABOUT = 'about',
  LEADERSHIP = 'leadership',
  DIOCESES_PK = 'dioceses-pk',
  DIOCESE_ME = 'diocese-me',
  GALLERY = 'gallery',
  CONTACT = 'contact'
}

export interface NavItem {
  id: string;
  label: string;
  sectionId?: Section; // If clicking the main item navigates
  dropdownItems?: { label: string; action?: () => void; sectionId?: string }[];
}
