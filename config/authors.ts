export type AuthorProfile = {
  slug: string;
  name: string;
  title: string;
  titleEn: string;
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
    bio: "[DOLDUR: Türkçe biyografi – eğitim, uzmanlık alanları, deneyim yılı, varsa yayınlar]",
    bioEn: "[DOLDUR: English biography – education, areas of expertise, years of experience, publications if any]",
    linkedinUrl: "[DOLDUR: https://www.linkedin.com/in/...]",
    avatarUrl: "/authors/torqyx-muhendislik.jpg",
  },
];

export const getAuthorBySlug = (slug: string): AuthorProfile | undefined =>
  authors.find((a) => a.slug === slug);
