export enum UserGoal {
  LOSE_FAT = 'Lose Fat',
  IMPROVE_ENDURANCE = 'Improve Endurance',
  BUILD_STRENGTH = 'Build Strength'
}

export interface User {
  name: string;
  email: string;
  goal?: UserGoal;
  isPremium: boolean;
}

export enum AppRoute {
  SIGNUP = '/',
  ONBOARDING = '/onboarding',
  DASHBOARD = '/dashboard',
  ACTIVITY = '/activity',
  SUMMARY = '/summary',
  COMMUNITY = '/community',
  PREMIUM = '/premium',
  PAYMENT = '/payment',
  SUCCESS = '/success',
  WORKOUT_PLAN = '/plan'
}

export interface NavItem {
  icon: any;
  label: string;
  route: AppRoute;
}