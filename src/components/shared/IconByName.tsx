import React from 'react';
import {
  Armchair,
  Award,
  BrickWall,
  Briefcase,
  Building,
  Building2,
  CarFront,
  ClipboardCheck,
  Compass,
  Cpu,
  Droplets,
  Factory,
  FileCheck2,
  Grid3x3,
  Hammer,
  HardHat,
  HeartPulse,
  Home,
  Hotel,
  Layers,
  MessageSquare,
  PaintRoller,
  Pipette,
  Ruler,
  ShieldCheck,
  Sparkles,
  Store,
  Warehouse,
  Wrench,
  Zap,
  type LucideProps,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  Armchair,
  Award,
  BrickWall,
  Briefcase,
  Building,
  Building2,
  CarFront,
  ClipboardCheck,
  Compass,
  Cpu,
  Droplets,
  Factory,
  FileCheck2,
  Grid3x3,
  Hammer,
  HardHat,
  HeartPulse,
  Home,
  Hotel,
  Layers,
  MessageSquare,
  PaintRoller,
  Pipette,
  Ruler,
  ShieldCheck,
  Sparkles,
  Store,
  Warehouse,
  Wrench,
  Zap,
};

export interface IconByNameProps extends LucideProps {
  name?: string;
}

export function IconByName({ name, ...props }: IconByNameProps) {
  const IconComponent = (name && ICON_MAP[name]) || Building2;
  return <IconComponent aria-hidden="true" {...props} />;
}
