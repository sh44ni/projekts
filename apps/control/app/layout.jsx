import './base.css';
export const metadata = {
  metadataBase: new URL('https://control.projektsvision.com'),
  title: { default: 'Workspace | Projekts Vision', template: '%s' },
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
};
export default function ControlRoot({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
