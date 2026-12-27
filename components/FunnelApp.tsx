'use client';

import { useCallback, useEffect, useState } from 'react';
import QuizExperience from '@/components/QuizExperience';
import SalesPage from '@/components/SalesPage';
import { ORIGINAL_QUIZ_STEPS, type QuizAnswers } from '@/lib/funnel-data';

type FunnelView = 'quiz' | 'sales';

const STORAGE_KEY = 'ddb_exact_clone_v1';

interface StoredState {
  view: FunnelView;
  stepIndex: number;
  answers: QuizAnswers;
}

export default function FunnelApp() {
  const [view, setView] = useState<FunnelView>('quiz');
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const params = new URLSearchParams(window.location.search);
        const forcedStep = params.get('step');
        const raw = window.localStorage.getItem(STORAGE_KEY);

        if (raw) {
          const parsed = JSON.parse(raw) as Partial<StoredState>;
          if (parsed.answers && typeof parsed.answers === 'object') {
            setAnswers(parsed.answers);
          }
          if (
            typeof parsed.stepIndex === 'number' &&
            parsed.stepIndex >= 0 &&
            parsed.stepIndex < ORIGINAL_QUIZ_STEPS.length
          ) {
            setStepIndex(parsed.stepIndex);
          }
          if (forcedStep === 'sales') {
            setView('sales');
          } else if (parsed.view === 'sales' || parsed.view === 'quiz') {
            setView(parsed.view);
          }
        } else if (forcedStep === 'sales') {
          setView('sales');
        }
      } catch {
        // Ignore storage errors
      } finally {
        setHydrated(true);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const toSave: StoredState = { view, stepIndex, answers };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {
      // Ignore storage quota errors
    }
  }, [hydrated, view, stepIndex, answers]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleUpdateAnswer = useCallback((key: string, value: string | string[]) => {
    setAnswers((prev) => ({
      ...prev,
      [key]: value,
    }));
  }, []);

  const handleNext = useCallback(() => {
    setStepIndex((prev) => {
      if (prev >= ORIGINAL_QUIZ_STEPS.length - 1) {
        setView('sales');
        scrollToTop();
        return prev;
      }
      scrollToTop();
      return prev + 1;
    });
  }, []);

  const handleBack = useCallback(() => {
    setStepIndex((prev) => {
      if (prev <= 0) return 0;
      scrollToTop();
      return prev - 1;
    });
  }, []);

  const handleRestartQuiz = useCallback(() => {
    setAnswers({});
    setStepIndex(0);
    setView('quiz');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    scrollToTop();
  }, []);

  if (view === 'sales') {
    return <SalesPage onRestartQuiz={handleRestartQuiz} />;
  }

  return (
    <QuizExperience
      stepIndex={stepIndex}
      answers={answers}
      onUpdateAnswer={handleUpdateAnswer}
      onNext={handleNext}
      onBack={handleBack}
    />
  );
}
