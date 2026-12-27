export const CHECKOUT_URL = 'https://pay.hotmart.com/F109219073M?bid=1798367971119';

export const ORIG_IMAGES = {
  q1Hero: '/images/orig/q1_hero.png',
  bellyAvental: '/images/orig/belly_avental.png',
  bellyEstufada: '/images/orig/belly_estufada.png',
  belly3: '/images/orig/belly_3.png',
  belly4: '/images/orig/belly_4.png',
  optPeso: '/images/orig/opt_peso.png',
  optEmagrecer: '/images/orig/opt_emagrecer.png',
  proofBeforeAfter: '/images/orig/proof_before_after.png',
  problemDiagram: '/images/orig/problem_diagram.png',
  wa1: '/images/orig/wa_1.png',
  wa2: '/images/orig/wa_2.png',
  wa3: '/images/orig/wa_3.png',
  andressaIg: '/images/orig/andressa_ig.png',
} as const;

export type OriginalStepType =
  | 'hero_grid'
  | 'photo_grid_4'
  | 'letter_single'
  | 'photo_pair_2'
  | 'proof_carousel'
  | 'letter_multi'
  | 'yes_no'
  | 'diagnosis';

export interface OriginalOption {
  id: string;
  letter?: string;
  label: string;
  boldPrefix?: string;
  detail?: string;
  image?: string;
  emoji?: 'yes' | 'no';
}

export interface OriginalQuizStep {
  id: string;
  type: OriginalStepType;
  progress: number;
  showBackArrow?: boolean;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  options?: OriginalOption[];
}

export type QuizAnswers = Record<string, string | string[]>;

export const ORIGINAL_QUIZ_STEPS: OriginalQuizStep[] = [
  {
    id: 'gestacao',
    type: 'hero_grid',
    progress: 7,
    showBackArrow: false,
    title: 'Quanto tempo já se passou desde a sua última gestação?',
    options: [
      { id: 'menos_1', label: 'Menos de 1 ano' },
      { id: '1_a_5', label: '1 a 5 anos' },
      { id: '5_a_10', label: '5 a 10 anos' },
      { id: 'mais_10', label: 'Mais de 10 anos' },
    ],
  },
  {
    id: 'tipo_barriga',
    type: 'photo_grid_4',
    progress: 14,
    showBackArrow: true,
    title: 'Qual tipo de barriga mais parece com a sua hoje?',
    options: [
      { id: 'avental', label: 'Barriga Caída / Avental', image: ORIG_IMAGES.bellyAvental },
      { id: 'estufada', label: 'Barriga Estufada', image: ORIG_IMAGES.bellyEstufada },
      { id: 'pochete', label: 'Barriga Pochete', image: ORIG_IMAGES.belly3 },
      { id: 'alta', label: 'Barriga Estômago Alto', image: ORIG_IMAGES.belly4 },
    ],
  },
  {
    id: 'flacidez',
    type: 'letter_single',
    progress: 21,
    showBackArrow: true,
    title: 'Olhando para sua barriga como você classifica sua flacidez?',
    options: [
      {
        id: 'pouco',
        letter: 'A',
        boldPrefix: 'POUCO',
        label: '(Praticamente não aparece, não me incomoda muito)',
      },
      {
        id: 'medio',
        letter: 'B',
        boldPrefix: 'MÉDIO',
        label: '(Aparece a flacidez, mas não chega a ser exagerado)',
      },
      {
        id: 'muito',
        letter: 'C',
        boldPrefix: 'MUITO',
        label: '(Tem muita flacidez e me incomoda muito)',
      },
    ],
  },
  {
    id: 'identificacao',
    type: 'photo_pair_2',
    progress: 28,
    showBackArrow: true,
    title: 'Qual das duas opções você melhor se identifica?',
    options: [
      {
        id: 'peso_normal',
        label: 'Já voltei ao meu peso, mas não perdi a barriga pós gravidez',
        image: ORIG_IMAGES.optPeso,
      },
      {
        id: 'emagrecer',
        label: 'Além da barriga, também preciso emagrecer',
        image: ORIG_IMAGES.optEmagrecer,
      },
    ],
  },
  {
    id: 'quantos_kg',
    type: 'letter_single',
    progress: 35,
    showBackArrow: true,
    title: 'Quantos kg você acha que precisa emagrecer?',
    options: [
      { id: 'nao_preciso', letter: 'A', label: 'Não preciso emagrecer' },
      { id: '1_a_5', letter: 'B', label: '1 a 5 kg' },
      { id: '6_a_10', letter: 'C', label: '6 a 10 kg' },
      { id: '11_a_20', letter: 'D', label: '11 a 20 kg' },
      { id: 'mais_21', letter: 'E', label: 'Mais de 21 kg' },
    ],
  },
  {
    id: 'prova_social',
    type: 'proof_carousel',
    progress: 45,
    showBackArrow: true,
    title: 'Seu resultado é possível de alcançar, em menos tempo que você imagina.',
    subtitle: 'Já ajudamos mais de 50 MIL mamães da maternidade real a ter resultados incríveis como esses.',
    ctaLabel: 'CONTINUAR TESTE GRATUITO',
  },
  {
    id: 'sintomas',
    type: 'letter_multi',
    progress: 53,
    showBackArrow: true,
    title: 'Você sofre com algum desses sintomas?',
    ctaLabel: 'Continuar',
    options: [
      { id: 'escape_xixi', letter: 'A', label: 'Escape de xixi (ao tossir, dar risada, pular)' },
      { id: 'dor_relacao', letter: 'B', label: 'Dor ou desconforto na relação sexual' },
      { id: 'dores_costas', letter: 'C', label: 'Dores nas costas' },
      { id: 'baixa_energia', letter: 'D', label: 'Baixa energia/cansaço no dia dia' },
      { id: 'nenhum', letter: 'E', label: 'Nenhum desses' },
    ],
  },
  {
    id: 'barriga_rotina',
    type: 'letter_multi',
    progress: 60,
    showBackArrow: true,
    title: 'Sobre barriga e rotina, o que acontece com você?',
    ctaLabel: 'Continuar',
    options: [
      { id: 'abdomen_fraco', letter: 'A', label: 'Sensação de abdômen fraco/instável' },
      { id: 'intestino_preso', letter: 'B', label: 'Intestino preso / dificuldade de ir ao banheiro' },
      { id: 'marca_roupa', letter: 'C', label: 'Barriga inchada que marca na roupa' },
      { id: 'incha_fim_dia', letter: 'D', label: 'Inchaço na barriga (que piora no fim do dia)' },
      { id: 'nenhum', letter: 'E', label: 'Nenhum desses' },
    ],
  },
  {
    id: 'ja_tentou',
    type: 'yes_no',
    progress: 67,
    showBackArrow: true,
    title: 'Você já tentou perder a barriga depois da gravidez?',
    options: [
      { id: 'sim', label: 'Sim', emoji: 'yes' },
      { id: 'nao', label: 'Não', emoji: 'no' },
    ],
  },
  {
    id: 'o_que_sabotou',
    type: 'letter_multi',
    progress: 73,
    showBackArrow: true,
    title: 'O que mais sabotou (ou impediu) seu resultado?',
    ctaLabel: 'Continuar',
    options: [
      { id: 'falta_tempo', letter: 'A', label: 'Falta de tempo (rotina corrida)' },
      { id: 'cansaco', letter: 'B', label: 'Cansaço (sem energia para me cuidar)' },
      { id: 'medo_piorar', letter: 'C', label: 'Não saber o que é seguro para corpo de mãe (medo de piorar)' },
      { id: 'ansiedade', letter: 'D', label: 'Ansiedade / compulsão / ficar beliscando' },
      { id: 'falta_apoio', letter: 'E', label: 'Falta de apoio (acabei desistindo)' },
      { id: 'nenhum', letter: 'F', label: 'Nenhum desses' },
    ],
  },
  {
    id: 'diagnostico',
    type: 'diagnosis',
    progress: 86,
    showBackArrow: true,
    title: 'SUA DIFICULDADE PARA PERDER A BARRIGA',
    ctaLabel: 'CONTINUAR PARA SOLUÇÃO',
  },
];

export const OFFER_DATA = {
  batchLabel: 'PRÓXIMA TURMA: 03 A 09 DE JANEIRO',
  badgeHeadline: 'ÚLTIMAS VAGAS COM DESCONTO',
  originalPrice: 'R$ 97',
  currentPrice: '29,90',
  ctaLabel: 'TOQUE AQUI PARA ENTRAR NO DESAFIO E DESINCHAR A BARRIGA',
} as const;
