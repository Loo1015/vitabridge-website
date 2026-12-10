import type { Copy } from './index';

export const en: Copy = {
  nav: {
    features: 'Features',
    devices: 'Devices',
    ai: 'AI assistants',
    dashboard: 'Dashboard',
    docs: 'Docs',
    download: 'Download',
    legal: 'Policies',
    menu: 'Navigation menu',
    skip: 'Skip to content',
    theme: 'Switch site theme',
  },
  description:
    'VitaBridge is an open-source Android companion and health data bridge. Connect wearables and smart scales over Bluetooth, view records locally, and connect Health Connect, remote MCP, or an API-controllable dashboard.',
  lead: 'Connect bands, watches, and smart scales directly over Bluetooth without vendor apps. View steps, heart rate, sleep, and body composition in one place—and connect Health Connect, your own AI assistant, or the programmable web dashboard whenever you want.',
  headline: 'An open companion for your devices and data',
  previewButton: 'Live data dashboard',
  deviceCheckButton: 'Browse supported devices',
  android: 'Android',
  license: 'AGPLv3 open source',
  roadmap: {
    label: 'Quick onboarding roadmap',
    items: [
      {
        step: '01 · Check model',
        title: 'Search exact models & pairing-key rules on site',
        body: 'Browse all 670 wearables and smart scales right here to check direct pairing, experimental status, and impedance calibration.',
        href: '/devices/',
        cta: 'Open device directory',
      },
      {
        step: '02 · Install APK',
        title: 'Install alongside Gadgetbridge & run keep-alive check',
        body: 'Uses a separate package ID so it coexists with upstream Gadgetbridge, with a built-in checklist for Android 13+ permissions and battery rules.',
        href: '/download/',
        cta: 'Download & verify APK',
      },
      {
        step: '03 · Preview & connect AI',
        title: 'Stay 100% local, or enable MCP & web dashboard',
        body: 'Offline by default. Enable cloud hot-cache anytime to query via MCP/REST or let your AI agent pin insights to your web dashboard.',
        href: '/dashboard/',
        cta: 'Explore dashboard',
      },
    ],
  },
  demo: {
    alt: 'VitaBridge demo showing the Today dashboard, device management and workout history',
    title: 'App demo',
    play: 'Play demo',
    pause: 'Pause demo',
    enlarge: 'View larger',
    close: 'Close app demo',
  },
  github: 'Star on GitHub',
  values: [
    {
      title: 'Connect across brands',
      body: 'Sync supported bands, watches, and smart scales directly over Bluetooth without vendor apps for daily use. Pairing-key instructions are built right into this site.',
    },
    {
      title: 'See your day in one place',
      body: 'Check steps, resting HR, sleep stages, and calibrated body fat on a clean paper-card dashboard. Reorder cards and inspect workout heart-rate curves.',
    },
    {
      title: 'Choose where data goes',
      body: 'Exchange authorized Health Connect records, export daily local JSONL files, push to an HTTPS Webhook, or query via remote MCP and the programmable dashboard.',
    },
  ],
  gallery: {
    title: 'Inside VitaBridge',
    lead: 'Review today’s records, manage connected devices, and inspect pace splits and HR zones for every workout.',
    labels: ['Today dashboard', 'Connected devices', 'Workout history'],
    previous: 'Previous screenshot',
    next: 'Next screenshot',
  },
  brand: {
    title: 'One phone, many brands',
    body: 'Search all 670 supported models across 125 brands directly on this site, including experimental drivers and auth-key notes.',
    more: 'Search all supported devices',
  },
  ai: {
    title: 'Let your AI assistant query records and drive your dashboard',
    body: 'With optional cloud sync enabled, issue each assistant its own revocable API key. Query sleep, workouts, and body trends via remote MCP or REST—or grant opt-in dashboard control so your agent can pin daily recovery briefs.',
    alt: 'Enable cloud sync on your phone, copy the configuration and connect a read-only AI assistant',
    architectureAlt:
      'Wearables and Health Connect feed the local data layer, with optional outlets for MCP, Web Dashboard, JSONL and Webhook',
    architectureLabel: 'View data-flow architecture',
    setupTitle: 'Connect your assistant in three steps',
    exampleAlt:
      'Two examples of an AI assistant querying health records and receiving weight updates',
    steps: [
      {
        title: 'Verify your email & enable sync',
        body: 'Sign up in the app with an email code to sync a rolling 30-day hot cache (your phone keeps your complete local history).',
      },
      {
        title: 'Copy one prompt or issue scoped keys',
        body: 'Copy the one-click setup prompt in the app, or manage labeled keys and dashboard control permissions from the web console.',
      },
      {
        title: 'Query trends or pin insights via API',
        body: 'Use any remote MCP or HTTP-capable agent to analyze recovery, or call /v1/dashboard/pins to pin actionable cards to your dashboard.',
      },
    ],
    cardTitle: 'MCP, REST & programmable dashboard',
    more: 'Explore MCP, REST & dashboard API',
    guide: 'Read full in-site API reference',
    dashboardCta: 'Open live data preview & API console',
    api: 'View self-describing server guide (/v1/health/guide)',
    source: 'Self-hosting deployment guide',
    pull: 'Pull on demand (Primary): Query synced summaries, sleep stages, body composition, and intraday curves via remote MCP (/mcp) or read-only REST (/v1/health/*).',
    push: 'Push & dashboard control (Advanced): Receive real-time weigh-in and wake-up events via HTTPS Webhook, poll /v1/health/events with cursors, or let agents pin cards via /v1/dashboard/pins.',
    hosting:
      'The default node is api.vitabridge.org, and the Web Dashboard connects directly from your browser over HTTPS. You can also self-host vitabridge-server with Docker and switch endpoints anytime.',
  },
  privacy: {
    title: 'Your full history stays on your phone',
    body: 'Everyday Bluetooth sync and local charts require no account. Cloud sync is an opt-in 30-day rolling hot cache (7 days for backfills) protected by HTTPS and server-side AES-256-GCM encryption at rest (not end-to-end encrypted), stripping raw Bluetooth MACs and raw sensor arrays before upload.',
    more: 'Read the privacy policy',
  },
  quick: {
    title: 'Get started in three steps',
    steps: [
      {
        title: 'Verify your model & install the official APK',
        body: 'Search your wearable or scale in the on-site Device Directory to check pairing requirements, then install the signed APK (coexists with Gadgetbridge).',
        href: '/devices/',
        cta: 'Search supported devices',
      },
      {
        title: 'Pair over Bluetooth & run keep-alive check',
        body: 'Close any vendor app holding the Bluetooth link, pair under Devices → +, and review Settings → Background operation check.',
        href: '/docs/pairing-key/',
        cta: 'Pairing key & keep-alive guide',
      },
      {
        title: 'Enable Health Connect, Web Dashboard, or AI access',
        body: 'Link Health Connect for external workouts like Open Gym, or enable cloud sync to inspect trends and manage API keys in the Web Dashboard.',
        href: '/dashboard/',
        cta: 'Open web dashboard',
      },
    ],
  },
  faq: {
    title: 'Frequently asked questions',
    more: 'Read the full in-site compatibility & troubleshooting guide',
    items: [
      {
        question: 'Does it work without Google Play or Health Connect?',
        answer:
          'Yes. Direct Bluetooth sync, notifications, local charts, remote MCP / REST cloud sync, and instant weigh-in or wake-up events all work without Health Connect. Only third-party app exchange and HC-driven scheduled JSONL/Webhook exports require Health Connect.',
      },
      {
        question:
          'Do I need a vendor app to pair? Which models need a pairing key?',
        answer:
          'Honor/Huawei bands, Garmin, Pebble, QN-Scale, 1byone, OKOK, Yunmai, and PICOOC pair directly. Encrypted Xiaomi/Redmi/Amazfit wearables and Xiaomi S400/S800 scales require a one-time 32-char hex key—close the vendor app before pairing so it does not hog Bluetooth. Full steps are on our Pairing Key Guide.',
      },
      {
        question:
          'Why do notifications stop when swiping away recent apps? How does overnight scale wake work?',
        answer:
          'Aggressive OEM ROMs kill third-party services on swipe. Complete all 5 checks under Settings → Background operation check, enable Companion Device Association, and lock the card in Recents. On Android 8+, enable Wake on weigh-in and stand still on the scale for 5–10 seconds.',
      },
      {
        question:
          'Does the Web Dashboard route my health data through a middle server?',
        answer:
          'No. The website serves static frontend assets only—your browser talks directly to api.vitabridge.org (or your self-hosted HTTPS server) over CORS, and credentials remain inside your current browser tab session (sessionStorage).',
      },
    ],
  },
  close: {
    title: 'Connect your devices',
    contribute: 'Read docs & self-hosting guide',
  },
  features: {
    title: 'Features',
    lead: 'Focused on reliable multi-brand Bluetooth sync and open health data portability—offline by default, with every outlet under your control.',
    extras: [
      {
        title: 'Cross-app workouts & HR backfill',
        body: 'Automatically import Open Gym strength sessions and workouts via Health Connect, backfilling continuous band heart rate, Z1–Z5 HR zones, and pace splits, plus offline GPX / FIT route import.',
      },
      {
        title: 'Impedance body-fat calibration & ECG waveform',
        body: 'Calibrate raw scale impedance locally using waist-tape measurements with trend stabilization, paired with a 24-hour ECG-style heart-rate waveform on Today.',
      },
      {
        title: 'Local watchfaces & zero-cloud ZIP backups',
        body: 'Install local watchfaces on supported models (Honor .hnt, Huawei .hwt, Xiaomi/Huami .bin/.zpk, Pebble .pbw, Fossil .wfb) and bundle full backups or import upstream Gadgetbridge archives.',
      },
      {
        title: 'Remote MCP, programmable dashboard & open outlets',
        body: 'Query via remote MCP and read-only REST, control your Web Dashboard and pinned insights via API, export daily JSONL for Obsidian, or stream HMAC-signed HTTPS Webhooks.',
      },
    ],
  },
  devices: {
    title: 'Supported devices directory',
    lead: 'Synchronized directly from VitaBridge’s Android driver registry. Search all 670 models across 125 brands by category, pairing-key requirement, and scale impedance calibration without leaving the site.',
    jumpDirectory: 'Search models',
    jumpScales: 'Smart scale matrix',
    jumpPairingKey: 'Pairing key guide',
    jumpOs: 'Phone OS matrix',
    searchPlaceholder:
      'Search by brand or model (e.g. Honor Band 10, S400, Mi Band 9, Forerunner 265, QN-Scale, Yunmai…)',
    summaryTemplate:
      '{brands} brands · {total} models ({exp} experimental · {key} require pairing key)',
    filterShowing: 'Showing {shown} matching models across {brands} brands',
    expandAll: 'Expand all brands',
    collapseAll: 'Collapse all brands',
    showAllBrands: 'Show all {total} brands (+{more} more)',
    showTopBrands: 'Show top {top} brands only',
    resetFilters: 'Reset filters',
    emptySearch:
      'No matching models found. Try searching by series name (e.g. Band 10, Bip, GTR, S400) or resetting category filters.',
    categories: {
      all: 'All',
      watch: 'Watches',
      band: 'Bands',
      scale: 'Scales',
      ring_strap: 'Rings & Straps',
      medical: 'Health Monitors',
      peripheral: 'Audio & Peripherals',
    },
    quickToggles: {
      directOnly: 'Direct pairing (no key)',
      authKeyOnly: 'Requires pairing key',
      calibratedScale: 'Impedance calibration',
      stableOnly: 'Stable drivers only',
    },
    badges: {
      experimental: 'Experimental',
      authKey: 'AuthKey',
      direct: 'Direct',
      impedance: 'Tape calibration',
      modelsSuffix: 'models',
    },
    osTitle: 'Phone OS & platform compatibility',
    osRows: [
      {
        os: 'Android 14 and later (Recommended)',
        status: 'Full support',
        tone: 'good',
        note: 'Health Connect is built into the OS. Persistent BLE, Companion Device Association, hardware-filtered scale wake-up, and all outlets work out of the box.',
      },
      {
        os: 'Android 8.0 – 13',
        status: 'Full support',
        tone: 'good',
        note: 'Supports hardware-filtered BLE scale wake and Companion Device Association. Android 8–11 require system Location for BLE scans; Android 13+ sideloaded APKs need Allow restricted settings; Android 9–13 install Health Connect separately.',
      },
      {
        os: 'Android 7.0 – 7.1 (API 24–25)',
        status: 'Basic support',
        tone: 'info',
        note: 'Minimum supported OS. Wearable sync and local charts work; lacks Android 8+ hardware-filtered overnight scale wake and Companion Device Manager.',
      },
      {
        os: 'HarmonyOS 2 / 3 / 4.x',
        status: 'Partial support',
        tone: 'warn',
        note: 'Bluetooth sync, local dashboard, remote MCP / REST cloud sync, and instant weigh-in/wake-up events work. Scheduled HC-based JSONL/Webhook sync is unavailable without native Health Connect.',
      },
      {
        os: 'HarmonyOS 5 / NEXT & iOS',
        status: 'Unsupported',
        tone: 'muted',
        note: 'Android APK only. HarmonyOS NEXT removed the AOSP layer and there is no native iOS app.',
      },
    ],
    scaleTitle: 'Smart scale & body-composition matrix',
    scaleLead:
      'Scales reporting raw electrical impedance support local waist-tape body-fat calibration and trend smoothing inside VitaBridge. Overnight hands-free wake requires Android 8.0+; stand still for 5–10 seconds so the low-power BLE scan window catches the broadcast.',
    scaleHeaders: [
      'Scale family',
      'Metrics',
      'Pairing',
      'Background wake & power modes',
    ],
    scaleRows: [
      {
        model: 'Xiaomi Mi Body Composition Scale 1 / 2',
        metrics: 'Weight + impedance body fat + local tape calibration',
        pairing: 'Direct (no key)',
        wake: 'Always-on wake, scheduled windows, and auto-sleep after N seconds',
      },
      {
        model: 'Xiaomi Mi Smart Scale 1 / 2',
        metrics: 'Weight only',
        pairing: 'Direct (no key)',
        wake: 'Always-on wake, scheduled windows, and auto-sleep',
      },
      {
        model: 'Xiaomi Body Composition Scale S400 / S400 Pro (Experimental)',
        metrics: 'Weight + dual-frequency impedance + local tape calibration',
        pairing: '32-char Mi Home Bindkey (passive broadcast decrypt)',
        wake: 'Passive MiBeacon v5 advertisement decryption with zero GATT connection drain',
      },
      {
        model: 'Xiaomi Scale S800 / S200 (Experimental)',
        metrics: 'Weight only',
        pairing: '32-char Mi Home Bindkey',
        wake: 'Passive MiBeacon v5 broadcast capture',
      },
      {
        model: 'QN-Scale (Chipsea CS20) & 1byone Health Scale',
        metrics:
          'Weight + impedance body fat (1byone supports tape calibration)',
        pairing: 'Direct (no key)',
        wake: 'Full support for always-on wake, scheduled windows, and auto-sleep',
      },
      {
        model:
          'OKOK Chipsea / Yunmai (SE · Mini · Scale 3) / PICOOC Mini Lite (Experimental)',
        metrics: 'Weight + impedance body fat + local tape calibration',
        pairing: 'Direct (no key)',
        wake: 'Background listening captures stabilized readings',
      },
      {
        model: 'Generic BLE Weight Scale (GATT 0x181D)',
        metrics: 'Standard GATT weight (firmware-dependent)',
        pairing: 'Direct (no key)',
        wake: 'Continuous or manual listening; scale manages its own power-off',
      },
    ],
    keyTitle: 'In-site pairing key (AuthKey / Bindkey) guide',
    keyLead:
      'Models badged “Direct” above (Honor Band 9/10, Huawei bands/watches, Garmin, Pebble, QN-Scale, 1byone, Yunmai, etc.) pair without any key. Only encrypted models badged “AuthKey” require a one-time 32-character hex key before first connection.',
    keySteps: [
      {
        title: '1. Know which key format your device uses',
        body: 'Encrypted Xiaomi / Redmi bands and watches (Mi Band 8/9/10, Redmi Watch series) and newer Amazfit / Zepp OS devices use a 32-hex-character AuthKey entered with a 0x prefix in VitaBridge (34 characters total, e.g. 0x1a2b...). Xiaomi Scale S400 / S800 models use a 32-hex-character MiBeacon Bindkey (upper or lower case hex; VitaBridge normalizes it automatically).',
      },
      {
        title: '2. Extract the key once from cloud or local storage',
        body: '(a) Cloud token extractor: Pair the device once in the official Mi Fitness / Zepp / Mi Home app so its key syncs to your vendor account, then run an open-source desktop extractor (such as Huami-token or Xiaomi-cloud-tokens-extractor) to list your device’s Bluetooth AuthKey or Bindkey. (b) Rooted Android: Read the 32-char hex key directly from /data/data/com.mi.health or com.xiaomi.hm.health databases/logs.',
      },
      {
        title:
          '3. Stop the vendor app (do NOT unpair!) and enter the key in VitaBridge',
        body: 'Do not tap “Unpair / Factory reset” inside the vendor app—unpairing invalidates the key! Instead, force-stop or uninstall the vendor app so it releases the Bluetooth connection. Open VitaBridge → Devices → tap +, select your device, paste the key in its authentication settings, and connect.',
      },
    ],
    keyFaqLink: 'Read detailed pairing troubleshooting',
    compatFaqLink: 'View sleep stages & OS compatibility FAQ',
  },
  dashboard: {
    title: 'Health data preview & programmable dashboard',
    lead: 'Explore an interactive 14-day sample dataset right in your browser with no sign-in, or connect directly to api.vitabridge.org (or your self-hosted node) to inspect live trends, manage API keys, and control widgets and pinned insights via REST.',
    archBadge:
      'Direct browser-to-API over HTTPS · Credentials never touch a middle tier',
    modes: {
      demo: 'Interactive Demo (No login)',
      apikey: 'API Key Direct (vb_mcp_*)',
      account: 'Account Sign-in & Key Console',
    },
    conn: {
      serverLabel: 'Server Node (HTTPS)',
      serverPlaceholder: 'https://api.vitabridge.org',
      tokenLabel: 'API Key (vb_mcp_xxx)',
      tokenPlaceholder:
        'Paste a read-only or dashboard-writable vb_mcp_... key',
      emailLabel: 'Account Email',
      emailPlaceholder: 'you@example.com',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Enter cloud sync password',
      anonToggle:
        'Sign in with self-hosted anonymous Account ID + Recovery Code',
      emailToggle: 'Back to email & password sign-in',
      accountIdLabel: 'Account ID (vb_...)',
      recoveryLabel: 'Recovery Code (vbr_...)',
      rememberSession:
        'Keep credentials in this tab session only (sessionStorage)',
      connectBtn: 'Connect & load live dashboard',
      loginBtn: 'Sign in to account console',
      disconnectBtn: 'Disconnect & return to demo',
      refreshBtn: 'Refresh snapshot',
      demoBanner:
        'Viewing the interactive Demo Preview using a built-in 14-day sample dataset (wearable sleep/HR, smart scale, and workout sessions). Switch time windows, try API dashboard controls below, or pick API Key / Account Sign-in above to connect your own server.',
      connectedReadOnly:
        'Connected with read-only API key · Charts & layout are read-only',
      connectedEditable:
        'Connected with write-capable session · Customize widgets, targets & pins via UI or API',
    },
    controls: {
      rangeLabel: 'Time window',
      days7: '7 days',
      days14: '14 days',
      days30: '30 days',
      days90: '90 days',
      focusLabel: 'Primary trend',
      customizeBtn: 'Widgets & targets',
      apiControlBtn: 'API control & playground',
      keyManagerBtn: 'API keys & cloud cache',
    },
    metrics: {
      steps: 'Daily steps',
      resting_hr: 'Resting HR',
      hrv: 'HRV (RMSSD)',
      sleep: 'Sleep duration',
      weight: 'Calibrated weight',
      body_fat: 'Body fat %',
      spo2: 'Avg SpO2',
      stress: 'Avg stress',
      active_kcal: 'Active kcal',
    },
    kpis: {
      steps: 'Avg daily steps',
      rhr: 'Resting HR / HRV',
      sleep: 'Avg main sleep',
      body: 'Latest weight / fat',
      vitals: 'Avg SpO2 / stress',
      workouts: 'Workouts in range',
      goalPrefix: 'Goal',
    },
    sections: {
      pinsTitle: 'AI Assistant / API Pinned Insights',
      pinsEmpty:
        'No pinned insight cards yet. Let your AI agent call POST /v1/dashboard/pins to pin daily recovery briefs, or simulate an agent push below.',
      addPinDemo: 'Simulate AI morning brief pin',
      overviewTitle: 'Core trend & target threshold',
      intradayTitle: 'High-resolution intraday curve',
      sleepTitle: 'Sleep architecture & nightly hypnogram',
      bodyTitle: 'Weight & calibrated body-fat trend',
      workoutsTitle: 'Multi-source workouts, HR zones & curves',
      devicesTitle: 'Paired hardware snapshots',
      eventsTitle: 'Live event stream',
      layoutTitle: 'Dashboard layout & targets',
      keysTitle: 'API key issuance, dashboard scope & hot-cache control',
      playgroundTitle: 'Interactive REST & Dashboard Control API Playground',
    },
  },
  download: {
    title: 'Download VitaBridge',
    button: 'Download APK',
    lead: 'Get the signed Android installer (uses an independent package name so it coexists with upstream Gadgetbridge). Allow browser installation when prompted on first install.',
    minAndroid: 'Minimum Android version',
    size: 'Installer size',
    date: 'Release date',
    checksum: 'APK file SHA-256 checksum',
    certFingerprint: 'Official signing cert SHA-256',
    pkg: 'App package name',
    primary: 'Download APK from VitaBridge CDN',
    fallback: 'Download APK from GitHub',
    mirror: 'GitHub Releases mirror',
    notes: 'Release notes',
    beta: 'Public beta',
    instructions: 'In-site setup & sideload guide',
    sideloadTitle: 'First-install checklist (30-second read)',
    sideloadTips: [
      'Greyed-out Notification Access on Android 13+: Open system Settings → Apps → VitaBridge → top-right menu (⋮) → Allow restricted settings first.',
      'Migrating from Gadgetbridge: Export a ZIP backup from Gadgetbridge and import it directly under Settings → Backup & migration.',
      'Switching from a local debug build to official Release APK: Back up first and uninstall the debug build—Android blocks in-place updates across different signing keys.',
    ],
    thanksTitle: 'Thanks for downloading VitaBridge',
    thanksBody:
      'Your download starts automatically. If your browser blocks it, use the button below—then check our pairing guide or explore the live data dashboard.',
    thanksStar:
      'If VitaBridge helps you, consider starring the repository on GitHub.',
    feedback: 'Report device feedback or Issues',
  },
  legal: {
    title: 'Policies and licensing',
    lead: 'Read how VitaBridge handles data, how the cloud service works, and how the code is licensed.',
    draft: 'Draft – pending owner review',
  },
  missing: {
    title: 'Page not found',
    lead: 'Check the address or return to the VitaBridge homepage.',
    home: 'Back to home',
  },
};
