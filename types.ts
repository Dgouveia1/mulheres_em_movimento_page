export enum AppView {
  LANDING = 'LANDING',
  DASHBOARD = 'DASHBOARD'
}

export enum DashboardTab {
  FITFLIX = 'FITFLIX',
  FITGRAN = 'FITGRAN',
  PROGRESS = 'PROGRESS',
  RECIPES = 'RECIPES'
}

export interface Workout {
  id: string;
  title: string;
  duration: string;
  level: string;
  image: string;
  category: string;
}

export interface SocialPost {
  id: string;
  user: string;
  avatar: string;
  image: string;
  likes: number;
  description: string;
  timeAgo: string;
}