import {
  Lock,
  DatabaseBackup,
  KeyRound,
  ShieldAlert,
  ServerCog,
  FileCheck2,
  Users,
  AlertTriangle,
} from "lucide-react";

export const securityPillars = [
  {
    icon: Lock,
    title: "Encryption in transit & at rest",
    description:
      "Employee and payroll data is encrypted both while it moves between your browser and our servers, and while it's stored — so a data breach elsewhere doesn't expose readable payroll records.",
  },
  {
    icon: KeyRound,
    title: "Role-based access control",
    description:
      "HR, Finance, Admin and Employee roles each see only what they need. Salary data, PF/ESIC numbers and personal documents are restricted by permission, not just by login.",
  },
  {
    icon: DatabaseBackup,
    title: "Regular automated backups",
    description:
      "SmartPayroll Cloud and SmartPFESIC Cloud maintain regular database backups to prevent data loss and enable quick recovery in case of system failure. Desktop deployments include a local backup & restore utility.",
  },
  {
    icon: ServerCog,
    title: "99.9% uptime SLA",
    description:
      "SmartPayroll Cloud is built for reliability — real-time sync, monitored infrastructure, and a service-level commitment so payroll runs on schedule.",
  },
  {
    icon: FileCheck2,
    title: "Statutory compliance by design",
    description:
      "PF, ESIC, TDS, and PT calculations follow current government rules. Every regulation change is pushed as a free update, so your compliance posture never lags behind the law.",
  },
  {
    icon: Users,
    title: "Data ownership stays with you",
    description:
      "On SmartPayroll Desktop and other on-premise deployments, your payroll data lives entirely on your own infrastructure — we never hold a copy.",
  },
];

export const dataHandling = [
  "Employee personal data (salary, PF/UAN, bank details) is only accessible to roles explicitly granted permission by your admin.",
  "Data transmitted between your browser and our cloud platform is encrypted using industry-standard protocols.",
  "Desktop deployments store data locally on your infrastructure — nothing is transmitted to Smooth Infotech's servers unless you opt into cloud sync.",
  "Backups are taken on a scheduled basis and stored securely, with a documented recovery process.",
  "Access to production systems is restricted to authorized Smooth Infotech personnel on a need-to-know basis.",
];

export const complianceNote = {
  title: "Working toward formal certification",
  body:
    "We follow security and data-handling practices aligned with common industry standards. We're actively evaluating formal certifications (such as ISO 27001) as the company scales — this page will be updated as those are completed. If your procurement process requires specific documentation (security questionnaires, DPAs, etc.), contact us and we'll work through it with you directly.",
};

export const icons = { ShieldAlert, AlertTriangle };
