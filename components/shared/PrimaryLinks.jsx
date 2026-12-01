'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
const LINKS = [['Services','/services'],['Solutions','/solutions'],['Work','/case-studies'],['Guides','/blog'],['Tools','/tools']];
export default function PrimaryLinks({ mobile = false }) {
  const pathname = usePathname();
  const links = mobile ? [...LINKS,['About','/about'],['Pricing','/pricing']] : LINKS;
  return <ul className={mobile ? 'mobile-sheet-links' : 'nav-links'}>{links.map(([name,href]) => <li key={href}><Link href={href} prefetch={false} className={`${mobile ? 'mobile-sheet-link' : 'nav-link'}${pathname === href || pathname?.startsWith(href + '/') ? ' is-active' : ''}`} aria-current={pathname === href ? 'page' : undefined} data-sheet-link={mobile || undefined}>{name}</Link></li>)}</ul>;
}
