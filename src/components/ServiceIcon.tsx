import {
  ArrowDownToLine,
  BatteryCharging,
  ClipboardCheck,
  PlugZap,
  ShieldCheck,
  Sun,
  Wrench,
  Zap,
} from 'lucide-react';
import type { EngineeringService } from '../data/services';

interface ServiceIconProps {
  name: EngineeringService['iconName'];
  className?: string;
}

export function ServiceIcon({ name, className = 'h-5 w-5' }: ServiceIconProps) {
  switch (name) {
    case 'EvCharger':
      return <PlugZap className={className} aria-hidden="true" />;
    case 'Zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'Ground':
      return <ArrowDownToLine className={className} aria-hidden="true" />;
    case 'Sun':
      return <Sun className={className} aria-hidden="true" />;
    case 'BatteryCharging':
      return <BatteryCharging className={className} aria-hidden="true" />;
    case 'Wrench':
      return <Wrench className={className} aria-hidden="true" />;
    case 'ClipboardCheck':
      return <ClipboardCheck className={className} aria-hidden="true" />;
  }
}
