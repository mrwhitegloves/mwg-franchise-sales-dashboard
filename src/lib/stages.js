// Stage colours: set in the admin dashboard (Settings → Lead stages & tags) and sent by /meta.
// GROUP is the fallback for the built-in franchise stages until /meta has loaded.
const GROUP = {
  new_lead: "slate", assigned: "slate",
  contact_attempted: "sky", connected: "sky",
  qualified: "indigo", interested: "indigo",
  meeting_scheduled: "violet", meeting_completed: "violet", plan_discussed: "violet",
  proposal_shared: "amber", negotiation: "amber",
  payment_pending: "orange", payment_received: "green",
  kyc_pending: "teal", kyc_completed: "teal", onboarding: "teal", activated: "green",
};
export const COLOR_CLASSES = {
  slate: "bg-slate-100 text-slate-700 border-slate-200",
  red: "bg-red-50 text-red-700 border-red-200",
  orange: "bg-orange-50 text-orange-700 border-orange-200",
  amber: "bg-amber-50 text-amber-800 border-amber-200",
  lime: "bg-lime-50 text-lime-800 border-lime-200",
  green: "bg-emerald-50 text-emerald-700 border-emerald-200",
  teal: "bg-teal-50 text-teal-700 border-teal-200",
  sky: "bg-sky-50 text-sky-700 border-sky-200",
  blue: "bg-blue-50 text-blue-700 border-blue-200",
  indigo: "bg-indigo-50 text-indigo-700 border-indigo-200",
  violet: "bg-violet-50 text-violet-700 border-violet-200",
  pink: "bg-pink-50 text-pink-700 border-pink-200",
};
let STAGE_COLOR = {};
/** Called when /meta arrives */
export const rememberStages = (stages = []) => { STAGE_COLOR = Object.fromEntries(stages.map((s) => [s.key, s.color])); };
export const stageClass = (key) => COLOR_CLASSES[STAGE_COLOR[key] || GROUP[key] || "slate"] || COLOR_CLASSES.slate;
export const colorClass = (c) => COLOR_CLASSES[c] || COLOR_CLASSES.slate;

export const BAND = {
  immediate: { label: "Immediate", className: "bg-red-600 text-white" },
  hot: { label: "Hot", className: "bg-orange-500 text-white" },
  qualified: { label: "Qualified", className: "bg-indigo-100 text-indigo-700" },
  nurture: { label: "Nurture", className: "bg-slate-100 text-slate-600" },
  low: { label: "Low", className: "bg-slate-100 text-slate-500" },
};

export const PRIORITY = {
  URGENT: "bg-red-100 text-red-700",
  HIGH: "bg-orange-100 text-orange-700",
  MEDIUM: "bg-amber-50 text-amber-700",
  LOW: "bg-slate-100 text-slate-600",
};

export const FILTER_LABELS = {
  all: "All", new: "New", hot: "Hot", contacted: "Contacted", qualified: "Qualified", meeting: "Meeting",
  proposal: "Proposal", payment_pending: "Payment Pending", won: "Won", lost: "Lost", overdue: "Overdue",
};

export const ROLE_LABEL = {
  FRANCHISE_SALES_EXECUTIVE: "Sales Executive",
  FRANCHISE_SALES_MANAGER: "Sales Manager",
  ADMIN: "Admin",
};
