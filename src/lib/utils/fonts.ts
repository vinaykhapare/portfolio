import {
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  JetBrains_Mono,
  Newsreader,
} from 'next/font/google';

const ibmPlexSans = IBM_Plex_Sans({
  variable: '--font-plex-sans',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600'],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: '--font-plex-mono',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600'],
});

const newsreader = Newsreader({
  variable: '--font-newsreader',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500'],
  style: ['normal'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-wordmark',
  subsets: ['latin'],
  display: 'swap',
  weight: ['500', '600'],
  style: ['normal'],
});

const fontVariables = `${ibmPlexSans.variable} ${ibmPlexMono.variable} ${newsreader.variable} ${jetbrainsMono.variable}`;

export default fontVariables;
