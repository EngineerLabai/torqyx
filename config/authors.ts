import { CANONICAL_AUTHOR } from "@/config/author";

export type AuthorProfile = {
  slug: string;
  name: string;
  nameEn: string;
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
    slug: CANONICAL_AUTHOR.slug,
    name: CANONICAL_AUTHOR.name.tr,
    nameEn: CANONICAL_AUTHOR.name.en,
    title: CANONICAL_AUTHOR.name.tr,
    titleEn: CANONICAL_AUTHOR.name.en,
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
    bio: CANONICAL_AUTHOR.shortBio.tr,
    bioEn: CANONICAL_AUTHOR.shortBio.en,
  },
];

export const getAuthorBySlug = (slug: string): AuthorProfile | undefined =>
  authors.find((a) => a.slug === slug);
