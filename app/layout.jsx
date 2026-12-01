import './globals.css';
import './growth.css';
import { SITE } from '../content/site';
import {
  buildMetadata,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from '../lib/seo';
import ProboChatLoader from '../components/chat/ProboChatLoader';
import AnalyticsTracker from '../components/analytics/AnalyticsTracker';

export const metadata = {
  ...buildMetadata({
    title: `Custom Software & AI Automation Company | ${SITE.name}`,
    description:
      'Custom software, web and mobile apps, startup MVPs, AI automation, technical SEO, and Google & Meta Ads built since 2021 with full code ownership.',
    path: '/',
  }),
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const orgSchema = buildOrganizationSchema();
const webSiteSchema = buildWebSiteSchema();

const introPendingScript = `(function () {
  var d = document.documentElement;
  if (window.location.search.indexOf('measure=1') !== -1 && window.PerformanceObserver) {
    try {
      var tasks = [];
      new PerformanceObserver(function (list) {
        list.getEntries().forEach(function (e) { tasks.push({ start: e.startTime, duration: e.duration }); performance.mark('app:longtask:' + e.duration.toFixed(1)); });
        d.dataset.performanceTasks = JSON.stringify(tasks.slice(-100));
      }).observe({ type: 'longtask', buffered: true });
      new PerformanceObserver(function (list) {
        d.dataset.performanceInputs = JSON.stringify(list.getEntries().filter(function (e) { return e.interactionId; }).map(function (e) { return { name: e.name, duration: e.duration, delay: e.processingStart - e.startTime }; }));
      }).observe({ type: 'event', buffered: true, durationThreshold: 16 });
    } catch (e) {}
  }
  var reduced = false;
  var isMob = false;
  try {
    reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    isMob = window.innerWidth <= 768 || !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    if (window.location.pathname !== '/') {
      d.classList.remove('js-intro-pending');
    } else {
      var noIntro = window.location.search.indexOf('intro=0') !== -1;
      if (isMob || reduced || noIntro) {
        d.classList.remove('js-intro-pending');
      } else {
        setTimeout(function () {
          d.classList.remove('js-intro-pending');
        }, 2200);
      }
    }
  } catch (e) {
    d.classList.remove('js-intro-pending');
  }
  try {
    if (
      !isMob &&
      !reduced &&
      !(navigator.connection && (navigator.connection.saveData || navigator.connection.effectiveType === 'slow-2g' || navigator.connection.effectiveType === '2g')) &&
      'IntersectionObserver' in window
    ) {
      d.classList.add('js-reveal-ready');
      window.addEventListener('error', function () {
        d.classList.remove('js-reveal-ready');
      }, { once: true });
    }
  } catch (e) {
    d.classList.remove('js-reveal-ready');
  }
})();`;

const noScriptFallback = `html.js-intro-pending [data-eyebrow],html.js-intro-pending [data-h1-line],html.js-intro-pending [data-subhead],html.js-intro-pending [data-primary-cta],html.js-intro-pending [data-secondary-cta],html.js-intro-pending .service-chip,html.js-intro-pending .probo-button{opacity:1!important;visibility:visible!important}div[hidden][id^="S:"]{display:block!important}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="js-intro-pending" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/outfit-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
        />
        <script dangerouslySetInnerHTML={{ __html: introPendingScript }} />
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: noScriptFallback }} />
        </noscript>
      </head>
      <body>{children}<ProboChatLoader /><AnalyticsTracker /></body>
    </html>
  );
}
