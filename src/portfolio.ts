const kitSource = 'https://github.com/sajad-ahmadi-s/ui_kit';
const phoneGallery = [
  {
    file: 'tsuishin-thread.webp',
    title: 'Conversation',
    alt: 'A Kyoto itinerary in the light Paper theme',
  },
  {
    file: 'tsuishin-dark.webp',
    title: 'Dark mode',
    alt: 'The same conversation in the dark theme',
  },
  {
    file: 'tsuishin-actions.webp',
    title: 'Message actions',
    alt: 'Quick reactions and the reply, copy, forward and pin menu',
  },
  {
    file: 'tsuishin-search.webp',
    title: 'Search history',
    alt: 'Three messages matching Kyoto in a conversation with Aya',
  },
  {
    file: 'tsuishin-match.webp',
    title: 'Jump to a match',
    alt: 'The selected Kyoto Station message highlighted in context',
  },
  {
    file: 'tsuishin-emoji.webp',
    title: 'Emoji picker',
    alt: 'Searchable emoji grid below a selected message',
  },
  {
    file: 'tsuishin-themes.webp',
    title: 'Choose a theme',
    alt: 'Theme list with a preview of incoming and outgoing messages',
  },
  {
    file: 'tsuishin-signin.webp',
    title: 'Sign in',
    alt: 'Login form with the Tsuishin calligraphy and mountain artwork',
  },
].map((screen) => ({ ...screen, width: 900, height: 1957 }));

const kitGallery = [
  {
    file: 'ui-kit-gallery.webp',
    title: 'Gallery overview',
    alt: 'Flutter component gallery with theme and text direction controls',
  },
  {
    file: 'ui-kit-controls.webp',
    title: 'Buttons and states',
    alt: 'Action buttons, segmented controls and badges in Midnight',
  },
  {
    file: 'ui-kit-colors.webp',
    title: 'Color tokens',
    alt: 'Paper swatches for surfaces, text and feedback states',
  },
  {
    file: 'ui-kit-type.webp',
    title: 'Typography',
    alt: 'Type scale from display to body text in Paper',
  },
  {
    file: 'ui-kit-inputs.webp',
    title: 'Form controls',
    alt: 'Search, password, selection and slider controls in Paper',
  },
  {
    file: 'ui-kit-icons.webp',
    title: 'Animated icons',
    alt: 'Midnight gallery with reversible icon examples above the static icon grid',
  },
].map((screen) => ({ ...screen, width: 1600, height: 1025 }));

const manabiGallery = [
  { file: 'manabi-organizer.webp', title: 'Organizer dashboard', alt: 'Organizer dashboard with fictional classroom exams', width: 1206, height: 2622 },
  { file: 'manabi-student.webp', title: 'Student dashboard', alt: 'Student dashboard with sample exams', width: 1206, height: 2622 },
  { file: 'manabi-create-exam.webp', title: 'Create an exam', alt: 'Exam creation with question and scoring options', width: 1206, height: 2622 },
  { file: 'manabi-marking.webp', title: 'Mark written work', alt: 'An organizer reviews a sample written answer', width: 1206, height: 2622 },
  { file: 'manabi-persian-settings.webp', title: 'Persian and dark mode', alt: 'Persian settings in dark mode with enlarged text', width: 1206, height: 2622 },
  { file: 'manabi-web-dark.webp', title: 'Web dashboard', alt: 'Organizer dashboard in the web layout and dark mode', width: 1440, height: 857 },
];

const tsuishinSource = 'https://github.com/sajad-ahmadi-s/tsuishin';

export const projects = [
  {
    id: 'chairside',
    link: {
      label: 'App Store',
      href: 'https://apps.apple.com/us/app/elva-chairside-dental-notes/id6777643455?platform=ipad',
    },
    caption: 'iPad screenshot',
    prototype: 'https://chairside.elva.ai/voice-recording/',
    name: 'Elva Chairside',
    summary: 'Visit recording and transcription',
    company: 'Elva AI',
    role: 'Lead Developer',
    challenge:
      'A clinician needs to document a visit while staying focused on the patient. The team also needs a clear way to start, pause and finish recording on an iPad.',
    contributions: [
      'As Lead Developer at Elva AI, I coordinated testing and releases with the mobile developers.',
      'I built the native iOS voice plugin that Flutter apps use to capture audio.',
      'I implemented visit recording and transcription for the Elva dental apps.',
    ],
    topic: 'What belongs in the voice plugin?',
    perspective:
      'A voice plugin can handle audio capture while the Flutter app decides when a visit starts and when the clinician can record. That separation lets another app reuse the audio code without adopting Chairside’s visit workflow.',
    outcome:
      'Multiple Elva apps use the native iOS voice plugin I built. In Chairside, dental teams can record a visit and turn speech into a transcript.',
    tech: 'Flutter · iOS · Speech recognition',
  },
  {
    id: 'elva',
    link: {
      label: 'App Store',
      href: 'https://apps.apple.com/us/app/elva-dental-office-assistant/id6754454737',
    },
    caption: 'iPhone screenshots',
    screens: [
      {
        file: 'elva-ai.jpg',
        alt: 'Elva AI assistant with suggested practice questions',
        width: 1290,
        height: 2796,
      },
      {
        file: 'elva-messages.jpg',
        alt: 'Elva patient text message inbox',
        width: 1290,
        height: 2796,
      },
    ],
    name: 'Elva',
    summary: 'AI assistant and patient messaging',
    company: 'Elva AI',
    role: 'Lead Developer',
    challenge:
      'A dental team might reply to a patient and then ask the AI assistant about the day’s schedule. The two conversations look similar, but each needs different feedback after the user taps Send.',
    contributions: [
      'I planned features with product and engineering, agreed on API contracts and resolved integration issues.',
      'I worked on AI chat and built shared Flutter packages for chat, authentication and UI across the Elva apps.',
      'I implemented replies, reactions, read receipts and attachments, and coordinated testing and releases.',
    ],
    topic: 'What does “sent” mean?',
    perspective:
      'A patient message can reach the server before the patient reads it. An AI answer can start appearing before the assistant finishes writing. A shared Flutter composer can collect the text, while each conversation decides whether to show a receipt or a response in progress.',
    outcome:
      'I led mobile development at Elva AI and built real-time messaging and AI chat. Dental teams can now reply to patients and ask questions about the practice in the same app.',
    tech: 'Flutter · Real-time messaging · AI chat',
  },
  {
    id: 'drh',
    link: {
      label: 'Google Play',
      href: 'https://play.google.com/store/apps/details?id=university.mydiet.com.mydiet',
    },
    caption: 'Android screenshots',
    screens: [
      {
        file: 'drh-glucose.png',
        alt: 'Dr. H glucose dashboard with a daily glucose chart',
        width: 1080,
        height: 1920,
      },
      {
        file: 'drh-meals.png',
        alt: 'Dr. H meal journal with daily nutrition totals',
        width: 1080,
        height: 1920,
      },
    ],
    name: 'Dr. H',
    summary: 'Diabetes tracking and meal planning',
    company: 'Arsam Vandad',
    role: 'Lead Developer',
    challenge:
      'People using Dr. H need to record a glucose reading quickly and still see how it fits into a day of meals, calorie targets and reminders.',
    contributions: [
      'I coordinated feature delivery with developers and stakeholders at Arsam Vandad.',
      'I worked on meal planning, calorie tracking, reminders and blood glucose logging.',
      'I used BLoC, APIs and local storage to manage app data and also worked on speech input and video.',
    ],
    topic: 'When should a reading enter the chart?',
    perspective:
      'A reading in an input field can change with every keystroke. The chart represents saved history. Keeping the draft separate from that history means a correction or a cancelled entry should leave the graph unchanged.',
    outcome:
      'I led the Flutter team that delivered Dr. H. The app brings a meal journal and glucose dashboard together so people can review their nutrition and glucose trends in one place.',
    tech: 'Flutter · BLoC · Local storage',
  },
  {
    id: 'kiosk',
    link: {
      label: 'App Store',
      href: 'https://apps.apple.com/us/app/elva-kiosk-patient-check-in/id6754609710?platform=ipad',
    },
    caption: 'iPad screenshot',
    name: 'Elva Kiosk',
    summary: 'Multilingual patient check-in',
    company: 'Elva AI',
    role: 'Lead Developer',
    challenge:
      'Patients checking in on a shared iPad may need instructions in another language. They also need to enter long insurance identifiers accurately.',
    contributions: [
      'As mobile lead at Elva AI, I worked with product and engineering to define requirements for patient check-in.',
      'I added optical character recognition (OCR) to read text from insurance cards.',
      'I implemented multilingual check-in so patients could follow the steps in their preferred language.',
    ],
    topic: 'Which details should change with the language?',
    perspective:
      'Instructions and field labels need to follow the patient’s language. An insurance identifier needs to stay exactly as printed, including leading zeros. The distinction matters when displaying scanned text inside a localized form.',
    outcome:
      'Patients can follow check-in instructions in their language and scan insurance details on the same iPad. The scanner can fill in text they would otherwise have to type.',
    tech: 'Flutter · Localization · OCR',
  },
  {
    id: 'tsuishin',
    name: 'Tsuishin (追伸)',
    summary: 'Messaging with offline reading and conversation search',
    role: 'Personal project',
    platforms: 'iOS and Android',
    tech: 'Flutter · Drift · Supabase',
    link: { label: 'View source', href: tsuishinSource },
    demo: tsuishinSource + '#try-the-demo',
    caption: 'iPhone simulator · Fictional demo data',
    screens: phoneGallery.slice(0, 2),
    gallery: phoneGallery,
    kitSource,
    outcome:
      'I designed and built a Flutter messenger for iOS and Android. You can search cached messages offline and jump straight to a match with the surrounding conversation in view. Production deployment is pending.',
    challenge:
      'A long conversation should open quickly, even on a slow connection. When I jump to an old search result, I want to keep my place as earlier messages load above it.',
    contributions: [
      'I use Drift to cache up to 1,000 confirmed messages per conversation, isolated by account. I show saved messages first and flag them while the app checks for updates.',
      'I built bidirectional pagination around the selected message. Its ID anchors the view while pages load on either side of its sequence number.',
      'I use Supabase Realtime events to trigger a refresh. I merge the server response with the messages already on screen and ignore late results from an earlier jump.',
    ],
    topic: 'What happens if I choose a second result?',
    perspective:
      'Each jump outside the loaded history gets a revision number. If I tap a different result while the first request is in flight, the first response can no longer move the conversation back.',
    kit: 'I use my shared Flutter UI Kit for the light and dark Paper themes. I added accessible labels to the editing controls and carried the Paper colors into the photo editors for chat attachments and avatars. Both use pro_image_editor as the editing engine.',
  },
  {
    id: 'ui-kit',
    name: 'UI Kit',
    summary: 'Reusable Flutter controls, theme tokens and animated icons',
    role: 'Personal project',
    platforms: 'Flutter package',
    tech: 'Flutter · Dart · Widget testing',
    link: { label: 'View source', href: kitSource },
    caption: 'Flutter web gallery · Chrome',
    screens: kitGallery.slice(0, 1),
    gallery: kitGallery,
    outcome:
      'I built a shared Flutter library for the controls I use in Tsuishin. I can try them in a web and macOS gallery before putting them into a conversation or a settings screen.',
    challenge:
      'A search button needs to look at home in every theme. It also needs to announce the right action to a screen reader, even when its icon changes mid-animation.',
    contributions: [
      'I defined tokens for color, typography and motion so an app can supply its own palette without rewriting each control.',
      'I built ten animated icons that can reverse direction mid-transition and respect reduced motion preferences.',
      'I added gallery controls for switching themes and text direction so I can compare the same widgets side by side.',
    ],
    topic: 'Who owns the action?',
    perspective:
      'I keep the tap handler and accessible label on the button. The icon only needs the current state. That lets me reuse the same search-to-close transition in different apps while each app decides what closing search does.',
  },
  {
    id: 'manabi',
    name: 'Manabi (学び)',
    summary: 'Exam creation, participation and results',
    role: 'Personal project',
    platforms: 'iOS, Android and Web',
    tech: 'Flutter · Go · PostgreSQL',
    link: { label: 'View app source', href: 'https://github.com/sajad-ahmadi-s/manabi' },
    backendSource: 'https://github.com/sajad-ahmadi-s/manabi-backend',
    demo: 'https://github.com/sajad-ahmadi-s/manabi/blob/main/DEMO.md',
    demoDescription: 'to explore the offline classroom without an account or backend. The accounts, schedules and classmates are simulated, and changes stay on the device.',
    caption: 'iPhone simulator and web · Fictional demo data',
    screens: manabiGallery.slice(0, 2),
    gallery: manabiGallery,
    outcome: 'I built an exam platform with a Flutter app and a separate Go backend. Organizers create exams and review results. Students submit multiple-choice answers or images of written work. Production deployment is pending.',
    challenge: 'An exam must remain understandable across the organizer and student journeys, while saved answers, time limits and result release need consistent handling on the server.',
    contributions: [
      'I built exam creation, timed participation, written answer submission, marking and result views for iOS, Android and Web.',
      'I implemented Go API endpoints backed by PostgreSQL for accounts, exams, attempts, file uploads, marking and results, with a separate staff administration app.',
      'I added English and Persian interfaces, right-to-left layouts and shared UI Kit components, plus an offline classroom with fictional data.',
    ],
    topic: 'How does a student resume an attempt?',
    perspective: 'The app restores the attempt and its saved answers from the repository. In connected mode, the backend owns the attempt state and deadlines. Database transactions and integration tests exercise concurrent attempts and answer updates.',
    kitSource,
    kit: 'Manabi shares the Flutter UI Kit with Tsuishin for controls, themes and motion.',
  },
] as const;
export function screenPreview(file: string) {
  return file.endsWith('.webp')
    ? `/apps/${file}`
    : `/previews/${file.split('.')[0]}.webp`;
}

export const languages =
  'English (professional working proficiency) · Japanese (studying toward JLPT N4)';
export const jobs = [
  {
    date: 'Feb 2025 – Present',
    company: '6thSolution Technologies & Elva AI',
    role: 'Lead Developer',
    highlights: [
      'Led mobile development at Elva AI and 6thSolution, coordinating feature planning, testing and releases.',
      'Worked with product and engineering teams to define API contracts and resolve integration issues.',
      'Built real-time messaging, AI chat, speech recognition and streaming text-to-speech.',
      'Created shared Flutter packages for authentication, chat and UI, plus a native iOS voice plugin used by multiple Elva apps.',
    ],
  },
  {
    date: 'Mar 2022 – Feb 2025',
    company: 'Arsam Vandad',
    role: 'Lead Developer',
    highlights: [
      'Led the Flutter team that delivered Dr. H, a diabetes app with meal planning, calorie tracking, reminders and blood glucose logs.',
      'Worked with developers and stakeholders to deliver features using BLoC, APIs and local storage.',
    ],
  },
  {
    date: 'Jul 2020 – Aug 2022',
    company: 'Soshians',
    role: 'Developer',
    highlights: [
      'Served as the sole Flutter developer on Irandokht, from requirements and API integration to production fixes and releases.',
      'Built maps, scanning, real-time communication, notifications and media playback.',
      'Worked concurrently at Soshians and Arsam Vandad from March to August 2022 with both companies’ agreement.',
    ],
  },
  {
    date: 'Feb 2019 – May 2020',
    company: 'Freelance',
    role: 'Mobile & Web Developer',
    highlights: [
      'Built Smart Assistant with voice controls, API integrations and a web admin console.',
      'Developed event information and map navigation for Tehran Exhibition.',
    ],
  },
] as const;
export const notes = [
  {
    title: 'Where should a shared Flutter package end?',
    body: 'Consider a chat composer and a patient check-in form. Both may use the same button style. Only the composer knows whether a message can be sent. Put the button in the UI package and let the app decide when to enable it.',
    example:
      'A practical test is to read the widget constructor. If the button asks for a conversation ID, the package already knows too much.',
  },
  {
    title: 'When does a message count as sent?',
    body: 'A local bubble is immediate feedback. A server acknowledgment confirms delivery to the service. A read receipt describes an action by the recipient. The UI should keep these states separate.',
    example:
      'Test the gap by disconnecting just after sending. A retry should reuse the original client message ID so that a late acknowledgment can reconcile the pending bubble.',
  },
  {
    title: 'Why can streaming speech still sound slow?',
    body: 'A fast first audio chunk can hide a pause before the next one. Measure the start and end of generation and playback for each chunk.',
    example:
      'If the second chunk is ready before the first finishes, inspect playback scheduling. If it arrives late, look at generation time and buffering first.',
  },
] as const;
export const intro =
  'I build Flutter apps for healthcare, messaging and AI. In 7+ years, I’ve contributed to 10 publicly released products.';
export const releases =
  'Elva · Elva Kiosk · Elva Chairside · Astromind · Adonis · Adonis Pro · Vibes · WanderLuv · Dr. H · Irandokht';
export const skills =
  'Dart · BLoC · Riverpod · Firebase · REST · WebSockets · Socket.IO · OCR · Speech recognition · CI/CD · Unit and widget testing';
export const email = 'sajad.ahmadi.dev@gmail.com';
export const github = 'https://github.com/sajad-ahmadi-s';
