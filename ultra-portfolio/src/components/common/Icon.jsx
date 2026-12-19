import React from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Copy,
  ExternalLink,
  Globe,
  Grid2x2,
  Lightbulb,
  List,
  Mail,
  MapPin,
  Menu,
  PenTool,
  Phone,
  Search,
  Send,
  Server,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";

const iconMap = {
  arrowUpRight: ArrowUpRight,
  arrowRight: ArrowRight,
  arrowDown: ArrowDown,
  check: Check,
  chevronDown: ChevronDown,
  code: Code2,
  copy: Copy,
  globe: Globe,
  lightbulb: Lightbulb,
  mail: Mail,
  menu: Menu,
  close: X,
  external: ExternalLink,
  mapPin: MapPin,
  pen: PenTool,
  phone: Phone,
  search: Search,
  send: Send,
  server: Server,
  spark: Sparkles,
  terminal: Terminal,
  grid: Grid2x2,
  list: List,
};

const brandPaths = {
  github: (
    <>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.7-1.6 6.7-7A5.5 5.5 0 0 0 19.2 3.7 5.1 5.1 0 0 0 19.1 0S17.8-.4 15 1.5a13.4 13.4 0 0 0-6 0C6.2-.4 4.9 0 4.9 0a5.1 5.1 0 0 0-.1 3.7A5.5 5.5 0 0 0 3.3 7.5c0 5.4 3.4 6.6 6.7 7A4.8 4.8 0 0 0 9 18v4" />
      <path d="M9 18c-4.5 2-5-2-7-2" />
    </>
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
};

const Icon = ({ name, size = 18, strokeWidth = 1.65, className = "" }) => {
  if (brandPaths[name]) {
    return (
      <svg
        className={className}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {brandPaths[name]}
      </svg>
    );
  }

  const LucideIcon = iconMap[name] || Code2;
  return <LucideIcon size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
};

export default Icon;
