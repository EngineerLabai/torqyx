export type AuthorProfile = {
  slug: string;
  name: string;
  title: string;
  titleEn: string;
  specialties: string[];
  specialtiesEn: string[];
  scopeNote: string;
  scopeNoteEn: string;
  bio: string;
  bioEn: string;
};

export const authors: AuthorProfile[] = [
  {
    slug: "torqyx-muhendislik",
    name: "TORQYX Mühendislik",
    title: "Bağımsız Makine Mühendisi & Platform Geliştiricisi",
    titleEn: "Independent Mechanical Engineer & Platform Developer",
    specialties: [
      "Makine Elemanları ve Güç Aktarma",
      "ISO Tolerans Sistemleri ve Bağlantı Elemanları",
      "Akışkanlar ve Boru Basınç Kaybı Hesapları",
      "Sayısal Doğrulama ve Birim Testleri",
    ],
    specialtiesEn: [
      "Machine Elements & Power Transmission",
      "ISO Tolerances & Bolted Joints",
      "Fluid Mechanics & Pipe Pressure Loss",
      "Numerical Validation & Automated Testing",
    ],
    scopeNote: "Ön tasarım, formül doğrulama ve standart referans tabloları",
    scopeNoteEn: "Preliminary sizing, formula verification, and standard reference tables",
    bio: "TORQYX içerikleri ve hesaplama modülleri bağımsız bir makine mühendisi/geliştirici tarafından hazırlanır; her formül uluslararası standartlar ve çözümlü mühendislik örnekleriyle test edilir.",
    bioEn: "TORQYX calculators and technical documentation are authored and maintained by an independent mechanical engineer and software developer, cross-checked against governing standards and automated unit tests.",
  },
];

export const getAuthorBySlug = (slug: string): AuthorProfile | undefined =>
  authors.find((a) => a.slug === slug);
