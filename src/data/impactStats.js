// Impact statistics data
// TODO: Connect to live database or CMS for real-time updates

export const impactStats = [
  {
    id: 1,
    value: "293,000+",
    label: "Volunteer Connections",
    description: "Healthcare professionals connected with service opportunities",
    icon: "users",
    color: "blue",
  },
  {
    id: 2,
    value: "191,000+",
    label: "Patient Connections",
    description: "Patients connected with volunteer healthcare services",
    icon: "heart",
    color: "teal",
  },
  {
    id: 3,
    value: "3,900+",
    label: "Partner Organizations",
    description: "NGOs, clinics, hospitals, and universities in our network",
    icon: "building",
    color: "green",
  },
  {
    id: 4,
    value: "12.5M+",
    label: "Opportunity Searches",
    description: "Healthcare volunteer opportunities searched on our platform",
    icon: "search",
    color: "navy",
  },
  {
    id: 5,
    value: "$1.7M+",
    label: "Donations Facilitated",
    description: "In charitable giving directed to healthcare programs",
    icon: "dollar",
    color: "gold",
  },
];

export const countryStats = [
  { country: "Guatemala", volunteers: 1240, patients: 18000, partners: 42 },
  { country: "Honduras", volunteers: 680, patients: 9500, partners: 28 },
  { country: "Mexico", volunteers: 520, patients: 7200, partners: 31 },
  { country: "El Salvador", volunteers: 310, patients: 4100, partners: 19 },
];

export const programImpact = [
  { program: "Medical Missions", impact: "45,000+ patient encounters", icon: "stethoscope" },
  { program: "Dental Outreach", impact: "12,000+ dental procedures", icon: "tooth" },
  { program: "Public Health Education", impact: "28,000+ community members reached", icon: "graduation" },
  { program: "Medical Supplies", impact: "2.4M+ supply items delivered", icon: "box" },
  { program: "Maternal & Child Health", impact: "8,500+ maternal visits supported", icon: "baby" },
];
