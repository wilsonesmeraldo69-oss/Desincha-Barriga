'use client';

import { ArrowLeft, CheckSquare } from 'lucide-react';
import { CHECKOUT_URL, OFFER_DATA, ORIG_IMAGES } from '@/lib/funnel-data';

interface SalesPageProps {
  onRestartQuiz: () => void;
}

function OfferBlock() {
  return (
    <div className="w-full space-y-2.5">
      <div className="w-full rounded-[12px] overflow-hidden border-[1.5px] border-[#A11BA6] bg-white">
        <div className="bg-[#A11BA6] text-white text-center font-bold text-[13px] sm:text-[14px] py-2 px-3 uppercase tracking-wide">
          {OFFER_DATA.batchLabel}
        </div>
        <div className="flex items-center justify-between gap-3 px-4 py-3.5">
          <div className="text-left">
            <p className="font-extrabold text-[15px] sm:text-[17px] leading-[1.18] text-black uppercase">
              ÚLTIMAS VAGAS COM DESCONTO
            </p>
          </div>
          <div className="bg-[#ECECEC] rounded-[8px] px-3.5 py-2 text-right shrink-0">
            <p className="text-[11px] sm:text-[12px] text-[#444444] leading-tight">
              De <span className="line-through">{OFFER_DATA.originalPrice}</span> por:
            </p>
            <p className="font-extrabold text-[22px] sm:text-[24px] leading-none text-black mt-0.5 tabular-nums">
              <span className="text-[13px] font-bold align-middle mr-0.5">R$</span>
              {OFFER_DATA.currentPrice}
            </p>
            <p className="text-[11px] text-[#444444] leading-tight mt-0.5">à vista</p>
          </div>
        </div>
      </div>

      <a
        href={CHECKOUT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full min-h-[60px] rounded-[12px] bg-[#1CA349] hover:bg-[#168A3C] active:scale-[0.99] text-white font-bold text-[14px] sm:text-[15.5px] leading-snug uppercase text-center px-5 py-3.5 flex items-center justify-center transition-colors shadow-sm cursor-pointer"
      >
        {OFFER_DATA.ctaLabel}
      </a>
    </div>
  );
}

export default function SalesPage({ onRestartQuiz }: SalesPageProps) {
  return (
    <div className="min-h-screen bg-white text-[#111111]">
      {/* Progress Bar 100% */}
      <header className="w-full pt-5 pb-3 px-5">
        <div className="max-w-[440px] mx-auto w-full h-[8px] rounded-full bg-[#F1E2F3] overflow-hidden">
          <div className="h-full w-full bg-[#A11BA6] rounded-full" />
        </div>
      </header>

      <main className="max-w-[480px] mx-auto px-4 sm:px-5 pt-4 pb-16">
        {/* Headline with purple highlight bars (NO VIDEO) */}
        <section className="text-center mb-8">
          <h1 className="text-[25px] sm:text-[29px] font-extrabold uppercase leading-[1.22] tracking-[-0.02em] text-black mb-5">
            <span className="block">VEJA COMO VOCÊ VAI</span>
            <span className="inline-block bg-[#A11BA6] text-white px-2 py-0.5 my-0.5">
              DESINCHAR A BARRIGA
            </span>
            <br />
            <span className="inline-block bg-[#A11BA6] text-white px-2 py-0.5 my-0.5">
              E ELIMINAR ATÉ 5KG
            </span>
            <span className="block mt-0.5">NOS PRÓXIMOS 7 DIAS</span>
          </h1>

          <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#222222] max-w-[430px] mx-auto mb-7">
            O Desafio Desincha Barriga é um{' '}
            <strong className="font-bold">desafio exclusivo para mães,</strong> com{' '}
            <strong className="font-bold">
              exercícios seguros para mulheres que tiveram filhos
            </strong>{' '}
            e não recuperaram a barriga pós gravidez.
          </p>

          {/* 3 WhatsApp Testimonial Prints */}
          <div className="space-y-2.5 max-w-[440px] mx-auto mb-10">
            <img
              src={ORIG_IMAGES.wa1}
              alt="Depoimento de Emily Costa no WhatsApp"
              className="w-full h-auto block rounded-[8px]"
            />
            <img
              src={ORIG_IMAGES.wa2}
              alt="Depoimento de Bruna Silva no WhatsApp"
              className="w-full h-auto block rounded-[8px]"
            />
            <img
              src={ORIG_IMAGES.wa3}
              alt="Depoimento de Marcela no WhatsApp"
              className="w-full h-auto block rounded-[8px]"
            />
          </div>
        </section>

        {/* Você vai receber no Desafio */}
        <section className="mb-10">
          <div className="text-center mb-5">
            <h2 className="inline-block bg-[#A11BA6] text-white font-extrabold text-[18px] sm:text-[20px] uppercase px-2.5 py-1 tracking-tight">
              VOCÊ VAI RECEBER NO DESAFIO:
            </h2>
          </div>

          <div className="bg-[#FAF4FB] border border-[#E6CCE8] rounded-[14px] p-5 space-y-3.5">
            {[
              'Treinos rápidos e seguros específicos para mães no pós-parto',
              'Exercícios focados em desinchar a barriga e fortalecer a diástase',
              'Suporte e grupo exclusivo para manter constância nos 7 dias',
              'Orientação prática para reduzir retenção e estufamento no dia a dia',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5">
                <CheckSquare
                  className="w-[18px] h-[18px] text-[#1CA349] shrink-0 mt-0.5"
                  strokeWidth={2.5}
                />
                <span className="text-[15px] leading-snug text-[#111111] font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Eu vou ser a sua treinadora */}
        <section className="mb-8">
          <h2 className="text-[22px] sm:text-[24px] font-extrabold uppercase text-[#A11BA6] text-center tracking-tight mb-4">
            EU VOU SER A SUA TREINADORA
          </h2>

          <div className="space-y-4 text-[15px] sm:text-[16px] leading-relaxed text-[#222222] mb-7">
            <p>
              Me chamo <strong className="font-bold">Andressa Barberini</strong> e sou conhecida
              como a <strong className="font-bold">“Treinadora das Mamães”.</strong>
            </p>
            <p>
              Sou mãe de 2 filhos e também a criadora do{' '}
              <strong className="font-bold">Mães Que Treinam,</strong> onde já tive a oportunidade
              de ajudar mais de <strong className="font-bold">50 mil mamães</strong> a recuperar a
              barriga e acima de tudo a autoestima pós gravidez.
            </p>
            <p>
              Hoje, mais de{' '}
              <strong className="font-bold">
                2 milhões de mamães acompanham o meu trabalho
              </strong>{' '}
              nas redes socias e sou vista como uma das principais referências do país em treinos
              específicos e seguros para mães.
            </p>
          </div>

          <OfferBlock />
        </section>

        {/* Andressa Portrait + Instagram Profile Card */}
        <section className="my-10 flex flex-col items-center">
          <div className="w-full max-w-[340px]">
            <img
              src={ORIG_IMAGES.andressaIg}
              alt="Andressa Barberini - @maesquetreinam no Instagram"
              className="w-full h-auto block"
            />
          </div>
        </section>

        {/* Repeated Offer Block at Bottom */}
        <section className="mt-8">
          <OfferBlock />
        </section>

        {/* Discreet restart quiz link */}
        <footer className="mt-10 pt-6 border-t border-[#EEEEEE] text-center space-y-2">
          <button
            type="button"
            onClick={onRestartQuiz}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#666666] hover:text-[#A11BA6] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Refazer avaliação</span>
          </button>
          <p className="text-[11px] text-[#888888]">
            Desafio Desincha Barriga · Mães Que Treinam
          </p>
        </footer>
      </main>
    </div>
  );
}
