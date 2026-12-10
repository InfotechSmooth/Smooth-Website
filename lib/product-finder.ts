/**
 * Guided "Product Finder" conversation for the website assistant.
 *
 * This is a fixed decision tree, not a generative AI: every question, answer
 * and recommendation is defined here, and all product names, taglines and
 * features shown to visitors are read from lib/data.ts, so the assistant can
 * only say what the site already says. It makes no network calls and stores
 * nothing.
 *
 * To change the conversation, edit `nodes` below. Each option either leads to
 * another node (`next`) or ends in a result (`result`).
 */

export type FinderResult =
  | {
      kind: "products";
      /** Product slugs from lib/data.ts, best match first. */
      slugs: string[];
      /** One or two sentences on why, using wording the site already uses. */
      reason: string;
    }
  | { kind: "pricing" }
  | { kind: "overview" };

export type FinderOption = {
  label: string;
  next?: string;
  result?: FinderResult;
};

export type FinderNode = {
  prompt: string;
  options: FinderOption[];
};

export const START_NODE = "start";

export const nodes: Record<string, FinderNode> = {
  start: {
    prompt: "Hi! I can help you find the right Smooth Infotech product. What are you looking for?",
    options: [
      { label: "Payroll & HR for my team", next: "payroll" },
      {
        label: "PF & ESIC compliance",
        result: {
          kind: "products",
          slugs: ["smartpfesic"],
          reason:
            "SmartPFESIC is built specifically for PF and ESIC: it calculates employee and employer contributions, generates monthly challans and exports ECR files in EPFO-ready format.",
        },
      },
      {
        label: "Accounting & GST",
        result: {
          kind: "products",
          slugs: ["smartfa"],
          reason:
            "SmartFA covers double-entry accounting with GST invoicing and GSTR-1 / GSTR-3B returns, plus TDS, multi-company support and inventory tracking across godowns.",
        },
      },
      {
        label: "Running a photo lab or studio",
        result: {
          kind: "products",
          slugs: ["smartpls"],
          reason:
            "SmartPLS is made for photo labs: counter billing, lab operations, dealer accounts and complete accounting in one product.",
        },
      },
      { label: "How does pricing work?", result: { kind: "pricing" } },
      { label: "I'm not sure yet", result: { kind: "overview" } },
    ],
  },

  payroll: {
    prompt: "How would you like to run payroll?",
    options: [
      {
        label: "Online, from any device",
        result: {
          kind: "products",
          slugs: ["smartpayroll-cloud"],
          reason:
            "SmartPayroll Cloud is fully hosted and browser-based, so there are no servers or installations, and there is a mobile app for iOS and Android.",
        },
      },
      {
        label: "On my own Windows computer, even offline",
        result: {
          kind: "products",
          slugs: ["smartpayroll-desktop"],
          reason:
            "SmartPayroll Desktop is a Windows application that runs entirely on your local machine, works 100% offline and keeps your payroll data on your own infrastructure.",
        },
      },
      { label: "I'm not sure which is better", next: "payroll-choose" },
    ],
  },

  "payroll-choose": {
    prompt: "What matters most to you?",
    options: [
      {
        label: "Using it from different places or on mobile",
        result: {
          kind: "products",
          slugs: ["smartpayroll-cloud"],
          reason:
            "SmartPayroll Cloud lets you log in from any device and location, and employees can view payslips, attendance and leave from any device.",
        },
      },
      {
        label: "Attendance, leave and employee self-service",
        result: {
          kind: "products",
          slugs: ["smartpayroll-cloud"],
          reason:
            "SmartPayroll Cloud includes attendance and leave management and an employee self-service dashboard.",
        },
      },
      {
        label: "Keeping data on my own computer",
        result: {
          kind: "products",
          slugs: ["smartpayroll-desktop"],
          reason:
            "SmartPayroll Desktop keeps your payroll data on your own infrastructure, with built-in backup, restore and data encryption utilities.",
        },
      },
      {
        label: "Processing large teams in bulk",
        result: {
          kind: "products",
          slugs: ["smartpayroll-desktop", "smartpayroll-cloud"],
          reason:
            "SmartPayroll Desktop is built around fast bulk salary processing. SmartPayroll Cloud is the hosted alternative if you'd rather not manage a computer.",
        },
      },
      {
        label: "Show me both",
        result: {
          kind: "products",
          slugs: ["smartpayroll-cloud", "smartpayroll-desktop"],
          reason:
            "Cloud is hosted and works from any device; Desktop runs on your own Windows computer and works offline.",
        },
      },
    ],
  },
};
