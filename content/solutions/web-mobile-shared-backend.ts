import type { Solution } from './index';

export const webMobileSharedBackendSolution: Solution = {
  "slug": "web-mobile-shared-backend",
  "title": "One backend for web and mobile products",
  "group": "workflow",
  "intro": "Keep business rules and customer records consistent across a browser platform and companion app. Shared APIs reduce duplicate business logic, but each client still needs platform-specific testing and recovery behaviour.",
  "service": "mobile-app-development",
  "study": "glitz-and-glamour-studio",
  "workflow": [
    {
      "title": "Contract",
      "text": "Define versioned API requests, responses and authorization independently of screen layouts."
    },
    {
      "title": "Share",
      "text": "Keep bookings, balances and permissions authoritative on the server rather than in separate client stores."
    },
    {
      "title": "Synchronise",
      "text": "Specify stale reads, retries and offline behaviour for each task."
    },
    {
      "title": "Release",
      "text": "Plan backwards-compatible changes so an older installed app can coexist with a newer web client."
    }
  ],
  "questions": [
    "Which actions must work offline, and which require live confirmation?",
    "How long must old app versions remain supported?",
    "Where do native permissions and store requirements affect the workflow?"
  ],
  "risks": [
    [
      "Client drift",
      "Validate business commands on the server for both clients."
    ],
    [
      "Offline ambiguity",
      "Show pending versus confirmed writes and replay with stable keys."
    ],
    [
      "Framework assumptions",
      "Both React Native and Flutter can consume a shared HTTP API."
    ]
  ],
  "example": "Illustrative scenario: a mobile app shows a cached booking. A cancellation is not confirmed until the shared backend accepts it; the web client then sees the same authoritative state.",
  "guides": [
    "wallet-passes-vs-loyalty-app",
    "flutter-vs-react-native-which-should-you-choose",
    "how-much-does-it-cost-to-build-a-mobile-app"
  ],
  "sources": [
    {
      "label": "OWASP authorization guidance",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
    },
    {
      "label": "W3C data minimization principles",
      "url": "https://www.w3.org/TR/privacy-principles/#data-minimization"
    }
  ],
  "updatedAt": "2026-11-30",
  "published": true
};
