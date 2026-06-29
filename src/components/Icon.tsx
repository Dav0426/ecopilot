import {
  Inbox, ReceiptText, BookOpen, Users, Workflow, ListChecks, Cpu, Sparkles, Boxes,
  ClipboardCheck, Clock, TrendingUp, Lightbulb,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  Inbox, ReceiptText, BookOpen, Users, Workflow, ListChecks, Cpu, Sparkles, Boxes,
  ClipboardCheck, Clock, TrendingUp, Lightbulb,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = MAP[name] || Workflow;
  return <C className={className} />;
}
