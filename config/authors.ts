export type AuthorProfile = {
  slug: string;
  name: string;
  title: string;
  titleEn: string;
  education: string;
  educationEn: string;
  experienceYears: string;
  specialties: string[];
  specialtiesEn: string[];
  sectors: string[];
  sectorsEn: string[];
  bio: string;
  bioEn: string;
  /** [DOLDUR: LinkedIn URL] */
  linkedinUrl?: string;
  /** [DOLDUR: fotoğraf yolu – public/authors/<slug>.jpg] */
  avatarUrl?: string;
};

export const authors: AuthorProfile[] = [
  {
    slug: "torqyx-muhendislik",
    name: "[DOLDUR: Yazar Adı Soyadı]",
    title: "Makine Mühendisi / Platform Geliştiricisi",
    titleEn: "Mechanical Engineer / Platform Developer",
    education: "[DOLDUR: Üniversite, Bölüm ve Mezuniyet Yılı]",
    educationEn: "[DOLDUR: University, Department, Graduation Year]",
    experienceYears: "[DOLDUR: Deneyim Yılı]",
    specialties: [
      "Makine Elemanları ve Güç Aktarma",
      "ISO Tolerans Sistemleri ve Bağlantı Elemanları",
      "Akışkanlar ve Boru Basınç Kaybı Hesapları",
    ],
    specialtiesEn: [
      "Machine Elements & Power Transmission",
      "ISO Tolerances & Bolted Joints",
      "Fluid Mechanics & Pipe Pressure Loss",
    ],
    sectors: ["[DOLDUR: Çalışılan Sektörler — örn. Makine İmalat, Otomasyon]"],
    sectorsEn: ["[DOLDUR: Industry Sectors — e.g. Machine Design, Automation]"],
    bio: "[DOLDUR: Türkçe biyografi – eğitim, uzmanlık alanları, deneyim yılı, varsa yayınlar]",
    bioEn: "[DOLDUR: English biography – education, areas of expertise, years of experience, publications if any]",
    linkedinUrl: "[DOLDUR: https://www.linkedin.com/in/...]",
    avatarUrl: "/authors/torqyx-muhendislik.jpg",
  },
];

export const getAuthorBySlug = (slug: string): AuthorProfile | undefined =>
  authors.find((a) => a.slug === slug);
