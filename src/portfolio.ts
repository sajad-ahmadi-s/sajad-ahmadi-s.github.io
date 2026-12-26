export const projects = [
  {
    id: 'chairside',
    store:
      'https://apps.apple.com/us/app/elva-chairside-dental-notes/id6777643455?platform=ipad',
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
    store:
      'https://apps.apple.com/us/app/elva-dental-office-assistant/id6754454737',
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
    store:
      'https://play.google.com/store/apps/details?id=university.mydiet.com.mydiet',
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
    store:
      'https://apps.apple.com/us/app/elva-kiosk-patient-check-in/id6754609710?platform=ipad',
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
] as const;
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
