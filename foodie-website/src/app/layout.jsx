import './globals.css';
import { Fredoka, Oswald, Plus_Jakarta_Sans } from 'next/font/google';

const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-fredoka',
});

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-oswald',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
});

export const metadata = {
  title: 'Foodie — Coastal Kitchen by the Sea',
  description:
    'Foodie — Coastal Chinese kitchen by the sea featuring an interactive rotating Lazy Susan hero, Set Your Own Table builder, 3D flipping menu book, and table reservations.',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${oswald.variable} ${plusJakartaSans.variable}`}
    >
      <body className="bg-[#FAF8F5] text-[#1A1A1A] antialiased">
        {children}
      </body>
    </html>
  );
}