'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Ban,
  Check,
  CheckSquare,
} from 'lucide-react';
import {
  ORIG_IMAGES,
  ORIGINAL_QUIZ_STEPS,
  type QuizAnswers,
} from '@/lib/funnel-data';

interface QuizExperienceProps {
  stepIndex: number;
  answers: QuizAnswers;
  onUpdateAnswer: (key: string, value: string | string[]) => void;
  onNext: () => void;
  onBack: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function QuizExperience({
  stepIndex,
  answers,
  onUpdateAnswer,
  onNext,
  onBack,
}: QuizExperienceProps) {
  const autoAdvanceTimer = useRef<number | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const currentStep = ORIGINAL_QUIZ_STEPS[Math.min(stepIndex, ORIGINAL_QUIZ_STEPS.length - 1)];

  const carouselSlides = [
    {
      type: 'image' as const,
      src: ORIG_IMAGES.proofBeforeAfter,
      alt: 'Resultado antes e depois de aluna Mães que Treinam',
      caption: 'Veja Mais Resultados',
    },
    {
      type: 'wa' as const,
      src: ORIG_IMAGES.wa1,
      alt: 'Depoimento no WhatsApp de Emily Costa',
      caption: 'Depoimento de aluna',
    },
    {
      type: 'wa' as const,
      src: ORIG_IMAGES.wa2,
      alt: 'Depoimento no WhatsApp de Bruna Silva',
      caption: 'Depoimento de aluna',
    },
  ];

  useEffect(() => {
    return () => {
      if (autoAdvanceTimer.current) {
        window.clearTimeout(autoAdvanceTimer.current);
      }
    };
  }, []);

  const clearTimer = () => {
    if (autoAdvanceTimer.current) {
      window.clearTimeout(autoAdvanceTimer.current);
      autoAdvanceTimer.current = null;
    }
  };

  const handleBackClick = () => {
    clearTimer();
    onBack();
  };

  const handleSingleSelect = (stepId: string, optionId: string) => {
    clearTimer();
    onUpdateAnswer(stepId, optionId);
    autoAdvanceTimer.current = window.setTimeout(() => {
      onNext();
    }, 220);
  };

  const handleMultiToggle = (stepId: string, optionId: string) => {
    const raw = answers[stepId];
    const current = Array.isArray(raw) ? [...raw] : [];

    if (optionId === 'nenhum') {
      onUpdateAnswer(stepId, current.includes('nenhum') ? [] : ['nenhum']);
      return;
    }

    const withoutNone = current.filter((item) => item !== 'nenhum');
    const updated = withoutNone.includes(optionId)
      ? withoutNone.filter((item) => item !== optionId)
      : [...withoutNone, optionId];
    onUpdateAnswer(stepId, updated);
  };

  const selectedMulti =
    currentStep.type === 'letter_multi' && Array.isArray(answers[currentStep.id])
      ? (answers[currentStep.id] as string[])
      : [];

  return (
    <div className="min-h-screen bg-white text-[#111111] flex flex-col">
      {/* Top Bar with subtle back arrow + centered purple progress bar */}
      <header className="w-full pt-5 pb-3 px-5 relative">
        {currentStep.showBackArrow && (
          <button
            type="button"
            onClick={handleBackClick}
            aria-label="Voltar para a etapa anterior"
            className="absolute left-4 sm:left-6 top-3.5 w-10 h-10 flex items-center justify-center rounded-full text-[#222222] hover:bg-[#F6ECF7] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={2.2} />
          </button>
        )}

        <div className="max-w-[440px] mx-auto w-full h-[8px] rounded-full bg-[#F1E2F3] overflow-hidden">
          <motion.div
            className="h-full bg-[#A11BA6] rounded-full"
            initial={false}
            animate={{ width: `${currentStep.progress}%` }}
            transition={{ duration: 0.35, ease: EASE }}
          />
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center px-4 sm:px-5 pt-4 pb-12">
        <div className="w-full max-w-[460px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: EASE }}
            >
              {/* STEP 1: Hero + 2x2 solid purple buttons */}
              {currentStep.type === 'hero_grid' && currentStep.options && (
                <div className="flex flex-col items-center text-center pt-1">
                  <div className="w-[232px] h-[232px] sm:w-[244px] sm:h-[244px] rounded-[18px] overflow-hidden mb-7 shadow-sm">
                    <img
                      src={ORIG_IMAGES.q1Hero}
                      alt="Desafio Desincha Barriga - Andressa Barberini"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <span className="inline-block bg-black text-white font-bold text-[15px] sm:text-[16px] leading-none px-2.5 py-1.5 mb-2.5">
                    Para começarmos, me conte:
                  </span>

                  <h1 className="text-[24px] sm:text-[26px] font-extrabold leading-[1.2] tracking-[-0.02em] text-black mb-6 max-w-[380px]">
                    {currentStep.title}
                  </h1>

                  <div className="grid grid-cols-2 gap-2.5 w-full mb-4">
                    {currentStep.options.map((opt) => {
                      const selected = answers[currentStep.id] === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSingleSelect(currentStep.id, opt.id)}
                          className={`w-full min-h-[60px] px-3.5 sm:px-4 py-3 rounded-[14px] text-white font-medium text-[15px] sm:text-[16px] flex items-center gap-2.5 sm:gap-3 transition-all cursor-pointer active:scale-[0.98] ${
                            selected
                              ? 'bg-[#7F1284] ring-2 ring-[#A11BA6] ring-offset-2'
                              : 'bg-[#A11BA6] hover:bg-[#8E1693]'
                          }`}
                        >
                          <span
                            className={`w-[22px] h-[22px] rounded-full border-[1.5px] shrink-0 flex items-center justify-center ${
                              selected ? 'border-white bg-white' : 'border-white/80'
                            }`}
                            aria-hidden="true"
                          >
                            {selected && <Check className="w-3.5 h-3.5 text-[#A11BA6]" strokeWidth={3} />}
                          </span>
                          <span className="text-left leading-tight">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="w-full bg-[#ECEEEF] border border-[#E0E2E5] rounded-[12px] px-5 py-4 text-[13px] sm:text-[14px] leading-snug text-[#5B5F66] font-medium mb-6">
                    Faça esse teste para ter um protocolo específico para seu caso. Ao final você
                    ganha seu diagnóstico grátis.
                  </div>

                  <p className="inline-flex items-center gap-1.5 text-[13px] sm:text-[14px] text-[#222222]">
                    <CheckSquare className="w-4 h-4 text-[#1CA349] shrink-0" strokeWidth={2.5} />
                    <span>
                      TEMPO ESTIMADO:{' '}
                      <strong className="font-extrabold">49 SEGUNDOS</strong>
                    </span>
                  </p>
                </div>
              )}

              {/* STEP 2: 2x2 Photo Grid (Tipo de barriga) */}
              {currentStep.type === 'photo_grid_4' && currentStep.options && (
                <div className="pt-5">
                  <h1 className="text-[24px] sm:text-[26px] font-extrabold leading-[1.2] tracking-[-0.02em] text-black text-center mb-7">
                    {currentStep.title}
                  </h1>

                  <div className="grid grid-cols-2 gap-3">
                    {currentStep.options.map((opt) => {
                      const selected = answers[currentStep.id] === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSingleSelect(currentStep.id, opt.id)}
                          className={`group text-left rounded-[14px] overflow-hidden border transition-all bg-[#F6ECF7] cursor-pointer active:scale-[0.98] ${
                            selected
                              ? 'border-[#A11BA6] ring-2 ring-[#A11BA6]'
                              : 'border-[#C685CA] hover:border-[#A11BA6]'
                          }`}
                        >
                          <div className="w-full aspect-square bg-white overflow-hidden">
                            {opt.image && (
                              <img
                                src={opt.image}
                                alt={opt.label}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>
                          <div className="px-2.5 sm:px-3 py-3 min-h-[60px] flex items-center gap-2">
                            <span
                              className={`w-[22px] h-[22px] rounded-full border-[1.5px] shrink-0 flex items-center justify-center ${
                                selected
                                  ? 'border-[#A11BA6] bg-[#A11BA6]'
                                  : 'border-[#A11BA6] bg-white'
                              }`}
                              aria-hidden="true"
                            >
                              {selected && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
                            </span>
                            <span className="text-[13px] sm:text-[14px] font-medium leading-tight text-[#1A1A1A]">
                              {opt.label}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 4: 2 Photo Pair Side-by-Side */}
              {currentStep.type === 'photo_pair_2' && currentStep.options && (
                <div className="pt-6">
                  <h1 className="text-[24px] sm:text-[26px] font-extrabold leading-[1.2] tracking-[-0.02em] text-black text-center mb-7">
                    {currentStep.title}
                  </h1>

                  <div className="grid grid-cols-2 gap-3">
                    {currentStep.options.map((opt) => {
                      const selected = answers[currentStep.id] === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSingleSelect(currentStep.id, opt.id)}
                          className={`flex flex-col text-left rounded-[14px] overflow-hidden border transition-all bg-white cursor-pointer active:scale-[0.98] ${
                            selected
                              ? 'border-[#A11BA6] ring-1 ring-[#A11BA6]'
                              : 'border-[#DCDCDC] hover:border-[#A11BA6]'
                          }`}
                        >
                          <div className="w-full aspect-square bg-[#F4F4F4] overflow-hidden">
                            {opt.image && (
                              <img
                                src={opt.image}
                                alt={opt.label}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>
                          <div className="flex-1 px-2.5 sm:px-3 py-3.5 flex items-center gap-2.5">
                            <span
                              className={`w-[22px] h-[22px] rounded-full border-[1.5px] shrink-0 flex items-center justify-center ${
                                selected
                                  ? 'border-[#A11BA6] bg-[#A11BA6]'
                                  : 'border-[#B863BD] bg-white'
                              }`}
                              aria-hidden="true"
                            >
                              {selected && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
                            </span>
                            <span className="text-[13.5px] sm:text-[14.5px] leading-snug text-[#1A1A1A]">
                              {opt.label}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Letter Single Select Steps (Flacidez, Quantos KG) */}
              {currentStep.type === 'letter_single' && currentStep.options && (
                <div className="pt-8">
                  <h1 className="text-[24px] sm:text-[26px] font-extrabold leading-[1.2] tracking-[-0.02em] text-black text-center mb-7">
                    {currentStep.title}
                  </h1>

                  <div className="space-y-3">
                    {currentStep.options.map((opt) => {
                      const selected = answers[currentStep.id] === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSingleSelect(currentStep.id, opt.id)}
                          className={`w-full text-left px-3.5 py-3.5 rounded-[14px] border flex items-center gap-3.5 transition-all min-h-[58px] cursor-pointer active:scale-[0.99] ${
                            selected
                              ? 'bg-[#EFD7F1] border-[#8A148E] ring-1 ring-[#A11BA6]'
                              : 'bg-[#F6ECF7] border-[#BA66BF] hover:border-[#A11BA6]'
                          }`}
                        >
                          <span
                            className={`w-[28px] h-[28px] rounded-[7px] border text-[13px] font-semibold flex items-center justify-center shrink-0 transition-colors ${
                              selected
                                ? 'bg-[#A11BA6] border-[#A11BA6] text-white'
                                : 'bg-white border-[#B962BE] text-[#A11BA6]'
                            }`}
                          >
                            {opt.letter}
                          </span>
                          <span className="text-[15px] sm:text-[16px] leading-snug text-[#111111]">
                            {opt.boldPrefix && (
                              <strong className="font-extrabold mr-1">{opt.boldPrefix}</strong>
                            )}
                            {opt.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Letter Multi Select Steps (Sintomas, Barriga e rotina, O que sabotou) */}
              {currentStep.type === 'letter_multi' && currentStep.options && (
                <div className="pt-5">
                  <h1 className="text-[24px] sm:text-[26px] font-extrabold leading-[1.2] tracking-[-0.02em] text-black text-center mb-6">
                    {currentStep.title}
                  </h1>

                  <div className="space-y-2.5 mb-3.5">
                    {currentStep.options.map((opt) => {
                      const selected = selectedMulti.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleMultiToggle(currentStep.id, opt.id)}
                          className={`w-full text-left px-3.5 py-3.5 rounded-[14px] border flex items-center gap-3.5 transition-all min-h-[56px] cursor-pointer active:scale-[0.99] ${
                            selected
                              ? 'bg-[#EFD7F1] border-[#8A148E] ring-1 ring-[#A11BA6]'
                              : 'bg-[#F6ECF7] border-[#BA66BF] hover:border-[#A11BA6]'
                          }`}
                        >
                          <span
                            className={`w-[28px] h-[28px] rounded-[7px] border text-[13px] font-semibold flex items-center justify-center shrink-0 transition-colors ${
                              selected
                                ? 'bg-[#A11BA6] border-[#A11BA6] text-white'
                                : 'bg-white border-[#B962BE] text-[#A11BA6]'
                            }`}
                          >
                            {selected ? (
                              <Check className="w-4 h-4" strokeWidth={3} />
                            ) : (
                              opt.letter
                            )}
                          </span>
                          <span className="text-[15px] leading-snug text-[#111111]">
                            {opt.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={onNext}
                    className={`w-full min-h-[56px] rounded-[14px] text-white font-semibold text-[16px] transition-colors cursor-pointer active:scale-[0.99] ${
                      selectedMulti.length > 0
                        ? 'bg-[#A11BA6] hover:bg-[#87148C]'
                        : 'bg-[#C25BC7] hover:bg-[#A11BA6]'
                    }`}
                  >
                    {currentStep.ctaLabel || 'Continuar'}
                  </button>
                </div>
              )}

              {/* STEP: Prova Social Carousel */}
              {currentStep.type === 'proof_carousel' && (
                <div className="pt-4 text-center">
                  <h1 className="text-[24px] sm:text-[26px] font-extrabold leading-[1.2] tracking-[-0.02em] text-black mb-3">
                    {currentStep.title}
                  </h1>
                  <p className="text-[15px] leading-snug text-[#333333] mb-6 max-w-[380px] mx-auto">
                    Já ajudamos mais de <strong className="font-bold">50 MIL mamães</strong> da
                    maternidade real a ter resultados incríveis como esses.
                  </p>

                  <div className="rounded-[16px] border border-[#E2E2E2] overflow-hidden bg-white shadow-[0_2px_10px_rgba(0,0,0,0.04)] mb-4">
                    <div className="w-full aspect-square bg-[#F9F9F9] flex items-center justify-center overflow-hidden">
                      {carouselSlides[carouselIndex].type === 'image' ? (
                        <img
                          src={carouselSlides[carouselIndex].src}
                          alt={carouselSlides[carouselIndex].alt}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="p-5 w-full flex flex-col gap-3">
                          <img
                            src={ORIG_IMAGES.wa1}
                            alt="Depoimento Emily Costa"
                            className="w-full h-auto rounded-lg"
                          />
                          <img
                            src={ORIG_IMAGES.wa2}
                            alt="Depoimento Bruna Silva"
                            className="w-full h-auto rounded-lg"
                          />
                          <img
                            src={ORIG_IMAGES.wa3}
                            alt="Depoimento Marcela"
                            className="w-full h-auto rounded-lg"
                          />
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setCarouselIndex((prev) => (prev + 1) % carouselSlides.length)
                      }
                      className="w-full py-3.5 px-4 flex items-center justify-center gap-1.5 text-[15px] font-semibold text-[#111111] hover:bg-[#FAF5FB] transition-colors cursor-pointer"
                    >
                      <span>Veja Mais Resultados</span>
                      <ArrowRight className="w-4 h-4 text-[#4B79C2]" />
                    </button>
                  </div>

                  {/* Carousel Dots */}
                  <div className="flex items-center justify-center gap-2 mb-6">
                    {carouselSlides.map((slide, idx) => (
                      <button
                        key={slide.alt}
                        type="button"
                        aria-label={`Ver resultado ${idx + 1}`}
                        onClick={() => setCarouselIndex(idx)}
                        className={`rounded-full transition-all cursor-pointer ${
                          idx === carouselIndex
                            ? 'w-2.5 h-2.5 bg-[#A11BA6]'
                            : 'w-2 h-2 bg-[#DFBEE1] hover:bg-[#C384C7]'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={onNext}
                    className="w-full min-h-[56px] rounded-[14px] bg-[#A11BA6] hover:bg-[#87148C] text-white font-bold text-[15px] sm:text-[16px] uppercase tracking-wide transition-colors cursor-pointer active:scale-[0.99]"
                  >
                    {currentStep.ctaLabel || 'CONTINUAR TESTE GRATUITO'}
                  </button>
                </div>
              )}

              {/* STEP: Sim / Não */}
              {currentStep.type === 'yes_no' && currentStep.options && (
                <div className="pt-14 text-center">
                  <h1 className="text-[24px] sm:text-[26px] font-extrabold leading-[1.2] tracking-[-0.02em] text-black mb-7 max-w-[380px] mx-auto">
                    {currentStep.title}
                  </h1>

                  <div className="grid grid-cols-2 gap-3">
                    {currentStep.options.map((opt) => {
                      const selected = answers[currentStep.id] === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSingleSelect(currentStep.id, opt.id)}
                          className={`min-h-[56px] rounded-[12px] border bg-white text-[16px] font-medium text-[#111111] flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.98] ${
                            selected
                              ? 'border-[#A11BA6] bg-[#F6ECF7]'
                              : 'border-[#D5D5D5] hover:border-[#A11BA6]'
                          }`}
                        >
                          {opt.emoji === 'yes' ? (
                            <CheckSquare className="w-4.5 h-4.5 text-[#1CA349]" strokeWidth={2.5} />
                          ) : (
                            <Ban className="w-4.5 h-4.5 text-[#DC2626]" strokeWidth={2.5} />
                          )}
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP: Diagnóstico / Problema Encontrado */}
              {currentStep.type === 'diagnosis' && (
                <div className="pt-3">
                  <div className="w-full rounded-[12px] bg-[#FEECEC] border border-[#FAD6D6] px-4 py-3 mb-4 flex items-center justify-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#D91E18] shrink-0" strokeWidth={2.5} />
                    <span className="text-[14px] sm:text-[15px] font-extrabold text-[#D91E18] uppercase tracking-tight">
                      PROBLEMA ENCONTRADO
                    </span>
                    <AlertTriangle className="w-4 h-4 text-[#D91E18] shrink-0" strokeWidth={2.5} />
                  </div>

                  <div className="w-full rounded-[14px] overflow-hidden mb-6 border border-[#F0EAE4]">
                    <img
                      src={ORIG_IMAGES.problemDiagram}
                      alt="Diástase abdominal, excesso de gordura na barriga e enfraquecimento do assoalho pélvico"
                      className="w-full h-auto block"
                    />
                  </div>

                  <h1 className="text-[22px] sm:text-[24px] font-extrabold uppercase leading-[1.18] tracking-[-0.02em] text-black mb-3">
                    {currentStep.title}
                  </h1>

                  <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#222222] mb-5">
                    E os sintomas que você mencionou, são causados por{' '}
                    <strong className="font-bold">alterações persistentes</strong> deixadas pela
                    gravidez.
                  </p>

                  <div className="bg-[#FDF4E7] border border-[#F4E4CE] rounded-[14px] p-5 mb-5 space-y-3">
                    {[
                      'Diástase abdominal',
                      'Enfraquecimento do assoalho pélvico',
                      'Alterações posturais significativas',
                      'Queda no metabolismo e maior acúmulo gordura na barriga',
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-2.5">
                        <CheckSquare
                          className="w-[18px] h-[18px] text-[#1CA349] shrink-0 mt-0.5"
                          strokeWidth={2.5}
                        />
                        <span className="text-[15px] leading-snug text-[#111111]">{item}</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#222222] mb-6">
                    Essas alterações não voltam sozinhas, é como se o seu corpo{' '}
                    <strong className="font-bold">
                      tivesse se acostumado ao padrão da gravidez
                    </strong>{' '}
                    (mesmo depois de anos do nascimento dos filhos).
                  </p>

                  <p className="text-center text-[15px] sm:text-[16px] font-extrabold text-[#D91E18] uppercase mb-3">
                    MAS CALMA, QUE ISSO TEM SOLUÇÃO 👇
                  </p>

                  <button
                    type="button"
                    onClick={onNext}
                    className="w-full min-h-[56px] rounded-[14px] bg-[#A11BA6] hover:bg-[#87148C] text-white font-bold text-[15px] sm:text-[16px] uppercase tracking-wide transition-colors cursor-pointer active:scale-[0.99]"
                  >
                    {currentStep.ctaLabel || 'CONTINUAR PARA SOLUÇÃO'}
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
