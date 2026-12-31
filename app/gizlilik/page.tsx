import Link from "next/link";
import CookiePreferencesButton from "@/components/consent/CookiePreferencesButton";
import PageHero from "@/components/layout/PageHero";
import PageShell from "@/components/layout/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/utils/seo";
import { getBrandCopy, SITE_CONTACT_EMAIL } from "@/config/brand";
import { AI_FEATURES_ENABLED, COMMENTS_ENABLED } from "@/config/features";
import { getHeroImageSrc } from "@/lib/assets";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { withLocalePrefix } from "@/utils/locale-path";
import { buildPageMetadata } from "@/utils/metadata";

const pageCopy = {
  title: "Gizlilik Politikası",
  description: "TORQYX'in veri işleme, çerez ve reklam teknolojileri yaklaşımı.",
  imageAlt: "Gizlilik politikası görseli",
};

const pageCopyEn = {
  title: "Privacy Policy",
  description: "How TORQYX handles data processing, cookies, and advertising technologies.",
  imageAlt: "Privacy policy visual",
};

export async function generateMetadata() {
  const locale = await getLocaleFromCookies();
  const brandContent = getBrandCopy(locale);
  const copy = locale === "en" ? pageCopyEn : pageCopy;

  return buildPageMetadata({
    title: `${copy.title} | ${brandContent.siteName}`,
    description: copy.description,
    path: "/gizlilik",
    locale,
  });
}

const PrivacyContentTr = () => (
  <>
    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">1. Veri sorumlusu ve kapsam</h2>
      <p>
        Veri sorumlusu TORQYX platform işletmecisidir. Bu metin, TORQYX web sitesi, hesaplayıcılar,
        hesap alanı, destek formları, çerez tercihleri ve raporlama yüzeylerinde işlenen kişisel verileri kapsar.
        Başvuru ve iletişim talepleri için{" "}
        <Link href={withLocalePrefix("/iletisim", "tr")} className="text-emerald-700 underline underline-offset-2 hover:text-emerald-600">
          İletişim sayfasını
        </Link>{" "}
        veya{" "}
        <a href={`mailto:${SITE_CONTACT_EMAIL}`} className="text-emerald-700 underline underline-offset-2 hover:text-emerald-600">
          {SITE_CONTACT_EMAIL}
        </a>{" "}
        adresini kullanabilirsiniz.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">2. İşlenen veri kategorileri</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Destek ve iletişim formlarında paylaştığınız ad, e-posta ve mesaj içeriği bilgileri.</li>
        <li>Hesap kullanıyorsanız kimlik doğrulama, tercih, favori araç ve son kullanılan araç bilgileri.</li>
        <li>Tarayıcıda tutulan dil, çerez tercihi, yerel hesap geçmişi ve proje aracı kayıtları.</li>
        <li>Güvenlik ve performans için IP adresi, cihaz, tarayıcı, zaman damgası ve teknik günlük verileri.</li>
        <li>Açık rıza verdiğinizde analitik ve reklam ölçüm verileri.</li>
      </ul>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">3. Amaç ve hukuki sebep</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Hesaplayıcıları, raporları ve kaydedilen tercihleri sunmak: sözleşmenin kurulması/ifası ve meşru menfaat.</li>
        <li>Destek taleplerini yanıtlamak: talebinizin yerine getirilmesi, sözleşmenin ifası ve meşru menfaat.</li>
        <li>Güvenliği sağlamak, kötüye kullanımı önlemek ve günlük kayıtlarını tutmak: meşru menfaat ve hukuki yükümlülük.</li>
        <li>Analitik ölçüm ve deneyim iyileştirme: yalnızca çerez panelinde verdiğiniz açık rıza.</li>
        <li>Reklam gösterimi, kişiselleştirme ve reklam performansı: yalnızca çerez panelinde verdiğiniz açık rıza.</li>
      </ul>
      <p>
        Aydınlatma metni, açık rıza yerine geçmez. Zorunlu çerezler hizmet için gerekli olduğu ölçüde çalışır;
        analitik ve reklam teknolojileri tercih panelinden izin verilmeden yüklenmez.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">4. Saklama süreleri</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Çerez rızası ve dil tercihleri: en fazla 12 ay veya tercihinizi değiştirene kadar.</li>
        <li>Yerel hesap geçmişi, favoriler ve proje aracı kayıtları: tarayıcıda siz silene kadar.</li>
        <li>Destek talepleri: talebin kapanmasından sonra en fazla 24 ay.</li>
        <li>Hesap ve senkronize kullanıcı durumu: hesap aktif olduğu sürece; silme talebinden sonra makul teknik süre içinde.</li>
        <li>Güvenlik günlükleri: kötüye kullanım incelemesi ve yasal yükümlülükler için en fazla 12 ay.</li>
        <li>Analitik ölçümler: toplulaştırılmış raporlarda en fazla 14 ay.</li>
      </ul>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">5. Aktarım ve üçüncü taraflar</h2>
      <p>
        Kişisel verilerinizi satmayız. Hizmetin işletilmesi için barındırma, güvenlik, kimlik doğrulama,
        veritabanı, destek, analitik ve reklam tedarikçileriyle sınırlı aktarım yapılabilir.
        Analitik ve reklam tedarikçileri yalnızca ilgili çerez kategorisine izin verdiğinizde çalışır.
        Yurt dışı aktarım gerektiren tedarikçilerde uygulanabilir güvenceler ve ilgili mevzuat şartları dikkate alınır.
      </p>
      <p>
        Google AdSense etkinleştirildiğinde Google ve sertifikalı reklam iş ortakları; reklam gösterimi,
        frekans sınırlama, kötüye kullanım önleme, reklam performans ölçümü ve izin verilen durumlarda
        kişiselleştirme için çerez veya benzeri tanımlayıcılar kullanabilir. Reklam kategorisini reddederseniz
        reklam teknolojileri site panelindeki tercihe göre sınırlandırılır.
      </p>
      <p>
        Google&apos;ın iş ortağı sitelerinde ve uygulamalarında verileri nasıl kullandığı hakkında daha fazla bilgi için{" "}
        <a
          href="https://www.google.com/policies/privacy/partners/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-emerald-700 underline underline-offset-2 hover:text-emerald-600"
        >
          Google&apos;ın ortak siteler veri kullanım politikasını
        </a>{" "}
        inceleyebilirsiniz.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">6. Kullandığımız hizmetler</h2>
      <p>
        Sitede kodlanan özelliklerin çalışması için aşağıda listelenen üçüncü taraf ve altyapı hizmetleri kullanılır.
        Her hizmet yalnızca ilgili özellik etkinleştirildiğinde veya sayfa/uç nokta çağrıldığında çalışır:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Vercel ve Vercel Speed Insights (@vercel/speed-insights) — Vercel Inc.:</strong> Amaç: barındırma ve
          sayfa hızı / Web Vitals performans ölçümü. Gönderilen veri: HTTP istek bilgileri (IP adresi, kullanıcı aracısı,
          sayfa yolu) ve üretim ortamında Web Vitals performans metrikleri. Yükleme/çağrı zamanı: her site ziyaretinde
          (barındırma) ve üretim ortamında sayfa yüklendiğinde. Rızaya bağlılık: barındırma için zorunludur; Speed Insights
          analitik çerez rızasından sonra yüklenir.
        </li>
        <li>
          <strong>Google Analytics 4 (G-JF8DP32BN4) — Google LLC:</strong> Amaç: ziyaretçi trafiği ve sayfa
          görüntüleme analitiği. Gönderilen veri: sayfa adresi, başlık, yönlendiren, teknik tarayıcı/cihaz bilgileri ve
          etkileşim olayları. Yükleme zamanı: yalnızca istemcide analitik izni verildiğinde (<code>gtag.js</code>).
          Rızaya bağlılık: evet — çerez panelinde analitik kategorisi kabul edilene kadar betik yüklenmez ve Consent Mode
          v2 varsayılanları reddedilmiş (<code>denied</code>) durumdadır.
        </li>
        <li>
          <strong>Google AdSense (ca-pub-8444187117761223) — Google LLC:</strong> Amaç: reklam gösterimi ve reklam
          performans ölçümü. Gönderilen veri: sayfa adresi, tarayıcı/cihaz bilgileri ve Google reklam tanımlayıcıları.
          Yükleme zamanı: yalnızca üretim ortamında ilgili AdSense/CMP özellik bayrakları açıkken, reklam gösterimine
          izin verilen sayfalarda. Rızaya bağlılık: evet — site çerez panelinde reklam rızası verilene kadar (bölgesel
          Google CMP etkinleştirildiğinde ise Google CMP onayı sağlanana kadar) yüklenmez.
        </li>
        <li>
          <strong>Firebase Authentication ve Cloud Firestore — Google LLC (Firebase):</strong> Amaç: Google hesabı ile
          istemci oturumu açma, dil ve son kullanılan araç senkronizasyonu (<code>/api/user-state</code>)
          {COMMENTS_ENABLED ? (
            <>
              , yorum akışı (<code>comments</code>)
            </>
          ) : null}
          , destek talebi kaydı (<code>supportRequests</code>), performans telemetrisi (<code>rumMetrics</code>) ve
          istemci hata günlükleri (<code>clientErrors</code>). Gönderilen veri: oturum açıldığında Google hesap
          bilgileri/Firebase kimlik belirteci, dil ve son kullanılan araç listesi
          {COMMENTS_ENABLED ? "; yorum gönderildiğinde metin ve görünen ad" : ""}; destek formunda ad, e-posta, konu,
          mesaj ve tarayıcı kullanıcı aracısı; performans/hata bildirimlerinde ölçüm metrikleri, ekran boyutu, hata
          mesajı/yığını, sayfa adresi ve kullanıcı aracısı. Yükleme/çağrı zamanı: korumalı hesap rotalarında hemen,
          genel sayfalarda gecikmeli olarak veya giriş{COMMENTS_ENABLED ? ", yorum" : ""}, destek formu gönderimi, Web
          Vitals ve hata olaylarında. Rızaya bağlılık: hayır — talep edilen kimlik doğrulama, destek talebi veya teknik
          hata teşhisi kapsamında çalışır.
        </li>
        <li>
          <strong>NextAuth (Auth.js) ve Google OAuth — NextAuth / Google LLC:</strong> Amaç: sunucu tarafı kimlik
          doğrulama ve JWT oturum yönetimi (kimlik bilgileri ve yapılandırıldığında Google OAuth). Gönderilen veri: ad,
          e-posta ve hesap/oturum tanımlayıcıları. Çağrı zamanı: yalnızca oturum açma veya oturum kontrolü yapan sunucu
          API uçları çağrıldığında. Rızaya bağlılık: hayır — oturum işlevi için gereklidir.
        </li>
        <li>
          <strong>PostgreSQL (Prisma ORM):</strong> Amaç: kullanıcı hesapları, kaydedilen ve paylaşılan hesaplamalar
          {AI_FEATURES_ENABLED
            ? ", favoriler ve yapay zekâ açıklama geri bildirimlerini saklamak"
            : " ve favorileri saklamak"}
          . Gönderilen veri: kullanıcı kimlik/oturum alanları, karma parola, hesaplama aracı giriş/çıktı verileri ve
          paylaşım kodu
          {AI_FEATURES_ENABLED ? " (etkinken geri bildirim oyu ve metinleri dahil)" : ""}. Çağrı zamanı: ilgili hesap
          {AI_FEATURES_ENABLED ? ", paylaşım veya geri bildirim" : " veya paylaşım"} API uçları çağrıldığında. Rızaya
          bağlılık: hayır — kullanıcının başlattığı hesap ve paylaşım işlemleri sırasında çağrılır.
        </li>
        <li>
          <strong>Gmail SMTP (Nodemailer) — Google LLC:</strong> Amaç: iletişim/destek formu iletilerini destek e-posta
          adresine göndermek. Gönderilen veri: formda paylaştığınız ad, e-posta, konu, mesaj içeriği ve talep numarası.
          Çağrı zamanı: yalnızca iletişim formu gönderildiğinde (<code>POST /api/support</code>). Rızaya bağlılık: hayır —
          destek talebinizi iletmek için form gönderimiyle tetiklenir.
        </li>
        <li>
          <strong>Sunucu Tarafı PDF Rapor Üretimi (<code>/api/generate-pdf</code>):</strong> Amaç: hesaplama sonuçları için
          indirilebilir PDF raporu oluşturmak. Gönderilen veri: hesaplayıcının adı ve adresi, dil, tarih, girdiğiniz
          değerler, sonuçlar, hesap adımları, formüller, kabuller ve kaynaklar (yanıt oluşturulduktan sonra sunucuda
          kalıcı olarak saklanmaz). Çağrı zamanı: yalnızca kullanıcı &quot;PDF Rapor İndir&quot; düğmesine tıkladığında. Rızaya bağlılık: hayır —
          kullanıcının başlattığı PDF indirme işlemiyle tetiklenir.
        </li>
        {AI_FEATURES_ENABLED ? (
          <>
            <li>
              <strong>OpenAI (gpt-4o) — OpenAI:</strong> Amaç: hesaplama sonucu açıklaması ve takip yanıtı üretmek (
              <code>/api/ai/explain-result</code>). Gönderilen veri: dil, araç kimliği/adı, hesap girişleri ve
              çıktıları, varsa denetim notları, sohbet geçmişi ve soru metni; kullanıcı adı, e-posta, kullanıcı kimliği ve
              IP adresi OpenAI&apos;a gönderilmez. Çağrı zamanı: yalnızca kullanıcının açıklama başlatma veya soru sorma
              düğmesine tıklamasıyla. Rızaya bağlılık: hayır — açık kullanıcı eylemiyle tetiklenir.
            </li>
            <li>
              <strong>Google Gemini (gemini-2.0-flash) ve Groq (llama-3.1-8b-instant yedek sağlayıcı) — Google LLC / Groq
              Inc.:</strong> Amaç: hesaplama sonucu için kısa teknik özet üretmek (<code>/api/ai/tool-summary</code>).
              Gönderilen veri: yalnızca dil, araç kimliği/adı, hesap girişleri, çıktılar ve varsa birimler/notlar;
              kullanıcı kimliği, e-posta ve IP adresi gönderilmez. Çağrı zamanı: yalnızca kullanıcı teknik özet düğmesine
              tıkladığında (Gemini başarısız olursa yapılandırılan Groq yedeği denenir). Rızaya bağlılık: hayır — kullanıcı
              tıklamasıyla tetiklenir.
            </li>
          </>
        ) : null}
      </ul>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">7. Haklarınız ve tercih yönetimi</h2>
      <p>
        Verilerinize erişme, düzeltme, silme, işlemeyi sınırlandırma, itiraz etme ve uygulanabilir olduğu ölçüde
        veri taşınabilirliği haklarınızı kullanabilirsiniz. Taleplerinizi İletişim sayfasından iletebilirsiniz.
      </p>
      <CookiePreferencesButton locale="tr" />
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">8. KVKK ve GDPR kapsamında haklarınız</h2>
      <p>
        Türkiye&apos;de ikamet eden kullanıcılar için 6698 sayılı KVKK (Kişisel Verilerin Korunması Kanunu),
        Avrupa Ekonomik Alanı&apos;nda ikamet eden kullanıcılar için ise GDPR (AB 2016/679) kapsamındaki
        haklarınız geçerlidir.{" "}
        <strong>
          Veri sorumlusu: TORQYX Platform Yönetimi (
          <a href={`mailto:${SITE_CONTACT_EMAIL}`} className="underline underline-offset-2 hover:text-emerald-700">
            {SITE_CONTACT_EMAIL}
          </a>
          ).
        </strong>{" "}
      </p>
      <p>
        Google reklam ayarlarınızı yönetmek için{" "}
        <a
          href="https://adssettings.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-emerald-700 underline underline-offset-2 hover:text-emerald-600"
        >
          adssettings.google.com
        </a>{" "}
        adresini, Google&apos;ın iş ortağı siteler politikası için{" "}
        <a
          href="https://policies.google.com/technologies/partner-sites"
          target="_blank"
          rel="noopener noreferrer"
          className="break-words text-emerald-700 underline underline-offset-2 hover:text-emerald-600"
        >
          policies.google.com/technologies/partner-sites
        </a>{" "}
        adresini ziyaret edebilirsiniz.
      </p>
    </section>

    <p className="text-xs text-slate-500">Son güncelleme: 2026-12-31</p>
  </>
);

const PrivacyContentEn = () => (
  <>
    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">1. Controller and scope</h2>
      <p>
        The controller is the TORQYX platform operator. This notice covers personal data processed on the TORQYX
        website, calculators, account area, support forms, cookie preferences, and reporting surfaces. Use the{" "}
        <Link href={withLocalePrefix("/iletisim", "en")} className="text-emerald-700 underline underline-offset-2 hover:text-emerald-600">
          Contact page
        </Link>{" "}
        or email{" "}
        <a href={`mailto:${SITE_CONTACT_EMAIL}`} className="text-emerald-700 underline underline-offset-2 hover:text-emerald-600">
          {SITE_CONTACT_EMAIL}
        </a>{" "}
        for privacy requests.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">2. Data categories</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Name, email, and message content submitted through support or contact forms.</li>
        <li>Authentication, preference, favorite tool, and recently used tool data if you use an account.</li>
        <li>Language, cookie consent, local calculation history, and project-tool records stored in your browser.</li>
        <li>IP address, device, browser, timestamp, and technical logs for security and performance.</li>
        <li>Analytics and advertising measurement data when you consent to those categories.</li>
      </ul>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">3. Purposes and legal bases</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Provide calculators, reports, and saved preferences: contract performance and legitimate interests.</li>
        <li>Respond to support requests: requested service, contract performance, and legitimate interests.</li>
        <li>Maintain security, prevent abuse, and keep logs: legitimate interests and legal obligations.</li>
        <li>Analytics measurement and experience improvement: your consent in the cookie panel.</li>
        <li>Ad delivery, personalization, and ad performance: your consent in the cookie panel.</li>
      </ul>
      <p>
        This notice is not a consent request. Necessary cookies run only as needed for the service; analytics and
        advertising technologies do not load until you allow them in the preferences panel.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">4. Retention</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Cookie consent and language preferences: up to 12 months or until changed.</li>
        <li>Local calculation history, favorites, and project-tool records: until you clear browser storage.</li>
        <li>Support requests: up to 24 months after closure.</li>
        <li>Account and synced user state: while the account is active, then within a reasonable technical deletion period.</li>
        <li>Security logs: up to 12 months for abuse review and legal requirements.</li>
        <li>Analytics measurements: up to 14 months in aggregated reports.</li>
      </ul>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">5. Sharing and transfers</h2>
      <p>
        We do not sell personal data. Limited sharing may occur with hosting, security, authentication, database,
        support, analytics, and advertising providers. Analytics and advertising providers are used only
        after you consent to the relevant category. Where vendors involve international transfers, we consider applicable
        safeguards and legal requirements.
      </p>
      <p>
        When Google AdSense is enabled, Google and certified advertising partners may use cookies or similar identifiers
        for ad delivery, frequency capping, abuse prevention, ad performance measurement, and personalization where
        permitted. If you reject the advertising category, ad technologies are limited according to your site preference.
      </p>
      <p>
        For more information about how Google uses data on partner sites and apps, please review the{" "}
        <a
          href="https://www.google.com/policies/privacy/partners/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-emerald-700 underline underline-offset-2 hover:text-emerald-600"
        >
          Google partner sites data usage policy
        </a>
        .
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">6. Services we use</h2>
      <p>
        The site uses the third-party and infrastructure services listed below to operate implemented features. Each
        service runs only when the corresponding feature is enabled or when the relevant page or endpoint is called:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Vercel and Vercel Speed Insights (@vercel/speed-insights) — Vercel Inc.:</strong> Purpose: hosting and
          page speed / Web Vitals performance measurement. Data sent: HTTP request metadata (IP address, user agent, page
          path) and Web Vitals metrics in production. When loaded/called: on every site visit (hosting) and on page
          load in production. Consent-dependent: required for hosting; Speed Insights loads in production only after
          analytics cookie consent is granted.
        </li>
        <li>
          <strong>Google Analytics 4 (G-JF8DP32BN4) — Google LLC:</strong> Purpose: traffic and page-view analytics. Data
          sent: page URL, title, referrer, technical browser/device details, and interaction events. When loaded: on the
          client only after analytics consent is granted (<code>gtag.js</code>). Consent-dependent: yes — the script
          does not load until analytics is allowed in the cookie panel, and Consent Mode v2 defaults are set to{" "}
          <code>denied</code>.
        </li>
        <li>
          <strong>Google AdSense (ca-pub-8444187117761223) — Google LLC:</strong> Purpose: ad delivery and ad
          performance measurement. Data sent: page URL, browser/device information, and Google advertising identifiers.
          When loaded: only in production when the AdSense/CMP feature flags are enabled on eligible pages.
          Consent-dependent: yes — does not load until advertising consent is granted in the cookie panel (or via Google
          CMP when regional Google CMP is enabled).
        </li>
        <li>
          <strong>Firebase Authentication and Cloud Firestore — Google LLC (Firebase):</strong> Purpose: client-side
          Google sign-in, language and recent-tool sync (<code>/api/user-state</code>)
          {COMMENTS_ENABLED ? (
            <>
              , comment stream (<code>comments</code>)
            </>
          ) : null}
          , support request storage (<code>supportRequests</code>), performance telemetry (<code>rumMetrics</code>), and
          client error logs (<code>clientErrors</code>). Data sent: Google account details/Firebase ID token, language,
          and recent-tool IDs when signed in{COMMENTS_ENABLED ? "; comment text and display name" : ""}; name, email,
          subject, message, and browser user agent in the support form; Web Vitals metrics, viewport size, error
          message/stack, page URL, and user agent in telemetry/error reports. When loaded/called: immediately on
          protected account routes or delayed on public pages, and upon sign-in
          {COMMENTS_ENABLED ? ", commenting" : ""}, support form submission, Web Vitals, or client error events.
          Consent-dependent: no — runs for requested authentication, support submission, or technical diagnostics.
        </li>
        <li>
          <strong>NextAuth (Auth.js) and Google OAuth — NextAuth / Google LLC:</strong> Purpose: server-side
          authentication and JWT session handling (credentials and, when configured, Google OAuth). Data sent: name,
          email, and account/session identifiers. When called: only when authentication routes or server endpoints reading
          sessions are called. Consent-dependent: no — necessary for login functionality.
        </li>
        <li>
          <strong>PostgreSQL (Prisma ORM):</strong> Purpose: store user accounts, saved and shared calculations
          {AI_FEATURES_ENABLED ? ", favorites, and AI explanation feedback" : ", and favorites"}. Data sent: user
          account/session fields, password hash, calculator input/output JSON, and share codes
          {AI_FEATURES_ENABLED ? " (plus feedback vote/text fields when enabled)" : ""}. When called: when account
          {AI_FEATURES_ENABLED ? ", share, or feedback" : " or share"} API endpoints are called. Consent-dependent: no
          — called during user-initiated account and sharing actions.
        </li>
        <li>
          <strong>Gmail SMTP (Nodemailer) — Google LLC:</strong> Purpose: deliver contact/support form submissions to
          the support inbox. Data sent: name, email, subject, message content, and generated request ID. When called:
          only when submitting the contact form (<code>POST /api/support</code>). Consent-dependent: no — triggered by
          your form submission to deliver your support request.
        </li>
        <li>
          <strong>Server-Side PDF Report Generation (<code>/api/generate-pdf</code>):</strong> Purpose: generate a
          downloadable PDF calculation report. Data sent: name and address of the calculator, language, date, the values
          you entered, results, calculation steps, formulas, assumptions, and references (processed transiently to build the PDF and not stored on the server after the
          response). When called: only when clicking &quot;Download PDF Report&quot;. Consent-dependent: no — triggered
          by your explicit PDF export action.
        </li>
        {AI_FEATURES_ENABLED ? (
          <>
            <li>
              <strong>OpenAI (gpt-4o) — OpenAI:</strong> Purpose: generate calculation result explanations and
              follow-up answers (<code>/api/ai/explain-result</code>). Data sent: locale, tool ID/name, inputs and
              outputs, optional audit summary, conversation history, and question text; name, email, user ID, and IP
              address are not sent to OpenAI. When called: only when clicking the explain or follow-up button.
              Consent-dependent: no — triggered by explicit user button action.
            </li>
            <li>
              <strong>Google Gemini (gemini-2.0-flash) and Groq (llama-3.1-8b-instant fallback) — Google LLC / Groq
              Inc.:</strong>{" "}
              Purpose: generate a concise technical summary of calculation results (<code>/api/ai/tool-summary</code>).
              Data sent: only locale, tool ID/name, inputs, outputs, and optional units/notes; user ID, email, and IP
              address are not sent. When called: only when clicking the technical summary button (Groq fallback is tried
              if configured and Gemini fails). Consent-dependent: no — triggered by user click.
            </li>
          </>
        ) : null}
      </ul>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">7. Your rights and preference management</h2>
      <p>
        You can request access, correction, deletion, restriction, objection, and data portability where applicable.
        Submit requests through the Contact page.
      </p>
      <CookiePreferencesButton locale="en" />
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">8. GDPR and applicable rights</h2>
      <p>
        Users in the European Economic Area have rights under GDPR (EU 2016/679). Users in Turkey have rights under
        Law No. 6698 (KVKK).{" "}
        <strong>
          Data controller: TORQYX Platform Administration (
          <a href={`mailto:${SITE_CONTACT_EMAIL}`} className="underline underline-offset-2 hover:text-emerald-700">
            {SITE_CONTACT_EMAIL}
          </a>
          ).
        </strong>{" "}
      </p>
      <p>
        To manage your Google ad preferences, visit{" "}
        <a
          href="https://adssettings.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-emerald-700 underline underline-offset-2 hover:text-emerald-600"
        >
          adssettings.google.com
        </a>
        . For information on how Google uses data on partner sites, see{" "}
        <a
          href="https://policies.google.com/technologies/partner-sites"
          target="_blank"
          rel="noopener noreferrer"
          className="break-words text-emerald-700 underline underline-offset-2 hover:text-emerald-600"
        >
          policies.google.com/technologies/partner-sites
        </a>
        .
      </p>
    </section>

    <p className="text-xs text-slate-500">Last updated: 2026-12-31</p>
  </>
);

export default async function PrivacyPolicyPage() {
  const locale = await getLocaleFromCookies();
  const copy = locale === "en" ? pageCopyEn : pageCopy;

  return (
    <PageShell>
      <JsonLd id="privacy-breadcrumb-jsonld" data={buildBreadcrumbJsonLd([{ name: locale === "tr" ? "Ana Sayfa" : "Home", path: "/" }, { name: copy.title, path: "/gizlilik" }], locale)} />
      <PageHero
        title={copy.title}
        description={copy.description}
        imageSrc={getHeroImageSrc("privacy")}
        imageAlt={copy.imageAlt}
      />

      <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700 shadow-sm md:text-base">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">{copy.title}</h2>
        {locale === "en" ? <PrivacyContentEn /> : <PrivacyContentTr />}
      </article>
    </PageShell>
  );
}
