const REPORTED_PAGE_KEY = "torqyx:reported-page";

/**
 * Remembers the page a visitor was on when they pressed "Hata bildir / Report an issue".
 *
 * The page used to travel in the link itself (`/iletisim?subject=bug&page=...`), which gave
 * crawlers one near-identical contact page per site page. The link is now the same everywhere.
 */
export const rememberReportedPage = (pathname: string) => {
  try {
    window.sessionStorage.setItem(REPORTED_PAGE_KEY, pathname);
  } catch {
    // Storage can be blocked; the contact form simply opens without a prefilled page.
  }
};

/** Returns the remembered page once, then forgets it. */
export const takeReportedPage = (): string | null => {
  try {
    const value = window.sessionStorage.getItem(REPORTED_PAGE_KEY);
    if (value) window.sessionStorage.removeItem(REPORTED_PAGE_KEY);
    return value;
  } catch {
    return null;
  }
};
