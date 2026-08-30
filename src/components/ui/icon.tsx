import React from 'react';
import type { LucideProps } from 'lucide-react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Bus,
  CalendarCheck,
  Castle,
  CircleAlert,
  Cookie,
  Footprints,
  HeartHandshake,
  Mail,
  MapPin,
  MapPinned,
  Menu,
  MessageCircle,
  MessageSquare,
  Phone,
  Puzzle,
  Quote,
  Route,
  Sparkles,
  Star,
  Swords,
  Ticket,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react';

interface IconProps extends LucideProps {
  name: string;
  fallback?: string;
}

const registry: Record<string, React.FC<LucideProps>> = {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Bus,
  CalendarCheck,
  Castle,
  CircleAlert,
  Cookie,
  Footprints,
  HeartHandshake,
  Mail,
  MapPin,
  MapPinned,
  Menu,
  MessageCircle,
  MessageSquare,
  Phone,
  Puzzle,
  Quote,
  Route,
  Sparkles,
  Star,
  Swords,
  Ticket,
  Users,
  UtensilsCrossed,
  X,
};

const Icon: React.FC<IconProps> = ({ name, fallback = 'CircleAlert', ...props }) => {
  const Component = registry[name] || registry[fallback] || CircleAlert;
  return <Component {...props} />;
};

export default Icon;
