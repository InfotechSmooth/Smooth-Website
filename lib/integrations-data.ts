import { Fingerprint, MapPin, Landmark, FileSpreadsheet, Webhook } from "lucide-react";

export type Integration = {
  icon: typeof Fingerprint;
  name: string;
  category: string;
  status: "available" | "on-request";
  description: string;
};

export const integrations: Integration[] = [
  {
    icon: Fingerprint,
    name: "Biometric Attendance Devices",
    category: "Attendance",
    status: "available",
    description:
      "Connect your existing biometric fingerprint or face-recognition devices directly to SmartPayroll. Punch data flows straight into attendance and leave, then through to payroll — no manual reconciliation.",
  },
  {
    icon: MapPin,
    name: "GPS & Location-Based Attendance",
    category: "Attendance",
    status: "available",
    description:
      "For field staff and multi-site teams, mobile GPS check-in/check-out ties attendance to location, synced in real time with the same attendance engine as biometric devices.",
  },
  {
    icon: Landmark,
    name: "Bank Transfer Integration",
    category: "Payments",
    status: "on-request",
    description:
      "Generate bank-ready salary transfer files in the format your bank requires, or connect directly for one-click disbursal, depending on your bank's integration support. Available for major Indian banks on request.",
  },
  {
    icon: FileSpreadsheet,
    name: "Excel Import/Export",
    category: "Data",
    status: "available",
    description:
      "Bulk upload employee and salary data via Excel with automatic PF/ESIC calculation, and export any report — payroll summaries, statutory filings, MIS — in Excel or PDF.",
  },
  {
    icon: Webhook,
    name: "Custom Integrations",
    category: "Data",
    status: "on-request",
    description:
      "Need SmartPayroll to talk to your existing accounting software, HRMS, or an internal system? We evaluate custom integration requests on a case-by-case basis for enterprise clients.",
  },
];
