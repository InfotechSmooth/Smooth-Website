import {
  Cloud,
  Monitor,
  ShieldCheck,
  Calculator,
  Camera,
  LucideIcon,
  Building2,
  Users,
  BarChart3,
  CalendarClock,
  HardDrive,
  FileText,
  Lock,
  Zap,
  Receipt,
  BookOpen,
  Package,
  ShoppingCart,
  Landmark,
  FileBarChart,
  ClipboardList,
  Wallet,
  ServerCog,
  DownloadCloud,
} from "lucide-react";
import { Product } from "./data";

export const productIcons: Record<Product["icon"], LucideIcon> = {
  cloud: Cloud,
  monitor: Monitor,
  "shield-check": ShieldCheck,
  calculator: Calculator,
  camera: Camera,
};

export type HighlightIconKey =
  | "cloud"
  | "shield-check"
  | "building"
  | "users"
  | "chart"
  | "calendar-clock"
  | "hard-drive"
  | "file-text"
  | "lock"
  | "zap"
  | "receipt"
  | "book-open"
  | "package"
  | "cart"
  | "landmark"
  | "file-bar-chart"
  | "clipboard"
  | "wallet"
  | "server"
  | "download-cloud"
  | "camera"
  | "monitor";

export const highlightIcons: Record<HighlightIconKey, LucideIcon> = {
  cloud: Cloud,
  "shield-check": ShieldCheck,
  building: Building2,
  users: Users,
  chart: BarChart3,
  "calendar-clock": CalendarClock,
  "hard-drive": HardDrive,
  "file-text": FileText,
  lock: Lock,
  zap: Zap,
  receipt: Receipt,
  "book-open": BookOpen,
  package: Package,
  cart: ShoppingCart,
  landmark: Landmark,
  "file-bar-chart": FileBarChart,
  clipboard: ClipboardList,
  wallet: Wallet,
  server: ServerCog,
  "download-cloud": DownloadCloud,
  camera: Camera,
  monitor: Monitor,
};
