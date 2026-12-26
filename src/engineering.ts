export const articles = [
  {
    project: 'chairside',
    href: '/engineering/voice-input/',
    topic: 'Flutter · iOS · Speech recognition',
    title: 'When should a Flutter app send a spoken question?',
    description:
      'How I split microphone control, transcript updates and the decision to send between a native iOS plugin and Flutter.',
  },
  {
    project: 'elva',
    href: '/engineering/streaming-chat/',
    topic: 'Flutter · Dart · Server-sent events',
    title: 'Keeping a streaming AI reply in the right chat bubble',
    description:
      'How I handle partial answers, missing message IDs and late replies when a user retries or switches conversations.',
  },
] as const;
