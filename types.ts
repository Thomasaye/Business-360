import { LucideIcon } from 'lucide-react';

export interface Step {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Advantage {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Feature {
  id: number;
  text: string;
}

export interface Testimonial {
  id: number;
  content: string;
  author: string;
  role: string;
  establishment: string;
}