import type { Locale } from "@/utils/locale";
import { DEFAULT_LOCALE } from "@/utils/locale";
import { CANONICAL_AUTHOR } from "@/config/author";

export type BrandConfig = {
  siteName: string;
  supportEmail: string;
  taglineTR: string;
  taglineEN: string;
  brandStoryTR: string;
  brandStoryEN: string;
  disclaimerTR: string;
  disclaimerEN: string;
  editorialTeamName: string;
  editorialTeamDescription: string;
};

export type BrandCopy = {
  siteName: string;
  tagline: string;
  brandStory: string;
  disclaimer: string;
};

export const brandConfig: BrandConfig = {
  siteName: "TORQYX",
  supportEmail: "infotorqyx@gmail.com",
  taglineTR: "Deterministik mühendislik hesaplayıcıları, standartlar ve raporlama.",
  taglineEN: "Deterministic engineering calculators, standards, and reporting.",
  brandStoryTR:
    "TORQYX, mekanik tasarım ve üretim kararları için mühendisler tarafından geliştirilen deterministik bir araç setidir. Gücünü ve hassasiyetini endüstri standartlarından alarak, karmaşık mühendislik hesaplamalarını güvenilir, şeffaf ve izlenebilir raporlara dönüştürür.\n\nHesaplayıcılar ISO/DIN/ASME standartları, mühendislik el kitapları ve üretici veri sayfalarından derlenen yöntemleri temel alır. Her sonuç, girdiler ve varsayımlar üzerinden adım adım doğrulanabilir.",
  brandStoryEN:
    "TORQYX is a deterministic engineering toolkit built by engineers for mechanical design and manufacturing decisions. Deriving its core strength and precision from industry standards, it transforms complex engineering calculations into reliable, transparent, and traceable reports.\n\nCalculators are grounded in ISO/DIN/ASME standards, engineering handbooks, and manufacturer datasheets. Every result can be validated step-by-step through its inputs and assumptions.",
  disclaimerTR:
    "Bu platform eğitim ve ön tasarım amaçlıdır; kritik uygulamalarda resmi standartlar ve üretici verileri esas alınmalıdır. Sonuçlar; malzeme, emniyet katsayıları, çalışma koşulları ve üretim toleranslarına göre değişebilir. Profesyonel mühendislik onayı veya sertifikasyon yerine geçmez.",
  disclaimerEN:
    "This platform is for education and preliminary design; official standards and manufacturer data must be used for critical applications. Results may vary with material, safety factors, operating conditions, and manufacturing tolerances. It does not replace professional engineering approval or certification.",
  editorialTeamName: CANONICAL_AUTHOR.name.tr,
  editorialTeamDescription: CANONICAL_AUTHOR.shortBio.en,
};

export const ORGANIZATION_DESCRIPTION = {
  tr: "TORQYX, makine mühendisleri, teknik personel ve öğrenciler için ücretsiz mühendislik hesaplayıcıları, teknik rehberler ve referans tabloları sunan bir platformdur.",
  en: "TORQYX is a platform offering free engineering calculators, technical guides and reference tables for mechanical engineers, technicians and students.",
} as const;

export const ORGANIZATION_KNOWS_ABOUT = {
  tr: [
    "Makine mühendisliği hesaplayıcıları",
    "Cıvata bağlantıları ve sıkma torku",
    "Rulman ömrü (ISO 281)",
    "Dişli tasarımı ve modül hesabı",
    "Boru basınç kaybı ve akışkan mekaniği",
    "Mil burulması ve paralel kama bağlantıları",
    "ISO toleranslar ve geçmeler",
    "Mühendislik malzemeleri seçimi",
    "Köşe kaynak ve kiriş mukavemeti",
  ],
  en: [
    "Mechanical engineering calculators",
    "Bolted joints and tightening torque",
    "Rolling bearing life (ISO 281)",
    "Gear design and module sizing",
    "Pipe pressure loss and fluid mechanics",
    "Shaft torsion and parallel key connections",
    "ISO tolerances and fits",
    "Engineering material selection",
    "Fillet welds and beam bending strength",
  ],
} as const;

export const SITE_LOGO_PATH = "/images/logo.png";
export const SITE_LOGO_WIDTH = 256;
export const SITE_LOGO_HEIGHT = 256;

export const getBrandCopy = (locale: Locale): BrandCopy => {
  const isTr = locale === "tr";
  return {
    siteName: brandConfig.siteName,
    tagline: isTr ? brandConfig.taglineTR : brandConfig.taglineEN,
    brandStory: isTr ? brandConfig.brandStoryTR : brandConfig.brandStoryEN,
    disclaimer: isTr ? brandConfig.disclaimerTR : brandConfig.disclaimerEN,
  };
};

export { DEFAULT_LOCALE };

export const BRAND_NAME = brandConfig.siteName;
export const BRAND_TAGLINE = getBrandCopy(DEFAULT_LOCALE).tagline;
export const BRAND_DESCRIPTION = BRAND_TAGLINE;
export const SITE_CONTACT_EMAIL = brandConfig.supportEmail;
