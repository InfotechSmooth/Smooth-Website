import { Lock, DatabaseBackup, KeyRound, ServerCog, FileCheck2, Users, ShieldAlert, AlertTriangle } from "lucide-react";

export const securityPillars = [
  { icon: Lock, title: "Data protection requirements", description: "Confirm encryption arrangements for your deployment, including data in transit and stored records, during procurement." },
  { icon: KeyRound, title: "Role-based access control", description: "Review user roles, permission configuration and access to payroll and employee records with your administrator and our team." },
  { icon: DatabaseBackup, title: "Backup and recovery planning", description: "Review backup schedules, retention, restoration procedures and responsibilities before choosing a deployment. Desktop payroll includes local backup and restore functionality." },
  { icon: ServerCog, title: "Service availability", description: "Cloud service availability and support commitments are set out in your applicable customer agreement. Ask our team for current service terms." },
  { icon: FileCheck2, title: "Statutory reporting support", description: "Our payroll products support PF, ESIC, TDS and PT workflows. Confirm current statutory requirements with the appropriate authority before submission." },
  { icon: Users, title: "Local and cloud deployment options", description: "SmartPayroll Desktop supports local data management. Confirm storage, access and recovery arrangements for your chosen deployment." },
];

export const dataHandling = [
  "Define access permissions for payroll, bank details and employee records.",
  "Confirm applicable data protection arrangements for your deployment.",
  "Choose local or cloud deployment to suit your business requirements.",
  "Review backup retention and test restoration procedures with your team.",
  "Contact our team for current service and security documentation.",
];

export const complianceNote = {
  title: "Security and procurement documentation",
  body: "If your procurement process requires a security questionnaire, data processing agreement or certification evidence, contact us to discuss the applicable documentation. No formal certification is implied by this page.",
};
export const icons = { ShieldAlert, AlertTriangle };
