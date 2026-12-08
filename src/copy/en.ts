import type { Copy } from './index';

export const en: Copy = {
  nav: {
    features: 'Features',
    devices: 'Devices',
    ai: 'AI assistants',
    docs: 'Docs',
    download: 'Download',
    legal: 'Policies',
    menu: 'Navigation menu',
    skip: 'Skip to content',
    theme: 'Switch site theme',
  },
  description:
    'VitaBridge is an open-source Android companion and health data bridge. Connect wearables and scales, view records locally, and use Health Connect or your own AI assistant.',
  lead: 'Connect bands, watches and smart scales over Bluetooth. See your records in one place and connect Health Connect or your own AI assistant when you need them.',
  headline: ['An open companion for', 'your devices and data'],
  android: 'Android',
  license: 'AGPLv3 open source',
  demo: {
    alt: 'VitaBridge demo showing the Today dashboard, device management and workout history',
    play: 'Play app demo',
    close: 'Close app demo',
    caption: 'VitaBridge Today dashboard',
    screenshot:
      'The VitaBridge Today dashboard shows calories, heart rate, sleep and weight',
  },
  github: 'Star on GitHub',
  values: [
    {
      title: 'Connect across brands',
      body: 'Sync supported bands, watches and scales directly over Bluetooth without vendor apps for everyday use. Some models require a pairing key.',
    },
    {
      title: 'See your day in one place',
      body: 'Check steps, heart rate, sleep and weight on a paper-card dashboard. Arrange your cards and revisit individual workouts.',
    },
    {
      title: 'Choose where data goes',
      body: 'Exchange authorized Health Connect records, export local JSONL files, push to an HTTPS Webhook or query through read-only MCP.',
    },
  ],
  gallery: {
    title: 'Inside VitaBridge',
    lead: 'Review today’s records, manage connected devices and look back at individual workouts.',
    labels: ['Today dashboard', 'Connected devices', 'Workout history'],
    previous: 'Previous screenshot',
    next: 'Next screenshot',
  },
  brand: {
    title: 'One phone, many brands',
    body: 'Features depend on the model, firmware and device protocol. Check your exact model before pairing.',
    more: 'Check device compatibility',
  },
  ai: {
    title: 'Let your AI assistant query records you share',
    body: 'With cloud sync enabled, give each assistant its own revocable read-only key. Clients that support remote MCP or REST can query your sleep, workout and weight history.',
    alt: 'Enable cloud sync on your phone, copy the configuration and connect a read-only AI assistant',
    architectureAlt:
      'Wearables and Health Connect feed the local data layer, with optional outlets for MCP, JSONL and Webhook',
    architectureLabel: 'View data flow',
    setupTitle: 'Set up your assistant',
    exampleAlt:
      'Two examples of an AI assistant querying health records and receiving weight updates',
    steps: [
      {
        title: 'Verify your email and sync',
        body: 'Sign up with an email code. When you enable cloud sync, your last 30 days of records sync automatically.',
      },
      {
        title: 'Copy the setup prompt',
        body: 'Open the app’s one-click AI setup and copy the prompt with the server URL and a read-only key.',
      },
      {
        title: 'Paste it into your assistant',
        body: 'Use an assistant with remote MCP or REST support to query your synced records.',
      },
    ],
    more: 'Explore MCP and REST',
    guide: 'Open the setup guide',
    api: 'View REST fields and examples',
    source: 'View server source code',
    pull: 'Query on demand. Read synced records through MCP or REST.',
    push: 'Receive updates. Send weigh-in and wake-up events to an HTTPS Webhook, or poll events through REST.',
    hosting:
      'The public node is api.vitabridge.org. You can run vitabridge-server yourself and change the node in the app’s advanced settings.',
  },
  privacy: {
    title: 'Your full history stays on your phone',
    body: 'Everyday use needs no account. Cloud sync is optional and uses HTTPS and server-side encryption at rest. Sync is not end-to-end encrypted. Diagnostic reports are sent after you preview and approve them.',
    more: 'Read the privacy policy',
  },
  quick: {
    title: 'Get started in three steps',
    steps: [
      {
        title: 'Install the official APK',
        body: 'Download the APK, open it on Android and confirm installation.',
      },
      {
        title: 'Pair your device',
        body: 'Grant Bluetooth access, open Devices and tap the plus button. Set up Health Connect if you want to sync workouts from other apps.',
      },
      {
        title: 'Connect your AI assistant if needed',
        body: 'Open Settings → Export & push, launch the AI setup, create a cloud account and copy the setup prompt to your assistant.',
      },
    ],
  },
  faq: {
    title: 'Frequently asked questions',
    more: 'Read the full compatibility FAQ',
    items: [
      {
        question: 'Does it work without Google Play or Health Connect?',
        answer:
          'Bluetooth sync and local dashboards still work. Health Connect exchange and the scheduled incremental JSONL and Webhook sync that use it require Health Connect to be available.',
      },
      {
        question: 'Do I need a vendor app to pair?',
        answer:
          'Most supported devices pair directly. Some Xiaomi or Amazfit models require an authentication key first. Close any app holding the Bluetooth connection before pairing.',
      },
      {
        question: 'Why do notifications stop after I clear recent apps?',
        answer:
          'Your phone can stop the background service. Go to Settings → Background operation check, review notification and battery settings, and follow the guide for autostart and locking app cards.',
      },
      {
        question: 'Do I need an account?',
        answer:
          'No. Pairing, local history and local backups work without an account. The public cloud node requires an account for cloud sync and AI access.',
      },
    ],
  },
  close: { title: 'Connect your devices', contribute: 'Contribute' },
  features: {
    title: 'Features',
    lead: 'Connect your devices, organize records locally and send data to the apps or services you choose.',
    extras: [
      {
        title: 'Import workouts and routes',
        body: 'Bring in Open Gym sessions and workouts from other apps through Health Connect. Import GPX and FIT files to view routes locally.',
      },
      {
        title: 'Local backup and migration',
        body: 'Bundle your database, preferences and local files into a ZIP. Existing Gadgetbridge backups can be imported.',
      },
      {
        title: 'Watch faces and alerts',
        body: 'Install watch faces and receive weather or filtered notifications on compatible devices. Features vary by protocol.',
      },
    ],
  },
  devices: {
    title: 'Supported devices',
    lead: 'VitaBridge uses Gadgetbridge drivers for a range of brands. Check your model and firmware before pairing.',
    wearables: 'Bands and watches',
    scales: 'Scales and body composition',
    wearablesBody:
      'Selected Huawei and Honor bands, Xiaomi and Redmi, Amazfit and Zepp OS, Garmin, Pebble, Fossil, Casio and others. Some encrypted models need an authentication key.',
    scalesBody:
      'Xiaomi Mi Body Composition Scale 1 and 2, QN, 1byone, Yunmai, Beurer and some standard BLE scales. Measurements and background wake-up vary by model.',
    limits: 'Known limits',
    limitsBody:
      'Honor Watch 5 and 6 and Xiaomi Body Composition Scale S400 are currently unsupported. The app also requires an Android-compatible OS. It does not run on HarmonyOS NEXT or iOS.',
    officialList: 'Check the Gadgetbridge device list',
    keyGuide: 'Read the pairing key guide',
  },
  download: {
    title: 'Download VitaBridge',
    button: 'Download APK',
    lead: 'Get the Android installer. Android may ask you to allow installation from your browser on the first install.',
    minAndroid: 'Minimum Android version',
    size: 'Installer size',
    date: 'Release date',
    checksum: 'SHA-256 checksum',
    pkg: 'App package name',
    primary: 'Download APK from VitaBridge',
    fallback: 'Download APK from GitHub',
    mirror: 'GitHub Releases mirror',
    notes: 'Read the release notes',
    beta: 'Public beta',
    instructions: 'Installation help',
    thanksTitle: 'Thanks for downloading VitaBridge',
    thanksBody:
      'Your download starts automatically. If your browser blocks it, use the download button below.',
    thanksStar: 'If VitaBridge helps you, consider starring the app on GitHub.',
    feedback: 'Share feedback in GitHub Issues',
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
