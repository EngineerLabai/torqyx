import { SITE_CONTACT_EMAIL } from "@/config/brand";
import {
  DETAILED_TOOL_DOCUMENTATION_COUNT,
  FORMULA_DISPLAY_TOOL_COUNT,
  VERIFIED_TEST_COUNT,
} from "@/config/metrics";
import type { Locale } from "@/utils/locale";
import { withLocalePrefix } from "@/utils/locale-path";
import { getMessages } from "@/utils/messages";

export type FaqLink = {
  label: string;
  href: string;
};

export type FaqItem = {
  id: string;
  question: string;
  /** Answer template containing optional `{link}` token replaced by `link.label` cleanly. */
  answerTemplate: string;
  link?: FaqLink;
};

export type FaqGroup = {
  id: string;
  title: string;
  items: FaqItem[];
};

export type FaqPageData = {
  title: string;
  badge: string;
  description: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  groups: FaqGroup[];
};

export const FAQ_MAX_QUESTIONS = 20;

export function resolveFaqAnswerText(item: FaqItem): string {
  if (!item.link) {
    return item.answerTemplate;
  }
  return item.answerTemplate.replace("{link}", item.link.label);
}

export function getFaqPageData(locale: Locale): FaqPageData {
  const messages = getMessages(locale);
  const responseTimeSla = messages.common.responseTimeSla;

  if (locale === "en") {
    return {
      title: "Frequently Asked Questions",
      badge: "FAQ",
      description:
        "Direct, factual answers about TORQYX calculators, saving calculations, cookies, ads, privacy, and how to report issues.",
      imageAlt: "TORQYX frequently asked questions",
      seoTitle: "Frequently Asked Questions: Tools & Privacy",
      seoDescription:
        "Answers on TORQYX mechanical engineering calculators, formula sources, local saving, cookies, ad consent, privacy, and how to report calculation issues.",
      groups: [
        {
          id: "tools-and-calculations",
          title: "Tools and calculations",
          items: [
            {
              id: "how-calculators-work",
              question: "How do the calculators work and how reliable are they?",
              answerTemplate: `TORQYX tools do not generate free-form guesses; they run deterministic analytical physics and engineering equations so identical inputs always produce the same numerical output. The codebase includes ${VERIFIED_TEST_COUNT} automated tests checking calculation engines, and ${FORMULA_DISPLAY_TOOL_COUNT} tool pages display their active formulas. Read more on our {link} page.`,
              link: { label: "Methodology", href: withLocalePrefix("/metodoloji", "en") },
            },
            {
              id: "engineering-values-guidance",
              question: "Can I find bolt torque, bearing life, or pressure loss values here?",
              answerTemplate:
                "Instead of relying on a single static number, enter your project geometry, material properties, and operating loads into the dedicated calculator to compute results for your case. Use the Bolt Calculator, Bearing Life, or Pipe Pressure Loss tool depending on your application. Browse all calculators in the {link} directory.",
              link: { label: "Calculators", href: withLocalePrefix("/tools", "en") },
            },
            {
              id: "safety-critical-scope",
              question: "Can calculation results be used directly in safety-critical or certified designs?",
              answerTemplate:
                "No, all outputs are intended for preliminary sizing and feasibility evaluation rather than final manufacturing drawings or formal structural certification. For safety-critical components, pressurized systems, and load-bearing structures, independent verification against official standards by a qualified engineer remains mandatory. Review full scope limits on the {link} page.",
              link: { label: "Disclaimer", href: withLocalePrefix("/sorumluluk-reddi", "en") },
            },
            {
              id: "formulas-and-unit-systems",
              question: "How are formulas, documentation, and unit conversions presented?",
              answerTemplate: `Currently, ${FORMULA_DISPLAY_TOOL_COUNT} tool pages show the active calculation formulas, while structured documentation combining formulas, assumptions, and verification examples is available on ${DETAILED_TOOL_DOCUMENTATION_COUNT} calculators. Conversions between SI metric and US Customary units run bidirectionally with standard factors, and values convert cleanly via the {link} page.`,
              link: { label: "Unit Converter", href: withLocalePrefix("/tools/unit-converter", "en") },
            },
            {
              id: "pdf-download-report",
              question: "Can I download calculation results as a PDF?",
              answerTemplate:
                "Yes, you can download a PDF without signing in using the Download PDF Report button displayed directly below the calculation results on calculator pages. Each generated report includes the tool name, unit system, input parameters, formulas, results, calculation steps, and reference standards. During export, data is processed transiently on the server and not retained afterward; review details in our {link}.",
              link: { label: "Privacy Policy", href: withLocalePrefix("/gizlilik", "en") },
            },
          ],
        },
        {
          id: "accounts-and-saving",
          title: "Accounts and saving",
          items: [
            {
              id: "no-login-required",
              question: "Do I need to register or sign in to use the calculators?",
              answerTemplate:
                "No, every engineering calculator on TORQYX is free to use without registering or signing in. Calculations run in your browser; your inputs are sent to our servers only when you save a calculation, create a server share link, open a summary report page, or download a PDF report. Review full scope inside our {link}.",
              link: { label: "Privacy Policy", href: withLocalePrefix("/gizlilik", "en") },
            },
            {
              id: "local-storage-saving",
              question: "Where are saved calculations, favorites, and history stored?",
              answerTemplate:
                "When signed out, favorites, recent tools, and up to 20 saved history entries per calculator are stored exclusively in your browser local storage until you clear site data. When signed in, your language preference and recent-tool list sync with your account. Check the exact storage keys in our {link}.",
              link: { label: "Cookie Policy", href: withLocalePrefix("/cerez-politikasi", "en") },
            },
            {
              id: "shared-links-retention",
              question: "How long are shared calculation links kept?",
              answerTemplate:
                "When a signed-in user creates a short share link, the 6-character code along with calculator inputs and outputs are stored in PostgreSQL. These shared short links expire automatically 7 days after creation. Sharing via URL query parameters stores no data on our servers; review full details in our {link}.",
              link: { label: "Privacy Policy", href: withLocalePrefix("/gizlilik", "en") },
            },
            {
              id: "sign-in-data-scope",
              question: "What account data is processed when I sign in?",
              answerTemplate:
                "When you sign in with your Google account, only your name, email address, account identifiers, and session tokens needed for authentication and session management are processed. Account sign-in data is used solely to operate preferences, recent-tool sync, and saved calculations rather than advertising targeting. Full service details live in our {link}.",
              link: { label: "Privacy Policy", href: withLocalePrefix("/gizlilik", "en") },
            },
          ],
        },
        {
          id: "ads-cookies-and-privacy",
          title: "Ads, cookies, and privacy",
          items: [
            {
              id: "why-ads-appear",
              question: "Why is TORQYX free and why does the site display advertising?",
              answerTemplate:
                "TORQYX keeps its mechanical engineering calculators and reference guides free without paywalls, and advertising helps support ongoing operation. Google ads load only on content pages, and only after you allow them in your cookie choices. They never change a calculation result. You can read more about our publishing standards in the {link}.",
              link: { label: "Editorial Policy", href: withLocalePrefix("/editoryal-politika", "en") },
            },
            {
              id: "consent-before-loading",
              question: "Do analytics or advertising scripts load before I grant consent?",
              answerTemplate:
                "No, Consent Mode v2 defaults are set to denied on initial load, so Google Analytics 4, Vercel Speed Insights, and Google AdSense do not load until you consent to the corresponding category. You can review or change your cookie preferences at any time from the {link} page.",
              link: { label: "Cookie Policy", href: withLocalePrefix("/cerez-politikasi", "en") },
            },
            {
              id: "cookie-retention-periods",
              question: "How long do cookies and local storage records remain active?",
              answerTemplate:
                "Necessary preference and consent cookies remain stored for 12 months, while analytics measurement data is retained for up to 14 months. Browser local storage keys for favorites, recent tools, and calculation history stay on your device until you clear your browser data. Inspect every category in our {link}.",
              link: { label: "Cookie Policy", href: withLocalePrefix("/cerez-politikasi", "en") },
            },
          ],
        },
        {
          id: "bug-reports-and-contact",
          title: "Bug reports and contact",
          items: [
            {
              id: "how-to-report-bug",
              question: "How can I report a formula, unit, or calculation error?",
              answerTemplate: `Send a report naming the tool, the exact input values entered, the observed output, the active unit system, and any relevant standard reference through our web form or by emailing ${SITE_CONTACT_EMAIL}. Sharing hand-calculation steps helps us verify issues faster via our {link} page.`,
              link: { label: "Contact", href: withLocalePrefix("/iletisim", "en") },
            },
            {
              id: "review-and-sla",
              question: "How are bug reports reviewed and how quickly do you respond?",
              answerTemplate: `Every submitted support inquiry is reviewed and answered ${responseTimeSla}. Reported calculation errors are checked carefully against our active formulas and published standard references; confirmed bugs are corrected and added as automated tests when appropriate. Verification details appear on our {link} page.`,
              link: { label: "Methodology", href: withLocalePrefix("/metodoloji", "en") },
            },
            {
              id: "contact-form-data",
              question: "What data is sent when I submit the contact form?",
              answerTemplate:
                "When you submit the contact form, your name, email address, subject, message text, and browser user agent are delivered to our support inbox via Gmail SMTP and saved in Firestore strictly to handle your inquiry. File attachments are not accepted on the form. Inspect every service in our {link}.",
              link: { label: "Privacy Policy", href: withLocalePrefix("/gizlilik", "en") },
            },
            {
              id: "account-privacy-legal-contact",
              question: "Where should I send account, data, or legal requests?",
              answerTemplate: `Requests involving user accounts, personal data, advertising consent choices, or legal notices can be sent to ${SITE_CONTACT_EMAIL} or submitted through the web form. All inquiries are reviewed and answered ${responseTimeSla}. You can also review general platform rules and limitations in our {link}.`,
              link: { label: "Terms of Use", href: withLocalePrefix("/kullanim-sartlari", "en") },
            },
          ],
        },
      ],
    };
  }

  return {
    title: "Sıkça Sorulan Sorular",
    badge: "SSS",
    description:
      "TORQYX hesaplayıcıları, hesap ve kayıt akışı, reklamlar, çerez tercihleri, gizlilik ve hata bildirimleri hakkında doğrulanmış yanıtlar.",
    imageAlt: "TORQYX sıkça sorulan sorular",
    seoTitle: "Sıkça Sorulan Sorular: Hesaplayıcılar ve Gizlilik",
    seoDescription:
      "TORQYX mühendislik hesaplayıcıları, formül doğrulama, hesap kaydı, çerez tercihleri, reklamlar ve hata bildirimleri hakkında sıkça sorulan sorular.",
    groups: [
      {
        id: "araclar-ve-hesaplar",
        title: "Araçlar ve hesaplar",
        items: [
          {
            id: "hesaplayicilar-nasil-calisir",
            question: "Hesaplayıcılar nasıl çalışır ve ne kadar güvenilirdir?",
            answerTemplate: `TORQYX araçları serbest tahmin üretmez; analitik fizik ve mekanik denklemlerini deterministik biçimde çalıştırarak aynı girdiler için her zaman aynı sayısal çıktıyı verir. Kod tabanında hesap motorlarını kontrol eden ${VERIFIED_TEST_COUNT} otomatik test bulunur ve ${FORMULA_DISPLAY_TOOL_COUNT} araç sayfasında aktif formüller gösterilir. Ayrıntılı inceleme için {link} sayfasına bakabilirsiniz.`,
            link: { label: "Metodoloji", href: withLocalePrefix("/metodoloji", "tr") },
          },
          {
            id: "muhendislik-degerleri-yonlendirme",
            question: "Cıvata torku, rulman ömrü veya boru basınç kaybı değerlerini buradan öğrenebilir miyim?",
            answerTemplate:
              "Sabit bir sayısal değer yerine geometri, malzeme özellikleri ve çalışma yüklerinizi ilgili araca girerek projenize özel sonucu anında hesaplayabilirsiniz. Uygulamanıza göre Cıvata Hesaplayıcı, Rulman Ömrü, Şaft Burulması veya Boru Basınç Kaybı aracını kullanabilir, mevcut tüm hesaplama araçlarına {link} dizininden doğrudan ulaşabilirsiniz.",
            link: { label: "Hesaplayıcılar", href: withLocalePrefix("/tools", "tr") },
          },
          {
            id: "kritik-tasarim-kapsami",
            question: "Hesaplama sonuçları kritik veya onay gerektiren tasarımlarda doğrudan kullanılabilir mi?",
            answerTemplate:
              "Hayır, sitedeki çıktılar ön boyutlandırma ve fizibilite aşamalarına destek sağlamak içindir; imalat resmi veya yapısal uygunluk onayı yerine geçmez. Kritik güvenlik bileşenleri, basınçlı sistemler ve yük taşıyan yapılarda geçerli standartlar ile yetkili mühendis kontrolü zorunludur. Kapsam sınırlarını {link} sayfasında okuyabilirsiniz.",
            link: { label: "Sorumluluk Reddi", href: withLocalePrefix("/sorumluluk-reddi", "tr") },
          },
          {
            id: "formuller-ve-birimler",
            question: "Formüller, dokümantasyon ve birim dönüşümleri araçlarda nasıl sunulur?",
            answerTemplate: `Araç sayfalarının ${FORMULA_DISPLAY_TOOL_COUNT} tanesinde hesapta kullanılan formüller görünür; formül, varsayım ve doğrulama örneğini birlikte içeren ayrıntılı dokümantasyon ise şu anda ${DETAILED_TOOL_DOCUMENTATION_COUNT} araçta bulunur. SI metrik ve US Customary birimleri arasında standart katsayılarla çift yönlü dönüşüm yapılır; hesaplar için {link} aracını kullanabilirsiniz.`,
            link: { label: "Birim Dönüştürücü", href: withLocalePrefix("/tools/unit-converter", "tr") },
          },
          {
            id: "pdf-rapor-indirme",
            question: "Hesap sonuçlarını PDF olarak indirebilir miyim?",
            answerTemplate:
              "Evet, hesaplayıcı sayfalarında sonuç alanının hemen altında bulunan PDF Rapor İndir düğmesiyle giriş yapmadan PDF indirebilirsiniz. Oluşturulan raporda araç adı, birim sistemi, giriş parametreleri, formüller, sonuçlar, hesap adımları ve referans standartları yer alır. PDF üretimi sırasında bu veriler sunucuda geçici olarak işlenir ve yanıt sonrası saklanmaz; detaylar için {link} sayfasına bakabilirsiniz.",
            link: { label: "Gizlilik Politikası", href: withLocalePrefix("/gizlilik", "tr") },
          },
        ],
      },
      {
        id: "hesap-ve-kayit",
        title: "Hesap ve kayıt",
        items: [
          {
            id: "uyelik-gerekir-mi",
            question: "Hesaplayıcıları kullanmak için üye olmak veya giriş yapmak gerekiyor mu?",
            answerTemplate:
              "Hayır, tüm mühendislik hesaplayıcıları kayıt olmadan veya oturum açmadan ücretsiz kullanılabilir. Hesaplamalar tarayıcınızda yapılır; girdileriniz yalnızca bir hesabı kaydettiğinizde, sunucu paylaşım bağlantısı oluşturduğunuzda, özet rapor sayfasını açtığınızda veya PDF rapor indirdiğinizde sunucuya gönderilir. Araç sayfalarından doğrudan PDF indirilebilir; veri kapsamı için {link} sayfasını inceleyebilirsiniz.",
            link: { label: "Gizlilik Politikası", href: withLocalePrefix("/gizlilik", "tr") },
          },
          {
            id: "yerel-kayit-ve-favoriler",
            question: "Kaydettiğim hesaplamalar, favoriler ve geçmiş kayıtlar nerede tutulur?",
            answerTemplate:
              "Oturum açmadığınızda favori araçlar, son kullanılanlar ve araç başına en fazla 20 hesap geçmişi kaydı yalnızca tarayıcınızdaki yerel depolamada tutulur ve siz tarayıcı verilerini silene kadar cihazınızda kalır. Oturum açtığınızda dil tercihiniz ve son kullanılan araçlar hesabınızla senkronize edilir. Anahtarları {link} tablosunda görebilirsiniz.",
            link: { label: "Çerez Politikası", href: withLocalePrefix("/cerez-politikasi", "tr") },
          },
          {
            id: "paylasim-baglantisi-suresi",
            question: "Bir hesaplama bağlantısını paylaştığımda verilerim ne kadar süre saklanır?",
            answerTemplate:
              "Oturum açmış bir kullanıcı kısa paylaşım bağlantısı oluşturduğunda, 6 karakterlik kod ile hesaplama girdi ve çıktı verileri PostgreSQL veritabanına kaydedilir. Bu kısa paylaşım bağlantıları oluşturulduktan 7 gün sonra otomatik olarak sona erer. URL sorgusuyla yapılan paylaşımda ise sunucuda kayıt tutulmaz; tüm ayrıntıları {link} sayfasında bulabilirsiniz.",
            link: { label: "Gizlilik Politikası", href: withLocalePrefix("/gizlilik", "tr") },
          },
          {
            id: "oturum-acma-verileri",
            question: "Oturum açtığımda hangi hesap bilgileri işlenir?",
            answerTemplate:
              "Google hesabınızla giriş yaptığınızda yalnızca kimlik doğrulama ve oturum yönetimi için gerekli olan ad, e-posta adresi, hesap tanımlayıcıları ve oturum bilgileri işlenir. Giriş sırasında işlenen veriler yalnızca dil tercihinizi, son kullanılan araçları ve kayıtlı hesaplama işlemlerinizi yönetmek için kullanılır; reklam hedeflemesinde kullanılmaz. Ayrıntıları {link} sayfasında inceleyebilirsiniz.",
            link: { label: "Gizlilik Politikası", href: withLocalePrefix("/gizlilik", "tr") },
          },
        ],
      },
      {
        id: "reklamlar-cerezler-ve-gizlilik",
        title: "Reklamlar, çerezler ve gizlilik",
        items: [
          {
            id: "neden-reklam-var",
            question: "TORQYX neden ücretsiz ve sitede neden reklamlar gösteriliyor?",
            answerTemplate:
              "TORQYX reklamlarla desteklenen ücretsiz bir mühendislik platformudur; hesaplayıcılar ve referans rehberleri herkese açık şekilde ücretsiz sunulur. Google reklamları yalnızca içerik sayfalarında ve çerez tercihlerinizde izin verdiğinizde yüklenir; hesap sonuçlarını hiçbir zaman değiştirmez. Yayın ilkelerimiz ve içerik standartlarımız hakkında {link} sayfasından bilgi alabilirsiniz.",
            link: { label: "Editoryal Politika", href: withLocalePrefix("/editoryal-politika", "tr") },
          },
          {
            id: "riza-olmadan-yukleme",
            question: "Analitik ve reklam betikleri iznim olmadan yükleniyor mu?",
            answerTemplate:
              "Hayır, site ilk açıldığında Consent Mode v2 varsayılanları reddedilmiş durumdadır; bu nedenle Google Analytics 4, Vercel Speed Insights ve Google AdSense ilgili kategoride çerez rızanız verilene kadar yüklenmez. Barındırma dışındaki bu tercihlerinizi istediğiniz her zaman {link} sayfasındaki tercih düğmesinden görüntüleyip güncelleyebilirsiniz.",
            link: { label: "Çerez Politikası", href: withLocalePrefix("/cerez-politikasi", "tr") },
          },
          {
            id: "cerez-saklama-sureleri",
            question: "Çerezler ve yerel depolama kayıtları cihazımda ne kadar süre kalır?",
            answerTemplate:
              "Rıza durumu ve dil tercihini tutan gerekli çerezler 12 ay saklanır; analitik ölçüm verileri en fazla 14 ay tutulur. Reklam tanımlayıcılarının süresi tedarikçiye göre değişir. Tarayıcıdaki favori araçlar, son kullanılanlar ve yerel hesap geçmişi siz verileri silene kadar kalır; tablo için {link} sayfasına bakın.",
            link: { label: "Çerez Politikası", href: withLocalePrefix("/cerez-politikasi", "tr") },
          },
        ],
      },
      {
        id: "hata-bildirimi-ve-iletisim",
        title: "Hata bildirimi ve iletişim",
        items: [
          {
            id: "hata-nasil-bildirilir",
            question: "Bir araçta formül, birim veya sonuç hatası fark edersem nasıl bildirebilirim?",
            answerTemplate: `Araç adını, girdiğiniz sayısal değerleri, kullandığınız aktif birimleri, gördüğünüz sayısal çıktıyı ve varsa standart referansını paylaşarak destek talebi oluşturabilirsiniz. Bildiriminizi web destek formundan gönderebilir veya doğrudan ${SITE_CONTACT_EMAIL} adresine e-posta yazabilirsiniz. Beklenen el hesabı adımlarını eklemeniz incelemeyi hızlandırır; forma {link} sayfasından ulaşabilirsiniz.`,
            link: { label: "İletişim", href: withLocalePrefix("/iletisim", "tr") },
          },
          {
            id: "bildirim-inceleme-suresi",
            question: "Bildirdiğim hata nasıl incelenir ve ne kadar sürede yanıt alırım?",
            answerTemplate: `Gönderilen her destek mesajı ${responseTimeSla} içinde incelenir ve yanıtlanır. Kullanıcılardan gelen hata bildirimleri aktif formüller ve standart kaynaklarıyla karşılaştırılır; doğrulanan hatalar düzeltilir ve gerektiğinde kod tabanındaki otomatik test paketine eklenir. Doğrulama ve test kapsamımızı {link} sayfasında inceleyebilirsiniz.`,
            link: { label: "Metodoloji", href: withLocalePrefix("/metodoloji", "tr") },
          },
          {
            id: "iletisim-formu-verileri",
            question: "İletişim formunu gönderdiğimde hangi veriler işlenir?",
            answerTemplate:
              "İletişim formunu gönderdiğinizde formda paylaştığınız ad, e-posta adresi, konu, mesaj metni ve tarayıcı kullanıcı aracısı yalnızca talebinizi değerlendirmek ve yanıtlamak için Gmail SMTP ile destek kutusuna ve Firestore destek koleksiyonuna iletilir. Form dosya eki kabul etmez. Tüm hizmet detaylarını {link} sayfasında bulabilirsiniz.",
            link: { label: "Gizlilik Politikası", href: withLocalePrefix("/gizlilik", "tr") },
          },
          {
            id: "hesap-veri-yasal-talep",
            question: "Hesap, kişisel veri veya yasal bildirim taleplerini nereye iletmeliyim?",
            answerTemplate: `Hesabınız, kişisel verileriniz, reklam veya çerez tercihleriniz ya da yasal bildirimlerle ilgili tüm taleplerinizi ${SITE_CONTACT_EMAIL} e-posta adresine veya web destek formuna doğrudan iletebilirsiniz. Her başvuru incelenerek ${responseTimeSla} içinde yanıtlanır. Kullanım koşulları, kapsama sınırı ve sorumluluk çerçevesini {link} sayfasında bulabilirsiniz.`,
            link: { label: "Kullanım Şartları", href: withLocalePrefix("/kullanim-sartlari", "tr") },
          },
        ],
      },
    ],
  };
}
