// Data contoh. Ganti dengan informasi resmi gym sebelum website dipublikasikan.
export const gym = {
  name: "IRON HOUSE",
  initials: "IH",
  whatsapp: "6280000000000", // Ganti dengan nomor WhatsApp resmi, format internasional tanpa +
  instagram: "#",
  facebook: "#",
  youtube: "#",
};

export const photos = {
  hero: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1500&q=85",
  strength: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=85",
  personal: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=700&q=85",
  hiit: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=700&q=85",
  conditioning: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=700&q=85",
  coach1: "https://images.unsplash.com/photo-1535713875002-d1d0cf377a4f?auto=format&fit=crop&w=600&q=85",
  coach2: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=85",
  coach3: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=600&q=85",
  team: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85",
};

export const programs = [
  { name: "STRENGTH TRAINING", description: "Build strength, improve technique, and train with purpose.", image: "strength", number: "01" },
  { name: "PERSONAL TRAINING", description: "One-on-one guidance built around your personal goals.", image: "personal", number: "02" },
  { name: "HIIT", description: "High-intensity sessions that challenge your limits.", image: "hiit", number: "03" },
  { name: "CONDITIONING", description: "Improve stamina, mobility, and total-body performance.", image: "conditioning", number: "04" },
];

export const coaches = [
  { name: "ALEX CHEN", role: "Strength & Conditioning Specialist", image: "coach1" },
  { name: "MARIA RODRIGUEZ", role: "Fitness & Wellness Trainer", image: "coach2" },
  { name: "DAVID PARK", role: "Performance Coach", image: "coach3" },
];

export const plans = [
  { name: "BASIC", price: "199K", features: ["Akses area gym", "1 sesi orientasi", "Loker member"] },
  { name: "PREMIUM", price: "299K", featured: true, features: ["Semua fasilitas Basic", "Kelas grup pilihan", "Konsultasi kebugaran", "Prioritas booking"] },
  { name: "ELITE", price: "449K", features: ["Semua fasilitas Premium", "2 sesi personal training", "Evaluasi progres", "Guest pass"] },
];

export const testimonials = [
  { quote: "“Latihannya jadi lebih terarah. Fasilitasnya lengkap dan suasananya bikin semangat.”", name: "RIZKY", since: "Member sejak 2025" },
  { quote: "“Coach sangat membantu saya membangun rutinitas dan konsisten mencapai target.”", name: "NADIA", since: "Member sejak 2025" },
  { quote: "“Tempat yang nyaman untuk berkembang. Progres saya terasa dari bulan ke bulan.”", name: "ANDI", since: "Member sejak 2024" },
];

export const whatsappUrl = () =>
  `https://wa.me/${gym.whatsapp}?text=${encodeURIComponent("Halo, saya tertarik bergabung dengan gym.")}`;
