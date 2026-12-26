import type { Locale } from "@/utils/locale";
import { getUiLabel } from "@/utils/ui-labels";

export type RfqStatus = "new" | "review" | "waiting" | "quoted" | "won" | "lost";
export type RfqPriority = "low" | "medium" | "high";
export type RfqSort = "newest" | "due-date" | "priority" | "status";

export const RFQ_STATUS_OPTIONS: Array<{ value: RfqStatus; label: Record<Locale, string> }> = [
  { value: "new", label: { tr: "Yeni", en: "New" } },
  { value: "review", label: { tr: "İnceleme", en: "In review" } },
  { value: "waiting", label: { tr: "Müşteri bekleniyor", en: "Waiting on customer" } },
  { value: "quoted", label: { tr: "Teklif verildi", en: "Quoted" } },
  { value: "won", label: { tr: "Kazanıldı", en: "Won" } },
  { value: "lost", label: { tr: "Kaybedildi", en: "Lost" } },
];

export const RFQ_PRIORITY_OPTIONS: Array<{ value: RfqPriority; label: Record<Locale, string> }> = [
  { value: "high", label: { tr: "Yüksek", en: "High" } },
  { value: "medium", label: { tr: "Orta", en: "Medium" } },
  { value: "low", label: { tr: "Düşük", en: "Low" } },
];

export const RFQ_SORT_OPTIONS: Array<{ value: RfqSort; label: Record<Locale, string> }> = [
  { value: "newest", label: { tr: "En yeni", en: "Newest" } },
  { value: "due-date", label: { tr: "Teslim tarihi", en: "Due date" } },
  { value: "priority", label: { tr: "Öncelik", en: "Priority" } },
  { value: "status", label: { tr: "Durum", en: "Status" } },
];

export const RFQ_COPY: Record<Locale, {
  seo: { title: string; description: string };
  hero: { title: string; description: string; eyebrow: string; imageAlt: string };
  formTitle: string;
  formSubtitle: string;
  formCta: string;
  filtersTitle: string;
  tableTitle: string;
  exportLabel: string;
  searchPlaceholder: string;
  fields: {
    customer: string;
    rfqId: string;
    part: string;
    owner: string;
    dueDate: string;
    priority: string;
    status: string;
    volume: string;
    sopDate: string;
    link: string;
    notes: string;
  };
  emptyState: string;
  actions: { delete: string; confirmDelete: string };
  storageNote: string;
}> = {
  tr: {
    seo: {
      title: "RFQ ve Teknik Şartname Özeti | Proje Merkezi",
      description: "RFQ ve teknik şartname maddeleri için lokal takip paneli.",
    },
    hero: {
      title: "RFQ / Teknik Şartname Özeti",
      description:
        "Müşteri RFQ ve teknik şartnameleri için sahip, teslim tarihi ve öncelik odaklı takip.",
      eyebrow: getUiLabel("tr", "projectHub"),
      imageAlt: "RFQ takip paneli",
    },
    formTitle: "Yeni RFQ satırı",
    formSubtitle: "Müşteri, parça ve teklif detaylarını tek satırda toplayın.",
    formCta: "RFQ ekle",
    filtersTitle: "Filtreler ve sıralama",
    tableTitle: "RFQ listesi",
    exportLabel: "Tabloyu dışarı aktar",
    searchPlaceholder: "Müşteri, parça, sahip veya not içinde ara",
    fields: {
      customer: "Müşteri",
      rfqId: "RFQ / Proje kodu",
      part: "Parça / Sistem",
      owner: "Sahip",
      dueDate: "Teklif teslim",
      priority: "Öncelik",
      status: "Durum",
      volume: "Hedef adet",
      sopDate: "Hedef SOP",
      link: "Şartname linki",
      notes: "Notlar",
    },
    emptyState: "Henüz RFQ kaydı yok. Üstteki formdan yeni satır ekleyin.",
    actions: {
      delete: "Sil",
      confirmDelete: "Bu RFQ kaydını silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.",
    },
    storageNote: "Veriler cihazınızda saklanır (localStorage).",
  },
  en: {
    seo: {
      title: "RFQ & Technical Spec Summary | Project Hub",
      description: "Local-first tracker for RFQs and technical specification summaries.",
    },
    hero: {
      title: "RFQ / Technical Spec Summary",
      description:
        "Track RFQs with owners, due dates, priorities, and quick links to spec documents.",
      eyebrow: getUiLabel("en", "projectHub"),
      imageAlt: "RFQ tracker",
    },
    formTitle: "New RFQ entry",
    formSubtitle: "Capture customer, part, and quotation details in one row.",
    formCta: "Add RFQ",
    filtersTitle: "Filters and sorting",
    tableTitle: "RFQ list",
    exportLabel: "Export table",
    searchPlaceholder: "Search customer, part, owner, or notes",
    fields: {
      customer: "Customer",
      rfqId: "RFQ / Project ID",
      part: "Part / System",
      owner: "Owner",
      dueDate: "Quote due",
      priority: "Priority",
      status: "Status",
      volume: "Target volume",
      sopDate: "Target SOP",
      link: "Spec link",
      notes: "Notes",
    },
    emptyState: "No RFQ entries yet. Add one using the form above.",
    actions: {
      delete: "Delete",
      confirmDelete: "Are you sure you want to delete this RFQ entry? This action cannot be undone.",
    },
    storageNote: "Data is stored on this device (localStorage).",
  },
};
