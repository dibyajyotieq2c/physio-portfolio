const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

export const doctorData = {
  name: "Dr. Arjun Malhotra",
  shortName: "Dr. Arjun Malhotra",
  credentials: "PT",
  title: "Consultant Physiotherapist",
  clinicName: "Malhotra Physiotherapy",
  city: "Bengaluru",
  locationLabel: "Physiotherapy · Bengaluru",
  tagline: "Move without pain.",
  taglineAccent: "Live without limits.",
  heroTitle: "Expert Physiotherapy in",
  heroSummary:
    "Pain has a cause. Dr. Arjun Malhotra finds it in a focused assessment and starts treatment with a clear plan. He works with back pain, sciatica, sports injuries, and post-surgical recovery for patients across Bengaluru.",
  yearsExperience: "14+",
  patientsHelped: "3,500+",
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappHref: "https://wa.me/919876543210",
  email: "clinic@malhotraphysio.example",
  emailHref: "mailto:clinic@malhotraphysio.example",
  address: "42 Care Street, Indiranagar, Bengaluru 560038",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Indiranagar%20Bengaluru&t=&z=14&ie=UTF8&iwloc=&output=embed",
  hours: [
    { day: "Monday – Saturday", time: "9:00 AM – 7:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
  portrait: asset("/images/doctor/portrait.jpg"),
  heroImage: asset("/images/treatments/sports.jpg"),
  aboutImage: asset("/images/doctor/portrait.jpg"),
  clinicImage: asset("/images/treatments/manual.jpg"),
  about: {
    eyebrow: "About the consultant",
    heading: "A practice built on one principle.",
    paragraphs: [
      "Dr. Arjun Malhotra has spent fourteen years treating patients with the same precision he would expect for his own family. His clinic is built for hospital-grade rehabilitation in a setting that still feels personal, with every plan reviewed by a senior clinician.",
      "Trained in musculoskeletal and sports physiotherapy, and certified in manual therapy and exercise rehabilitation, he focuses on three clinical areas: back pain and sciatica, sports injury recovery, and post-surgical rehabilitation.",
      "Every treatment plan is explained in plain language. No patient is handed a generic sheet of exercises and sent home without a reason for each step.",
    ],
    quote: "I treat the cause, not the symptom. Every plan I write is one I would give my own family.",
    highlights: [
      { value: "BPT, MPT", label: "Orthopaedic physiotherapy" },
      { value: "14+ Years", label: "Clinical experience in MSK and sports rehab" },
      { value: "MIAP", label: "Member, Indian Assoc. of Physiotherapists" },
      { value: "3,500+", label: "Patients guided through recovery" },
      { value: "IASTM", label: "Certified manual-therapy specialist" },
      { value: "1:1", label: "Assessment-led clinic sessions" },
    ],
  },
  pathways: [
    {
      label: "In clinic",
      title: "Clinical Physiotherapy",
      description: "One-to-one assessment and hands-on care at the Bengaluru clinic.",
      image: asset("/images/treatments/manual.jpg"),
    },
    {
      label: "Recovery",
      title: "Exercise Rehabilitation",
      description: "Milestone-based strength and mobility work that continues beyond the first visit.",
      image: asset("/images/gallery/exercise.jpg"),
    },
    {
      label: "Education",
      title: "Clear Home Guidance",
      description: "Practical advice on posture, load, and daily habits so progress holds between sessions.",
      image: asset("/images/gallery/rehab.jpg"),
    },
  ],
  expertise: [
    {
      title: "Back Pain & Sciatica",
      description:
        "Assessment-led care for disc-related pain, sciatica, and stubborn low-back stiffness, using manual therapy and progressive loading.",
      image: asset("/images/treatments/manual.jpg"),
    },
    {
      title: "Sports Injury Rehab",
      description:
        "Return-to-sport plans for sprains, overuse injuries, and post-ACL recovery, with strength and control restored in stages.",
      image: asset("/images/treatments/sports.jpg"),
    },
    {
      title: "Post-Surgical Recovery",
      description:
        "Structured rehabilitation after knee, shoulder, and spine procedures, focused on range, strength, and confident movement.",
      image: asset("/images/treatments/neuro.jpg"),
    },
  ],
  treatments: [
    {
      title: "Manual Therapy",
      description: "Hands-on joint and soft-tissue techniques to ease pain and restore movement.",
      image: asset("/images/treatments/manual.jpg"),
    },
    {
      title: "Spine & Posture Care",
      description: "Targeted work for neck strain, desk-related pain, and recurring postural overload.",
      image: asset("/images/gallery/exercise.jpg"),
    },
    {
      title: "Sports Conditioning",
      description: "Gym-to-field progressions that rebuild power, balance, and injury resilience.",
      image: asset("/images/treatments/sports.jpg"),
    },
    {
      title: "Neuro & Balance Rehab",
      description: "Guided practice for coordination, gait, and confidence after neurological change.",
      image: asset("/images/treatments/neuro.jpg"),
    },
  ],
  gallery: [
    { title: "Consultation", image: asset("/images/doctor/portrait.jpg") },
    { title: "Manual therapy", image: asset("/images/treatments/manual.jpg") },
    { title: "Rehab studio", image: asset("/images/gallery/exercise.jpg") },
    { title: "Strength work", image: asset("/images/treatments/neuro.jpg") },
    { title: "Sports rehab", image: asset("/images/treatments/sports.jpg") },
    { title: "Recovery guidance", image: asset("/images/gallery/rehab.jpg") },
  ],
  faqs: [
    {
      question: "What conditions does Dr. Arjun Malhotra treat?",
      answer:
        "His practice focuses on back pain, sciatica, neck strain, sports injuries, post-surgical recovery, and mobility problems that limit daily life.",
    },
    {
      question: "Is this website used to book appointments?",
      answer:
        "No. This website is for information and advertising. To arrange a visit, call or WhatsApp the clinic directly.",
    },
    {
      question: "What should I bring to the first visit?",
      answer:
        "Bring any recent scans or reports, a list of medicines, and comfortable clothing that allows movement assessment.",
    },
    {
      question: "Where is the clinic located?",
      answer:
        "The clinic is in Indiranagar, Bengaluru. Full address, hours, and contact details are listed in the contact section.",
    },
  ],
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Expertise", href: "#expertise" },
    { label: "Treatments", href: "#treatments" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ],
};
