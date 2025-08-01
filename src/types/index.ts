// Пользователь
export interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  avatar?: string;
  alfaCoinBalance: number;
  isTop100: boolean;
  registrationDate: Date;
}

// AlfaCoin транзакции
export interface AlfaCoinTransaction {
  id: string;
  userId: string;
  amount: number;
  type: 'earn' | 'spend';
  source: 'ai_test' | 'grid_activity' | 'profile_completion' | 'challenge' | 'purchase';
  description: string;
  timestamp: Date;
}

// AI модуль
export interface AIMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  attachments?: AIAttachment[];
  quickReplies?: string[];
}

export interface AIAttachment {
  type: 'card' | 'lesson' | 'challenge';
  data: any;
}

export interface AIGoal {
  id: string;
  title: string;
  description: string;
  category: 'planning' | 'self_realization' | 'finance' | 'design_thinking';
  duration: 3 | 6 | 12; // месяцы
  progress: number; // 0-100
  tasks: AITask[];
  createdAt: Date;
}

export interface AITask {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  dueDate?: Date;
  alfaCoinReward: number;
}

// Grid модуль
export interface GridActivity {
  id: string;
  title: string;
  description: string;
  type: 'challenge' | 'quiz' | 'quest' | 'workshop';
  difficulty: 'easy' | 'medium' | 'hard';
  duration: number; // минуты
  participants: number;
  maxParticipants?: number;
  alfaCoinReward: number;
  startDate: Date;
  endDate: Date;
  status: 'upcoming' | 'active' | 'completed';
  tags: string[];
  progress?: number;
}

export interface GridTeam {
  id: string;
  activityId: string;
  members: GridMember[];
  score: number;
  rank: number;
}

export interface GridMember {
  userId: string;
  name: string;
  avatar?: string;
  score: number;
  joinedAt: Date;
}

// Youth Pass модуль
export interface YouthPassProfile {
  userId: string;
  digitalId: DigitalId;
  portfolio: Portfolio;
  roadmap: CareerRoadmap;
  privileges: Privilege[];
}

export interface DigitalId {
  qrCode: string;
  certificates: Certificate[];
  studentId?: string;
  workId?: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: Date;
  expiryDate?: Date;
  imageUrl: string;
  verificationUrl?: string;
}

export interface Portfolio {
  projects: Project[];
  achievements: Achievement[];
  skills: Skill[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  completionDate: Date;
  files: ProjectFile[];
  aiRecommendation?: string;
}

export interface ProjectFile {
  id: string;
  name: string;
  type: 'presentation' | 'document' | 'image' | 'video';
  url: string;
  size: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: string;
  earnedDate: Date;
  badgeUrl: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 1-10
  category: string;
  verifiedBy?: string;
}

export interface CareerRoadmap {
  id: string;
  userId: string;
  steps: RoadmapStep[];
  currentStep: number;
  completionPercentage: number;
}

export interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  type: 'goal' | 'course' | 'practice' | 'job';
  status: 'completed' | 'in_progress' | 'planned';
  estimatedDuration: number; // дни
  requirements: string[];
  resources: Resource[];
}

export interface Resource {
  id: string;
  title: string;
  type: 'link' | 'course' | 'book' | 'video';
  url: string;
  description?: string;
}

export interface Privilege {
  id: string;
  title: string;
  description: string;
  type: 'discount' | 'access' | 'cashback';
  value: string;
  validUntil: Date;
  qrCode?: string;
  partnerName: string;
  partnerLogo: string;
  isActive: boolean;
}

// Навигация
export type RootStackParamList = {
  Main: undefined;
  AIChat: undefined;
  AIGoals: undefined;
  GridFeed: undefined;
  GridActivity: { activityId: string };
  YouthPassProfile: undefined;
  YouthPassRoadmap: undefined;
  Wallet: undefined;
  Settings: undefined;
};

export type BottomTabParamList = {
  AI: undefined;
  Grid: undefined;
  YouthPass: undefined;
  Wallet: undefined;
};