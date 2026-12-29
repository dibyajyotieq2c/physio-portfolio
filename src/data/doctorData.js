const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

export const doctorData = {
  name: "Dr. Sugata Adhikary",
  shortName: "Dr. Sugata Adhikary",
  credentials: "PT",
  title: "Consultant Physiotherapist",
  clinicName: "Sugata Adhikary Physiotherapy",
  city: "Barasat",
  locationLabel: "Physiotherapy · Barasat",
  tagline: "Move without pain.",
  taglineAccent: "Live without limits.",
  heroTitle: "Expert Physiotherapy in",
  heroSummary:
    "Pain has a cause. Dr. Sugata Adhikary finds it in a focused assessment and starts treatment with a clear plan. He works with back pain, sciatica, sports injuries, and post-surgical recovery for patients across Barasat.",
  yearsExperience: "14+",
  patientsHelped: "3,500+",
  phone: "+91 79471 05074",
  phoneHref: "tel:+917947105074",
  whatsappHref: "https://wa.me/917947105074",
  email: "clinic@malhotraphysio.example",
  emailHref: "mailto:clinic@malhotraphysio.example",
  address: "44a, Kazipara, Rathtala Road, Barasat, Kolkata-700124, West Bengal",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=22.718667,88.504444&t=&z=16&ie=UTF8&iwloc=&output=embed",
  hours: [
    { day: "Monday – Saturday", time: "5:00 PM – 7:00 PM" },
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
      "Dr. Sugata Adhikary has spent fourteen years treating patients with the same precision he would expect for his own family. His clinic is built for hospital-grade rehabilitation in a setting that still feels personal, with every plan reviewed by a senior clinician.",
      "Trained in musculoskeletal physiotherapy, he treats knee pain, osteoporosis, spinal problems, wrist and hip pain, and supports recovery with taping, traction, bandaging, balance training, postural training, and ergonomic training.",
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
      description: "One-to-one assessment and hands-on care at the Barasat clinic.",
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
      title: "Knee Pain Treatment",
      description:
        "Assessment-led care for knee pain, stiffness, and reduced confidence with walking, stairs, and daily movement.",
      image: asset("/images/treatments/knee-pain.png"),
    },
    {
      title: "Osteoporosis Treatment",
      description:
        "Guided exercise and movement advice to support bone health, posture, and safer daily activity.",
      image: asset("/images/treatments/osteoporosis.png"),
    },
    {
      title: "Taping",
      description:
        "Supportive taping to ease strain, improve joint awareness, and help movement during recovery.",
      image: asset("/images/treatments/taping.jpg"),
    },
    {
      title: "Traction",
      description:
        "Controlled traction techniques used to reduce pressure and ease pain in selected spine conditions.",
      image: asset("/images/treatments/traction.jpg"),
    },
    {
      title: "Bandaging",
      description:
        "Supportive bandaging to protect injured areas, limit swelling, and allow safer movement.",
      image: asset("/images/treatments/bandaging.jpg"),
    },
    {
      title: "Spinal Therapy",
      description:
        "Hands-on and exercise-based care for neck and back pain, stiffness, and spinal mobility.",
      image: asset("/images/doctor/clinic.jpg"),
    },
    {
      title: "Wrist Problems",
      description:
        "Treatment for wrist pain, strain, and reduced grip or movement after injury or overuse.",
      image: asset("/images/treatments/wrist.jpg"),
    },
    {
      title: "Balance Training",
      description:
        "Guided practice to improve steadiness, coordination, and confidence during standing and walking.",
      image: asset("/images/treatments/neuro.jpg"),
    },
    {
      title: "Postural Training",
      description:
        "Posture assessment and corrective exercise to reduce strain from sitting, standing, and daily habits.",
      image: asset("/images/gallery/exercise.jpg"),
    },
    {
      title: "Ergonomic Training",
      description:
        "Practical advice on workstation setup, lifting, and daily positions that reduce repeated overload.",
      image: asset("/images/treatments/ergonomic.png"),
    },
    {
      title: "Hip Pain Treatment",
      description:
        "Care for hip pain and stiffness, with a focus on mobility, strength, and comfortable walking.",
      image: asset("/images/treatments/hip-pain.jpg"),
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
      question: "What conditions does Dr. Sugata Adhikary treat?",
      answer:
        "His practice includes knee pain, osteoporosis, taping, traction, bandaging, spinal therapy, wrist problems, balance training, postural training, ergonomic training, and hip pain treatment.",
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
        "The clinic is at 44a, Kazipara, Rathtala Road, Barasat, Kolkata-700124, West Bengal. Full address, hours, and contact details are listed in the contact section.",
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
