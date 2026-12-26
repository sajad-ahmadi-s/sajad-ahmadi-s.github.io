export const projects = [
  {
    id: 'chairside',
    store:
      'https://apps.apple.com/us/app/elva-chairside-dental-notes/id6777643455?platform=ipad',
    name: 'Elva Chairside',
    summary: 'Visit recording and transcription',
    question:
      'How can a dental team capture a visit while keeping its attention on the patient?',
    contribution:
      'I worked on recording dental visits and turning speech into transcripts. My work across the Elva apps also included a native iOS voice plugin that multiple Flutter apps could use.',
    perspective:
      'Audio capture belongs close to the platform. Keeping the recording controls and visit flow in the app lets each product use the same native capabilities in a different clinical setting.',
    tech: 'Flutter · iOS · Speech recognition',
  },
  {
    id: 'elva',
    store:
      'https://apps.apple.com/us/app/elva-dental-office-assistant/id6754454737',
    name: 'Elva',
    summary: 'AI assistant and patient messaging',
    question:
      'How can a dental team ask questions about the practice and keep up with patient messages between appointments?',
    contribution:
      'I worked on real-time messaging and AI chat, including replies, reactions, read receipts and attachments. Across the Elva apps, I also built shared chat and authentication packages.',
    perspective:
      'A conversation with a patient and a conversation with an AI assistant can share a message composer. The app still needs to decide what happens after sending. A patient message may get a read receipt, while an assistant response may arrive in pieces.',
    tech: 'Flutter · Real-time messaging · AI chat',
  },
  {
    id: 'drh',
    store:
      'https://play.google.com/store/apps/details?id=university.mydiet.com.mydiet',
    name: 'Dr. H',
    summary: 'Diabetes tracking and meal planning',
    question:
      'Meal planning, reminders and glucose logs all compete for space in a daily health app.',
    contribution:
      'I led Flutter development at Arsam Vandad for Dr. H. I worked with the team on meal planning, calorie tracking, reminders and blood glucose logging.',
    perspective:
      'I used BLoC, APIs and local storage. A useful boundary in this kind of app is the difference between the reading a person is entering and the history already stored.',
    tech: 'Flutter · BLoC · Local storage',
  },
  {
    id: 'kiosk',
    store:
      'https://apps.apple.com/us/app/elva-kiosk-patient-check-in/id6754609710?platform=ipad',
    name: 'Elva Kiosk',
    summary: 'Multilingual patient check-in',
    question:
      'A patient checking in at a shared device needs to understand each step and enter insurance details accurately.',
    contribution:
      'I implemented multilingual patient check-in and insurance card text recognition for the Elva dental apps.',
    perspective:
      'The two features address different barriers. Language selection makes the instructions accessible. Optical character recognition can spare a patient from typing long identifiers from a card.',
    tech: 'Flutter · Localization · OCR',
  },
] as const;
export const jobs = [
  {
    date: 'Feb 2025 – Present',
    company: '6thSolution Technologies & Elva AI',
    role: 'Lead Developer',
    highlights: [
      'Led mobile development across 6thSolution and Elva AI, coordinating feature planning, testing and releases.',
      'Worked with product and engineering teams to define requirements and API contracts.',
      'Built real-time messaging, AI chat, speech recognition and streaming text-to-speech.',
      'Created shared Flutter packages for authentication, chat and UI, plus a native iOS voice plugin used by multiple Elva apps.',
    ],
  },
  {
    date: 'Mar 2022 – Feb 2025',
    company: 'Arsam Vandad',
    role: 'Lead Developer',
    highlights: [
      'Led Flutter development for Dr. H, a diabetes app with meal planning, calorie tracking, reminders and blood glucose logs.',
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
