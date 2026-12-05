export const GTM_CONTAINER_ID = 'GTM-KHD5F52N';
export const GTM_SCRIPT_URL = `https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`;
export const GTM_INITIALIZER = `window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
window.gtag('js', new Date());`;

export function shouldLoadTagManager(hostname, pathname, production = true) {
  const publicHost = ['projektsvision.com', 'www.projektsvision.com'].includes(String(hostname).toLowerCase());
  const privateRoute = pathname === '/crm' || pathname.startsWith('/crm/');
  return production && publicHost && !privateRoute;
}
