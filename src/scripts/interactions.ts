const FAVORITES_KEY = 'shrine-portal:favorites';
const VISITED_KEY = 'shrine-portal:visited';

function getList(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function setList(key: string, list: string[]) {
  localStorage.setItem(key, JSON.stringify(list));
}

function toggle(key: string, id: string): boolean {
  const list = getList(key);
  const index = list.indexOf(id);
  if (index === -1) {
    list.push(id);
  } else {
    list.splice(index, 1);
  }
  setList(key, list);
  return list.includes(id);
}

function applyState(btn: HTMLElement, active: boolean) {
  btn.setAttribute('aria-pressed', String(active));
  btn.classList.toggle('is-active', active);
  const label = btn.querySelector('[data-label]');
  const activeText = btn.dataset.labelActive;
  const inactiveText = btn.dataset.labelInactive;
  if (label && activeText && inactiveText) {
    label.textContent = active ? activeText : inactiveText;
  }
}

function initButtons(selector: string, key: string) {
  const list = getList(key);
  document.querySelectorAll<HTMLElement>(selector).forEach((btn) => {
    const id = btn.dataset.shrineId;
    if (!id) return;
    applyState(btn, list.includes(id));
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const active = toggle(key, id);
      document
        .querySelectorAll<HTMLElement>(`${selector}[data-shrine-id="${id}"]`)
        .forEach((match) => applyState(match, active));
    });
  });
}

initButtons('[data-favorite-btn]', FAVORITES_KEY);
initButtons('[data-visited-btn]', VISITED_KEY);

type AffiliatePartner = 'booking' | 'tripcom' | 'rakuten' | 'klook' | 'amazon';

function detectAffiliatePartner(href: string): AffiliatePartner | null {
  let hostname: string;
  try {
    hostname = new URL(href, window.location.href).hostname;
  } catch {
    return null;
  }
  if (hostname.includes('booking.com')) return 'booking';
  if (hostname.endsWith('trip.com')) return 'tripcom';
  if (hostname.includes('rakuten.co.jp')) return 'rakuten';
  if (hostname.includes('klook.com')) return 'klook';
  if (hostname.includes('amazon.co.jp')) return 'amazon';
  return null;
}

/**
 * どの場所のボタンが押されたかを返す。各コンポーネントの data-aff-placement を使い、
 * 印がない本文中のリンクは article-body、それ以外は other。
 */
function detectAffiliatePlacement(link: HTMLAnchorElement): string {
  const marked = link.closest<HTMLElement>('[data-aff-placement]');
  if (marked?.dataset.affPlacement) return marked.dataset.affPlacement;
  return link.closest('.prose') ? 'article-body' : 'other';
}

function initAffiliateClickTracking() {
  document.addEventListener('click', (event) => {
    const link = (event.target as HTMLElement).closest?.('a[href]') as HTMLAnchorElement | null;
    if (!link) return;
    const partner = detectAffiliatePartner(link.href);
    if (!partner) return;
    const gtag = (window as typeof window & { gtag?: (...args: unknown[]) => void }).gtag;
    gtag?.('event', 'affiliate_click', {
      affiliate_partner: partner,
      affiliate_placement: detectAffiliatePlacement(link),
      link_url: link.href,
      page_path: window.location.pathname,
    });
  });
}

initAffiliateClickTracking();

/**
 * サイト内リンクのクリック位置（link_block）。回遊導線のどこが使われているかを GA4 で見るため。
 * 各ブロックの data-link-block を使い、印がないものは header / footer / article-body / other。
 */
function detectLinkBlock(link: HTMLAnchorElement): string {
  const marked = link.closest<HTMLElement>('[data-link-block]');
  if (marked?.dataset.linkBlock) return marked.dataset.linkBlock;
  if (link.closest('header')) return 'header';
  if (link.closest('footer')) return 'footer';
  if (link.closest('.prose')) return 'article-body';
  return 'other';
}

/** リンク先の種類（言語の接頭辞を除いて判定する）。 */
function detectLinkTarget(pathname: string): string {
  const path = pathname.replace(/^\/(en|zh|es|fr|ko)(?=\/|$)/, '') || '/';
  if (path === '/') return 'home';
  if (/^\/shrines\/[^/]+\/?$/.test(path)) return 'shrine';
  if (/^\/shrines\/?$/.test(path)) return 'shrine-list';
  if (/^\/guides\/[^/]+\/?$/.test(path)) return 'guide';
  if (/^\/guides\/?$/.test(path)) return 'guide-list';
  if (/^\/calendar(\/|$)/.test(path)) return 'calendar';
  if (/^\/glossary(\/|$)/.test(path)) return 'glossary';
  if (/^\/deities(\/|$)/.test(path)) return 'deities';
  if (/^\/travel(\/|$)/.test(path)) return 'travel';
  return 'other';
}

function initInternalLinkTracking() {
  document.addEventListener('click', (event) => {
    const link = (event.target as HTMLElement).closest?.('a[href]') as HTMLAnchorElement | null;
    if (!link) return;
    // 同じサイト内の別ページへのリンクだけを数える（外部・アフィリエイト・ページ内のジャンプは除く）
    if (link.origin !== window.location.origin) return;
    if (link.pathname === window.location.pathname && link.hash) return;
    const gtag = (window as typeof window & { gtag?: (...args: unknown[]) => void }).gtag;
    gtag?.('event', 'internal_link_click', {
      link_block: detectLinkBlock(link),
      link_target: detectLinkTarget(link.pathname),
      link_url: link.pathname,
      page_path: window.location.pathname,
    });
  });
}

initInternalLinkTracking();

/**
 * 当サイトの公式X（@shrine2026）へのクリック。どこのボタンが押されたかを link_block で見る
 * （header / mobile-menu / footer / x-follow=神社ページと特集記事の下の案内）。
 * 各神社の公式Xへのリンクは数えない。
 */
function initOfficialXTracking() {
  document.addEventListener('click', (e) => {
    const link = (e.target as HTMLElement | null)?.closest?.('a');
    if (!link || link.href.replace(/\/$/, '') !== 'https://x.com/shrine2026') return;
    const gtag = (window as typeof window & { gtag?: (...args: unknown[]) => void }).gtag;
    gtag?.('event', 'x_follow_click', {
      link_block: link.closest('#mobile-menu') ? 'mobile-menu' : detectLinkBlock(link),
      page_path: window.location.pathname,
    });
  });
}

initOfficialXTracking();
