import {
  Facebook,
  FileText,
  Instagram,
  Linkedin,
  Pin,
  RefreshCw,
  Twitter,
  Youtube,
  Globe,
  Zap,
  type LucideProps,
} from "lucide-react-redesign";

import type { Service } from "@/lib/redesign/types/service";

const serviceIcons = {
  "file-text": FileText,
  zap: Zap,
  refresh: RefreshCw,
} as const;

export function ServiceIcon({
  name,
  ...props
}: { name: Service["icon"] } & LucideProps) {
  const Icon = serviceIcons[name];

  return <Icon strokeWidth={1.75} {...props} />;
}

// Social media icons mapped using Laravel platform values.
const socialIcons: Record<string, React.ComponentType<LucideProps>> = {
  facebook: Facebook,
  instagram: Instagram,
  x: Twitter,
  linkedin: Linkedin,
  youtube: Youtube,
  pinterest: Pin,
  other: Globe,
};

export function SocialIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = socialIcons[name?.toLowerCase()] || Globe;

  return <Icon strokeWidth={1.75} {...props} />;
}
