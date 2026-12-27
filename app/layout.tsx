import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Desafio Desincha Barriga — Mães Que Treinam',
  description:
    'Faça esse teste para ter um protocolo específico para seu caso. Ao final você ganha seu diagnóstico grátis.',
  openGraph: {
    title: 'Desafio Desincha Barriga — Mães Que Treinam',
    description:
      'Desinche a barriga pós gravidez e elimine até 5kg nos próximos 7 dias. Desafio exclusivo para mães.',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Desafio Desincha Barriga — Mães Que Treinam',
    description:
      'Faça esse teste para ter um protocolo específico para seu caso. Ao final você ganha seu diagnóstico grátis.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={plusJakarta.variable}>
      <body className="min-h-screen antialiased bg-white text-[#111111]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
