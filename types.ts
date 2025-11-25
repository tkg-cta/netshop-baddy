import { LucideIcon } from 'lucide-react';

export interface OptionPlan {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  badge: string;
}

export interface PlanSelection {
  basic: boolean;
  options: string[];
}