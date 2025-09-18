
export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  impactMetrics: {
    label: string;
    value: string;
  }[];
  isHighlighted?: boolean;
  collectedAmount: number;
  targetAmount: number;
  donorCount: number;
  donationReasons?: string[];
  qrCodeUrl: string;
}

const generateQrCodeUrl = (projectId: string) => {
    const donatePath = `/donate?projectId=${projectId}`;
    // In a real app, you'd use the full production URL. For this prototype, the path is sufficient for the QR code.
    const urlToEncode = `https://muslim-charity-trust.web.app${donatePath}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(urlToEncode)}`;
}


export const projects: Project[] = [
  {
    id: "malabar-orphan-care",
    title: "Malabar Orphan & Education Trust",
    category: "Orphan Care",
    description: "Support the education, housing, and well-being of orphans in the Malabar region of Kerala.",
    longDescription:
      "The Prophet (PBUH) promised a place in Paradise beside him for the one who cares for an orphan. This project, managed by the Malabar Orphan & Education Trust, provides comprehensive support to orphaned children, ensuring they receive quality education, a safe home, and a path to a bright future.",
    impactMetrics: [
      { label: "children receiving full-time care", value: "350+" },
      { label: "students supported with educational scholarships", value: "1,200" },
      { label: "safe and nurturing home environments provided", value: "Multiple" },
    ],
    isHighlighted: true,
    collectedAmount: 85000,
    targetAmount: 120000,
    donorCount: 950,
    donationReasons: ['Sponsor an orphan', 'Provide education', 'Give Sadaqah Jariyah'],
    qrCodeUrl: generateQrCodeUrl("malabar-orphan-care"),
  },
  {
    id: "kozhikode-medical-aid",
    title: "Kozhikode Medical Aid Fund",
    category: "Medical Aid",
    description: "Provide free medical treatments, surgeries, and aid to the poor and needy in Kozhikode.",
    longDescription:
      "Access to healthcare is a fundamental right. The Kozhikode Medical Aid Fund is a lifeline for thousands who cannot afford critical medical care. Your donation can fund life-saving surgeries, provide essential medicines, and support patients through their recovery.",
    impactMetrics: [
      { label: "patients received free treatment", value: "25,000+" },
      { label: "major surgeries funded", value: "1,500" },
      { label: "community medical camps conducted", value: "120" },
    ],
    isHighlighted: true,
    collectedAmount: 210000,
    targetAmount: 300000,
    donorCount: 4200,
    donationReasons: ['Save a life', 'Fund a surgery', 'Provide medical relief'],
    qrCodeUrl: generateQrCodeUrl("kozhikode-medical-aid"),
  },
  {
    id: "wayanad-flood-relief",
    title: "Wayanad Flood Relief Initiative",
    category: "Emergency Aid",
    description: "Deliver urgent relief and long-term rehabilitation for families affected by floods in Wayanad.",
    longDescription:
      "The hilly district of Wayanad is often vulnerable to devastating floods and landslides. This initiative provides immediate relief like food, water, and shelter during crises, and works on long-term rehabilitation projects to rebuild homes and livelihoods for affected families.",
    impactMetrics: [
      { label: "families provided with emergency kits", value: "10,000" },
      { label: "homes rebuilt or repaired", value: "250" },
      { label: "livelihood support programs initiated", value: "50" },
    ],
    isHighlighted: true,
    collectedAmount: 65000,
    targetAmount: 100000,
    donorCount: 1800,
    donationReasons: ['Help flood victims', 'Rebuild a home', 'Provide emergency aid'],
    qrCodeUrl: generateQrCodeUrl("wayanad-flood-relief"),
  },
  {
    id: "kannur-housing-project",
    title: "Kannur Community Housing Project",
    category: "Sadaqah Jariyah",
    description: "Build safe and secure homes for homeless families in the Kannur district as a form of lasting charity.",
    longDescription:
      "A safe home is the foundation of a stable life. The Kannur Community Housing Project aims to build durable, modest homes for destitute families, protecting them from the elements and giving them the security to thrive. This is a powerful form of Sadaqah Jariyah.",
    impactMetrics: [
      { label: "homes built for the homeless", value: "150+" },
      { label: "families given a safe place to live", value: "150+" },
      { label: "community members involved in construction", value: "Volunteer-driven" },
    ],
    isHighlighted: false,
    collectedAmount: 190000,
    targetAmount: 250000,
    donorCount: 980,
    donationReasons: ['Build a home for the poor', 'Give Sadaqah Jariyah', 'Shelter a family'],
    qrCodeUrl: generateQrCodeUrl("kannur-housing-project"),
  },
  {
    id: "thrissur-education-scholarship",
    title: "Thrissur Girls' Education Scholarship",
    category: "Education",
    description: "Empower young women from underprivileged backgrounds in Thrissur with scholarships for higher education.",
    longDescription:
      "Educating a girl is educating a generation. This scholarship fund supports talented and driven young women from financially weak families in Thrissur to pursue their dreams of higher education, breaking the cycle of poverty and empowering future leaders.",
    impactMetrics: [
      { label: "scholarships awarded for higher education", value: "800+" },
      { label: "students supported to complete their degrees", value: "550" },
      { label: "fields of study funded", value: "Engineering, Medicine, Arts, Science" },
    ],
    isHighlighted: false,
    collectedAmount: 92000,
    targetAmount: 150000,
    donorCount: 1150,
    donationReasons: ['Educate a girl', 'Support higher education', 'Invest in the future'],
    qrCodeUrl: generateQrCodeUrl("thrissur-education-scholarship"),
  },
  {
    id: "ernakulam-food-program",
    title: "Ernakulam Food Distribution Program",
    category: "Zakat",
    description: "Provide daily, nutritious meals to the hungry and destitute in the urban areas of Ernakulam.",
    longDescription:
      "Prophet Muhammad (PBUH) said: 'The best of you are those who feed others.' This program operates in Ernakulam, providing thousands of hot, nutritious meals every day to laborers, the homeless, and families struggling to make ends meet. Your Zakat can help fight hunger.",
    impactMetrics: [
      { label: "meals served daily", value: "2,000+" },
      { label: "people fed since inception", value: "1,000,000+" },
      { label: "kitchens operating in the city", value: "3" },
    ],
    isHighlighted: false,
    collectedAmount: 78000,
    targetAmount: 110000,
    donorCount: 2300,
    donationReasons: ['Feed the hungry', 'Fulfill Zakat obligation', 'Fight poverty in Ernakulam'],
    qrCodeUrl: generateQrCodeUrl("ernakulam-food-program"),
  },
  {
    id: 'mukkam-muslim-orphanage',
    title: 'Mukkam Muslim Orphanage',
    category: 'Education',
    description: 'Providing care and education for orphaned children.',
    longDescription: 'Mukkam Muslim Orphanage is a leading institution for education and social welfare, providing quality education and a nurturing environment for orphans and underprivileged children.',
    impactMetrics: [
      { value: '500+', label: 'students enrolled' },
      { value: '100+', label: 'graduates pursuing higher education' },
      { value: '20+', label: 'extracurricular programs' },
    ],
    isHighlighted: false,
    collectedAmount: 803,
    targetAmount: 50000,
    donorCount: 450,
    donationReasons: ['Sponsor a child', 'Support education', 'General donation'],
    qrCodeUrl: generateQrCodeUrl("mukkam-muslim-orphanage"),
  },
  {
    id: 'jdt-islam-orphanage',
    title: 'JDT Islam Orphanage & School',
    category: 'Education',
    description: 'A leading institution for education and social welfare.',
    longDescription: 'JDT Islam Orphanage & School is a leading institution for education and social welfare, providing quality education and a nurturing environment for orphans and underprivileged children.',
    impactMetrics: [
      { value: '500+', label: 'students enrolled' },
      { value: '100+', label: 'graduates pursuing higher education' },
      { value: '20+', label: 'extracurricular programs' },
    ],
    isHighlighted: false,
    collectedAmount: 60000,
    targetAmount: 75000,
    donorCount: 450,
    donationReasons: ['Sponsor a child', 'Support education', 'General donation'],
    qrCodeUrl: generateQrCodeUrl("jdt-islam-orphanage"),
  }
];
