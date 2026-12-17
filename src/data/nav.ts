export interface NavItem {
  href: string;
  label: string;
}

export const nav: NavItem[] = [
  { href: '/', label: '首頁' },
  { href: '/agenda/', label: '議程' },
  { href: '/venue/', label: '會場交通' },
  { href: '/recap/', label: '回顧' },
  { href: '/about/', label: '關於' },
  { href: '/partners/', label: '夥伴' },
  { href: '/team/', label: '團隊' },
];

export function isCurrent(itemHref: string, pathname: string): boolean {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
  const appPath = basePath && (pathname === basePath || pathname.startsWith(`${basePath}/`))
    ? pathname.slice(basePath.length) || '/'
    : pathname;
  const path = appPath.endsWith('/') ? appPath : `${appPath}/`;
  if (itemHref === '/') return path === '/';
  return path.startsWith(itemHref);
}

