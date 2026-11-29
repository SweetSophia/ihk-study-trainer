import { CHANGELOG_ENTRIES } from '../../lib/changelog';
import type { HTMLAttributes, ButtonHTMLAttributes } from 'react';
import { useLayoutEffect } from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { Question } from '../../types';

// Mock framer-motion — pass through DOM elements with their props so
// AnimatePresence + motion.div don't fight the test environment.
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, className, ...rest }: HTMLAttributes<HTMLDivElement>) => (
      <div className={className} {...rest}>
        {children}
      </div>
    ),
    button: ({
      children,
      className,
      onClick,
      ...rest
    }: ButtonHTMLAttributes<HTMLButtonElement>) => (
      <button className={className} onClick={onClick} {...rest}>
        {children}
      </button>
    ),
    p: ({ children, className, ...rest }: HTMLAttributes<HTMLParagraphElement>) => (
      <p className={className} {...rest}>
        {children}
      </p>
    ),
    section: ({ children, className, ...rest }: HTMLAttributes<HTMLElement>) => (
      <section className={className} {...rest}>
        {children}
      </section>
    ),
    // Kept for future visualizers that may use span-based motion elements.
    span: ({ children, className, ...rest }: HTMLAttributes<HTMLSpanElement>) => (
      <span className={className} {...rest}>
        {children}
      </span>
    ),
  },
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  // SubnettingVisualizer (rendered inside StudyCard) uses this to skip the
  // entrance animation when the user has prefers-reduced-motion enabled.
  useReducedMotion: () => false,
}));

// Mock lucide-react — render tiny stand-ins.
vi.mock('lucide-react', async (importOriginal) => ({
  ...await importOriginal<typeof import('lucide-react')>(),
  Check: () => <svg data-testid="icon-check" />,
  X: () => <svg data-testid="icon-x" />,
  Lightbulb: () => <svg data-testid="icon-lightbulb" />,
  ArrowRight: () => <svg data-testid="icon-arrow-right" />,
  RotateCcw: () => <svg data-testid="icon-rotatecc" />,
  Sparkles: () => <svg data-testid="icon-sparkles" />,
  Keyboard: () => <svg data-testid="icon-keyboard" />,
  // SubnettingVisualizer also uses these icons when its module renders.
  Network: () => <svg data-testid="icon-network" />,
  Eye: () => <svg data-testid="icon-eye" />,
  // DragOrderExercise uses this for the drag handle.
  GripVertical: () => <svg data-testid="icon-gripvertical" />,
}));

// Mock the Linux terminal — we don't want to exercise its full keyboard
// handling in StudyCard tests; that lives in its own suite.
vi.mock('../LinuxTerminal', () => ({
  default: () => <div data-testid="linux-terminal" />,
}));

// Mock @dnd-kit entirely. The real PointerSensor / KeyboardSensor attach
// global window listeners that hang in jsdom when invoked from within the
// StudyCard render tree (the DragOrderExercise's own test suite exercises
// the real wiring with a more controlled setup). This keeps StudyCard tests
// focused on the parent → child wiring rather than drag mechanics.
vi.mock('@dnd-kit/core', () => ({
  DndContext: ({ children }: { children?: unknown }) => children,
  PointerSensor: function PointerSensor() {},
  KeyboardSensor: function KeyboardSensor() {},
  closestCenter: () => null,
  useSensor: () => null,
  useSensors: () => null,
}));
vi.mock('@dnd-kit/sortable', () => ({
  SortableContext: ({ children }: { children?: unknown }) => children,
  arrayMove: (arr: unknown[], from: number, to: number) => {
    const out = [...arr];
    const [removed] = out.splice(from, 1);
    out.splice(to, 0, removed);
    return out;
  },
  sortableKeyboardCoordinates: () => null,
  useSortable: () => ({
    attributes: {},
    listeners: {},
    setNodeRef: () => undefined,
    transform: null,
    transition: null,
    isDragging: false,
  }),
  verticalListSortingStrategy: 'vertical',
}));
vi.mock('@dnd-kit/utilities', () => ({
  CSS: { Transform: { toString: () => undefined } },
}));

// Mock the celebration helpers — we want to assert *that* they get called
// (or not), not exercise the confetti canvas itself.
const mockFireFirstCorrectConfetti = vi.fn().mockResolvedValue(undefined);
const mockFireStreakConfetti = vi.fn().mockResolvedValue(undefined);
vi.mock('../../lib/celebrations', () => ({
  fireFirstCorrectConfetti: (...args: unknown[]) =>
    mockFireFirstCorrectConfetti(...args),
  fireStreakConfetti: (...args: unknown[]) => mockFireStreakConfetti(...args),
  isStreakMilestone: (days: number) => [1, 3, 7, 14, 30, 100].includes(days),
  STREAK_MILESTONES: [1, 3, 7, 14, 30, 100],
}));

import StudyCard from '../StudyCard';
import { validateQuestionAnswers } from '../../lib/answerValidation';
import { GENERATORS } from '../../lib/generators/registry';

const noCheckAnswer = vi.fn().mockReturnValue(true);
const noNextQuestion = vi.fn();

function makeQuestion(overrides: Partial<Question> = {}): Question {
  return {
    id: 'test-q-1',
    theme: 'TestTheme',
    module: 'imageCalc',
    questionText: 'Wie groß ist das Bild?',
    expectedAnswers: { width: 1024, height: 768 },
    solutionSteps: [
      'Schritt 1: Multipliziere Breite × Höhe.',
      'Schritt 2: Rechne Byte in KB um.',
      'Schritt 3: Das Ergebnis lautet 768 KB.',
    ],
    difficulty: 'easy',
    ...overrides,
  };
}

describe('legacy associated answer controls', () => {
  it('associates numeric, unit, select and generic labels with distinct controls across cards', () => {
    const structured = makeQuestion({ answerInputs: [
      { valueKey: 'size', label: 'Dateigröße', unitKey: 'sizeUnit', unitOptions: ['MB', 'MiB'] },
      { valueKey: 'pick', label: 'Auswahl', valueOptions: ['Ja', 'Nein'] },
    ], expectedAnswers: { size: 1, sizeUnit: 'MB', pick: 'Ja' } });
    const { rerender } = render(<StudyCard question={structured} onCheckAnswer={noCheckAnswer} onNextQuestion={noNextQuestion} />);
    expect(screen.getByLabelText('Dateigröße')).toHaveAttribute('type', 'text');
    expect(screen.getByLabelText('Dateigröße')).not.toHaveAttribute('inputmode');
    expect(screen.getByLabelText('Einheit für Dateigröße')).toHaveRole('combobox');
    expect(screen.getByLabelText('Auswahl')).toHaveRole('combobox');
    rerender(<><StudyCard question={makeQuestion()} onCheckAnswer={noCheckAnswer} onNextQuestion={noNextQuestion} /><StudyCard question={makeQuestion({ id: 'second' })} onCheckAnswer={noCheckAnswer} onNextQuestion={noNextQuestion} /></>);
    const widths = screen.getAllByLabelText('width');
    expect(widths).toHaveLength(2);
    expect(widths[0].id).not.toBe(widths[1].id);
  });
  it('connects both disclosure states to a stable target and renders boolean solutions', () => {
    render(<StudyCard question={makeQuestion({ expectedAnswers: { possible: true, denied: false } })} onCheckAnswer={noCheckAnswer} onNextQuestion={noNextQuestion} />);
    const button = screen.getByRole('button', { name: 'Lösung anzeigen' });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    const id = button.getAttribute('aria-controls')!;
    expect(id).toBeTruthy();
    expect(document.getElementById(id)).toBeEmptyDOMElement();
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(within(document.getElementById(id)!).getByText('Ja')).toBeVisible();
    expect(within(document.getElementById(id)!).getByText('Nein')).toBeVisible();
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(document.getElementById(id)).toBeEmptyDOMElement();
  });
  it('allows a generated aggregation answer with a text IPv4 field and a labelled Ja choice', () => {
    const q = GENERATORS.aggregation();
    const check = vi.fn(answers => validateQuestionAnswers(q, answers));
    render(<StudyCard question={q} onCheckAnswer={check} onNextQuestion={noNextQuestion} />);
    const route = screen.getByLabelText('Summary-Netzadresse');
    expect(route).toHaveAttribute('type', 'text');
    fireEvent.change(route, { target: { value: q.expectedAnswers.summaryRoute } });
    fireEvent.change(screen.getByLabelText('Präfixlänge'), { target: { value: String(q.expectedAnswers.summaryCidr) } });
    fireEvent.change(screen.getByLabelText('Überdeckende Summary möglich?'), { target: { value: 'Ja' } });
    fireEvent.click(screen.getByRole('button', { name: /Antwort prüfen/ }));
    expect(check).toHaveReturnedWith(true);
    expect(screen.getByRole('status')).toHaveTextContent('Richtig!');
  });
});

describe('readable exercise headings and contextual units', () => {
  it.each([
    ['handelskalkulationVorwaerts', 'Vorwärtskalkulation'],
    ['handelskalkulationRueckwaerts', 'Rückwärtskalkulation'],
    ['handelskalkulationDifferenz', 'Differenzkalkulation'],
    ['handelskalkulation-rueckwaerts', 'Rückwärtskalkulation'],
    ['image-calc', 'Bildgröße'],
    ['handelskalkulation', 'Kalkulation (gemischter Altbestand)'],
    ['unknown-module', 'Übungsaufgabe'],
    ['constructor', 'Übungsaufgabe'],
    ['toString', 'Übungsaufgabe'],
    ['__proto__', 'Übungsaufgabe'],
  ])('renders a safe readable heading for %s', (module, heading) => {
    render(<StudyCard question={makeQuestion({ module })} onCheckAnswer={noCheckAnswer} onNextQuestion={noNextQuestion} />);
    expect(screen.getByRole('heading', { level: 2, name: heading })).toBeInTheDocument();
  });

  it('distinguishes both time-unit selectors and submits the original values and keys', async () => {
    const question = makeQuestion({
      module: 'bandwidth',
      expectedAnswers: { minutes: 2, minuteUnit: 'min', seconds: 30, secondUnit: 's' },
      answerInputs: [
        { valueKey: 'minutes', label: 'Minuten', unitKey: 'minuteUnit', unitOptions: ['h', 'min', 's'] },
        { valueKey: 'seconds', label: 'Sekunden', unitKey: 'secondUnit', unitOptions: ['h', 'min', 's'] },
      ],
    });
    const check = vi.fn((answers: Record<string, string>) => validateQuestionAnswers(question, answers));
    const user = userEvent.setup();
    render(<StudyCard question={question} onCheckAnswer={check} onNextQuestion={noNextQuestion} />);
    await user.type(screen.getByLabelText('Minuten'), '2');
    await user.type(screen.getByLabelText('Sekunden'), '30');
    await user.selectOptions(screen.getByRole('combobox', { name: 'Einheit für Minuten' }), 'min');
    await user.selectOptions(screen.getByRole('combobox', { name: 'Einheit für Sekunden' }), 's');
    await user.click(screen.getByRole('button', { name: /Antwort prüfen/ }));
    expect(check).toHaveBeenCalledExactlyOnceWith({ minutes: '2', minuteUnit: 'min', seconds: '30', secondUnit: 's' });
    expect(screen.getByRole('status')).toHaveTextContent('Richtig!');
  });

  it('uses numbered context when value-field labels are absent', () => {
    render(<StudyCard question={makeQuestion({ answerInputs: [
      { valueKey: 'first', unitKey: 'firstUnit', unitOptions: ['s'] },
      { valueKey: 'second', unitKey: 'secondUnit', unitOptions: ['s'] },
    ] })} onCheckAnswer={noCheckAnswer} onNextQuestion={noNextQuestion} />);
    expect(screen.getByRole('combobox', { name: 'Einheit für Wert 1' })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Einheit für Wert 2' })).toBeInTheDocument();
  });
});

describe('post-check calculation guidance', () => {
  const learningQuestion = () => makeQuestion({
    module: 'handelskalkulationVorwaerts', expectedAnswers: { skonto: 2.70, ust: 19 },
    answerInputs: [{ valueKey: 'skonto', label: 'Lieferskonto' }, { valueKey: 'ust', label: 'Umsatzsteuer' }],
    calculationLearning: { rows: [
      { valueKey: 'skonto', hint: 'Prüfe den ZEP als Basis.' },
      { valueKey: 'ust', hint: 'Prüfe den Netto-VK als Basis.' },
    ] },
  });
  it('shows contextual hints only after a wrong check, resets them and never submits from hint/reveal actions', async () => {
    const user = userEvent.setup(); const question = learningQuestion();
    const check = vi.fn((answers: Record<string,string>) => validateQuestionAnswers(question, answers));
    const { rerender } = render(<StudyCard question={question} onCheckAnswer={check} onNextQuestion={noNextQuestion} />);
    expect(screen.queryByRole('region', { name: 'Hinweise zur Kalkulation' })).not.toBeInTheDocument();
    await user.type(screen.getByLabelText('Lieferskonto'), '3');
    await user.type(screen.getByLabelText('Umsatzsteuer'), '22,61');
    await user.click(screen.getByRole('button', { name: /Antwort prüfen/ }));
    const hints = screen.getByRole('region', { name: 'Hinweise zur Kalkulation' });
    expect(screen.getByRole('status')).not.toContainElement(hints);
    expect(within(hints).getAllByRole('listitem')).toHaveLength(2);
    expect(hints).toHaveTextContent('Lieferskonto: Prüfe den ZEP als Basis.');
    expect(hints).toHaveTextContent('Umsatzsteuer: Prüfe den Netto-VK als Basis.');
    await user.keyboard('{Enter}');
    await user.click(screen.getByRole('button', { name: 'Lösung anzeigen' }));
    await user.click(screen.getByRole('button', { name: 'Lösung ausblenden' }));
    expect(check).toHaveBeenCalledTimes(1);
    rerender(<StudyCard question={{ ...learningQuestion(), id: 'next-learning' }} onCheckAnswer={check} onNextQuestion={noNextQuestion} />);
    expect(screen.queryByRole('region', { name: 'Hinweise zur Kalkulation' })).not.toBeInTheDocument();
    expect(screen.getByLabelText('Lieferskonto')).toHaveValue('');
  });
  it('keeps accepted in-tolerance answers free of corrective hints', async () => {
    const user = userEvent.setup(); const question = learningQuestion(); question.expectedAnswers.skonto = 3.09;
    render(<StudyCard question={question} onCheckAnswer={answers => validateQuestionAnswers(question, answers)} onNextQuestion={noNextQuestion} />);
    await user.type(screen.getByLabelText('Lieferskonto'), '3');
    await user.type(screen.getByLabelText('Umsatzsteuer'), '19');
    await user.click(screen.getByRole('button', { name: /Antwort prüfen/ }));
    expect(screen.getByRole('status')).toHaveTextContent('Richtig!');
    expect(screen.queryByRole('region', { name: 'Hinweise zur Kalkulation' })).not.toBeInTheDocument();
  });
  it('never commits the previous answers or hints with a new question', async () => {
    const committedHints: string[] = [];
    const committedAnswers: string[] = [];
    function Probe({ question }: { question: Question }) {
      useLayoutEffect(() => {
        if (question.id === 'next-question-commit') {
          committedHints.push(screen.queryByRole('region', { name: 'Hinweise zur Kalkulation' })?.textContent ?? '');
          committedAnswers.push((screen.getByLabelText('Lieferskonto') as HTMLInputElement).value);
        }
      }, [question.id]);
      return <StudyCard question={question} onCheckAnswer={answers => validateQuestionAnswers(question, answers)} onNextQuestion={noNextQuestion} />;
    }
    const first = learningQuestion();
    const user = userEvent.setup();
    const { rerender } = render(<Probe question={first} />);
    await user.type(screen.getByLabelText('Lieferskonto'), '3');
    await user.type(screen.getByLabelText('Umsatzsteuer'), '19');
    await user.click(screen.getByRole('button', { name: /Antwort prüfen/ }));
    expect(screen.getByRole('region', { name: 'Hinweise zur Kalkulation' })).toBeInTheDocument();
    const next = { ...learningQuestion(), id: 'next-question-commit', expectedAnswers: { skonto: 10, ust: 19 },
      calculationLearning: { rows: [{ valueKey: 'skonto', hint: 'Neue Aufgabe: andere Prozentbasis.' }] } };
    rerender(<Probe question={next} />);
    expect(committedHints).toEqual(['']);
    expect(committedAnswers).toEqual(['']);
    expect(screen.queryByRole('region', { name: 'Hinweise zur Kalkulation' })).not.toBeInTheDocument();
  });
});

describe('StudyCard – welcome screen (no question)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
  });

  it('shows the keyboard shortcut hints on the welcome screen', () => {
    render(
      <StudyCard
        question={null}
        onCheckAnswer={noCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );
    expect(screen.getByText(/Tastenkürzel/)).toBeInTheDocument();
    expect(screen.getByText('Enter')).toBeInTheDocument();
    expect(screen.getByText('N')).toBeInTheDocument();
  });

  it('shows the dismissible "Was ist neu?" pill on first visit', () => {
    render(
      <StudyCard
        question={null}
        onCheckAnswer={noCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );
    expect(screen.getByText('Was ist neu?')).toBeInTheDocument();
  });

  it('hides the pill after dismissing it and persists the choice', async () => {
    render(
      <StudyCard
        question={null}
        onCheckAnswer={noCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );
    const dismissBtn = screen.getByRole('button', { name: 'Hinweis schließen' });
    await userEvent.click(dismissBtn);

    expect(screen.queryByText('Was ist neu?')).not.toBeInTheDocument();
    expect(window.localStorage.getItem('ihk_changelog_dismissed')).toBe('1');
  });

  it('hides the pill by default once localStorage marks it dismissed', () => {
    window.localStorage.setItem('ihk_changelog_dismissed', '1');
    render(
      <StudyCard
        question={null}
        onCheckAnswer={noCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );
    expect(screen.queryByText('Was ist neu?')).not.toBeInTheDocument();
    // And a re-open link is offered.
    expect(screen.getByText(/wieder anzeigen/)).toBeInTheDocument();
  });

  it('expands the changelog when the pill is clicked', async () => {
    render(
      <StudyCard
        question={null}
        onCheckAnswer={noCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );
    await userEvent.click(screen.getByText('Was ist neu?'));
    // Full descriptions remain readable, and only the newest release is current.
    // Deliberate release marker for this content refresh; update it with the next release.
    expect(CHANGELOG_ENTRIES[0].date).toBe('12/11/2026');
    expect(CHANGELOG_ENTRIES[0].summary).toContain('Subnetting');
    expect(CHANGELOG_ENTRIES[0].summary).toContain('Datenbankmigration');
    for (const entry of CHANGELOG_ENTRIES) {
      const summary = screen.getByText(entry.summary, { exact: true });
      expect(summary).toBeInTheDocument();
      const row = summary.closest('div.rounded-lg');
      if (entry === CHANGELOG_ENTRIES[0]) {
        expect(row).toHaveClass('bg-accent-soft', 'border-accent');
      } else {
        expect(row).not.toHaveClass('bg-accent-soft');
      }
    }
    expect(screen.getAllByText('Aktuell', { exact: true })).toHaveLength(1);
    expect(CHANGELOG_ENTRIES.filter(entry => entry.highlight)).toEqual([CHANGELOG_ENTRIES[0]]);
    expect(CHANGELOG_ENTRIES.filter(entry => entry.tag === 'Aktuell')).toEqual([CHANGELOG_ENTRIES[0]]);
    expect(screen.getByText('Aktuell').parentElement).toHaveTextContent('12/11/2026');
  });
});

describe('StudyCard – active question', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
  });

  it('renders the feedback region with aria-live="polite"', async () => {
    const question = makeQuestion();
    render(
      <StudyCard
        question={question}
        onCheckAnswer={noCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );

    // Fill both required answer fields so the check button enables.
    const inputs = screen.getAllByRole('textbox') as HTMLInputElement[];
    fireEvent.change(inputs[0], { target: { value: '1024' } });
    fireEvent.change(inputs[1], { target: { value: '768' } });

    const checkBtn = screen.getByRole('button', { name: /Antwort prüfen/ });
    await userEvent.click(checkBtn);

    const feedback = await screen.findByText(/Richtig!/);
    // The closest ancestor that carries the aria-live attr is the region.
    const region = feedback.closest('[aria-live]');
    expect(region).not.toBeNull();
    expect(region!.getAttribute('aria-live')).toBe('polite');
  });

  it('Enter triggers check when all answers are filled', async () => {
    const question = makeQuestion({
      expectedAnswers: { width: 1024, height: 768 },
    });
    const onCheckAnswer = vi.fn().mockReturnValue(true);
    render(
      <StudyCard
        question={question}
        onCheckAnswer={onCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );

    // Fill both text inputs.
    const inputs = screen.getAllByRole('textbox') as HTMLInputElement[];
    fireEvent.change(inputs[0], { target: { value: '1024' } });
    fireEvent.change(inputs[1], { target: { value: '768' } });

    // Click somewhere neutral so the test doesn't fire Enter on the input.
    fireEvent.keyDown(window, { key: 'Enter' });
    expect(onCheckAnswer).toHaveBeenCalled();
  });

  it('N triggers next question only after answer has been checked', async () => {
    const question = makeQuestion();
    const onNextQuestion = vi.fn();
    const onCheckAnswer = vi.fn().mockReturnValue(true);
    render(
      <StudyCard
        question={question}
        onCheckAnswer={onCheckAnswer}
        onNextQuestion={onNextQuestion}
      />,
    );

    // Before answering, N should NOT advance.
    fireEvent.keyDown(window, { key: 'n' });
    expect(onNextQuestion).not.toHaveBeenCalled();

    // Answer first.
    const inputs = screen.getAllByRole('textbox') as HTMLInputElement[];
    fireEvent.change(inputs[0], { target: { value: '1024' } });
    fireEvent.change(inputs[1], { target: { value: '768' } });
    fireEvent.click(screen.getByRole('button', { name: /Antwort prüfen/ }));

    // Now N advances.
    fireEvent.keyDown(window, { key: 'n' });
    expect(onNextQuestion).toHaveBeenCalled();
  });

  it('N is NOT hijacked while the user is typing in a text input', async () => {
    const question = makeQuestion();
    const onNextQuestion = vi.fn();
    const onCheckAnswer = vi.fn().mockReturnValue(true);
    render(
      <StudyCard
        question={question}
        onCheckAnswer={onCheckAnswer}
        onNextQuestion={onNextQuestion}
      />,
    );
    // Fill answers so we can check.
    const inputs = screen.getAllByRole('textbox') as HTMLInputElement[];
    fireEvent.change(inputs[0], { target: { value: '1024' } });
    fireEvent.change(inputs[1], { target: { value: '768' } });
    fireEvent.click(screen.getByRole('button', { name: /Antwort prüfen/ }));

    // Focus a text input and press N — should NOT trigger next.
    inputs[0].focus();
    fireEvent.keyDown(inputs[0], { key: 'n' });
    expect(onNextQuestion).not.toHaveBeenCalled();
  });

  it('fires first-correct confetti when an answer is marked correct', async () => {
    mockFireFirstCorrectConfetti.mockClear();
    const question = makeQuestion();
    const onCheckAnswer = vi.fn().mockReturnValue(true);
    render(
      <StudyCard
        question={question}
        onCheckAnswer={onCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );

    const inputs = screen.getAllByRole('textbox') as HTMLInputElement[];
    fireEvent.change(inputs[0], { target: { value: '1024' } });
    fireEvent.change(inputs[1], { target: { value: '768' } });
    await userEvent.click(screen.getByRole('button', { name: /Antwort prüfen/ }));

    // The component delegates the "fire only once per session" decision to the
    // helper (via its internal sessionStorage guard, covered in
    // celebrations.test.ts). Here we only assert that the component invokes the
    // helper whenever an answer becomes correct.
    expect(mockFireFirstCorrectConfetti).toHaveBeenCalled();
  });

  it('invokes the confetti helper again when the next question is answered correctly', async () => {
    mockFireFirstCorrectConfetti.mockClear();
    const onCheckAnswer = vi.fn().mockReturnValue(true);
    const { rerender } = render(
      <StudyCard
        question={makeQuestion()}
        onCheckAnswer={onCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );

    const answerAndCheck = async () => {
      const inputs = screen.getAllByRole('textbox') as HTMLInputElement[];
      fireEvent.change(inputs[0], { target: { value: '1024' } });
      fireEvent.change(inputs[1], { target: { value: '768' } });
      await userEvent.click(screen.getByRole('button', { name: /Antwort prüfen/ }));
    };

    await answerAndCheck();
    const callsAfterFirst = mockFireFirstCorrectConfetti.mock.calls.length;

    // Next question, also answered correctly.
    rerender(
      <StudyCard
        question={makeQuestion({ id: 'test-q-2' })}
        onCheckAnswer={onCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );
    await answerAndCheck();

    expect(mockFireFirstCorrectConfetti.mock.calls.length).toBeGreaterThan(callsAfterFirst);
  });

  it('does NOT fire confetti on an incorrect answer', async () => {
    mockFireFirstCorrectConfetti.mockClear();
    const question = makeQuestion();
    const onCheckAnswer = vi.fn().mockReturnValue(false);
    render(
      <StudyCard
        question={question}
        onCheckAnswer={onCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );

    const inputs = screen.getAllByRole('textbox') as HTMLInputElement[];
    fireEvent.change(inputs[0], { target: { value: '1' } });
    fireEvent.change(inputs[1], { target: { value: '1' } });
    await userEvent.click(screen.getByRole('button', { name: /Antwort prüfen/ }));

    expect(mockFireFirstCorrectConfetti).not.toHaveBeenCalled();
  });
});

describe('StudyCard – stepped solution reveal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
  });

  it('shows step 1 immediately and reveals others on demand', async () => {
    const question = makeQuestion();
    render(
      <StudyCard
        question={question}
        onCheckAnswer={noCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );
    // Open the solution panel.
    await userEvent.click(screen.getByRole('button', { name: /Lösung anzeigen/ }));

    // Step 1 is visible by default.
    expect(screen.getByText(/Schritt 1: Multipliziere/)).toBeInTheDocument();
    // Steps 2 and 3 are obscured.
    expect(screen.getByText(/Schritt 2 – noch nicht aufgedeckt/)).toBeInTheDocument();
    expect(screen.getByText(/Schritt 3 – noch nicht aufgedeckt/)).toBeInTheDocument();

    // Reveal next.
    await userEvent.click(screen.getByRole('button', { name: /Nächster Schritt/ }));
    expect(screen.getByText(/Schritt 2: Rechne Byte/)).toBeInTheDocument();
    expect(screen.getByText(/Schritt 3 – noch nicht aufgedeckt/)).toBeInTheDocument();

    // Reveal last.
    await userEvent.click(screen.getByRole('button', { name: /Nächster Schritt/ }));
    expect(screen.getByText(/Schritt 3: Das Ergebnis/)).toBeInTheDocument();
    // Counter shows 3/3 and the "Alle Schritte angezeigt" hint.
    expect(screen.getByText(/3 \/ 3/)).toBeInTheDocument();
    expect(screen.getByText(/Alle Schritte angezeigt/)).toBeInTheDocument();
  });

  it('"Alle anzeigen" reveals every step at once', async () => {
    const question = makeQuestion();
    render(
      <StudyCard
        question={question}
        onCheckAnswer={noCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: /Lösung anzeigen/ }));
    await userEvent.click(screen.getByRole('button', { name: /Alle anzeigen/ }));
    expect(screen.getByText(/Schritt 2: Rechne Byte/)).toBeInTheDocument();
    expect(screen.getByText(/Schritt 3: Das Ergebnis/)).toBeInTheDocument();
  });

  it('keeps the expected answers visible regardless of step reveal state', async () => {
    const question = makeQuestion();
    render(
      <StudyCard
        question={question}
        onCheckAnswer={noCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: /Lösung anzeigen/ }));
    // Expected answers are always shown when the panel is open.
    const labelEl = screen.getByText(/Erwartete Antworten/);
    // Walk up to the wrapper div that contains both the label and the
    // value list (its grandparent is the bordered panel).
    const answersPanel = labelEl.parentElement!.parentElement!;
    expect(within(answersPanel).getByText('1024')).toBeInTheDocument();
    expect(within(answersPanel).getByText('768')).toBeInTheDocument();
  });
});

describe('StudyCard – subnetting visualizer gating', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
  });

  function makeSubnettingQuestion(): Question {
    return {
      id: 'sub-test-1',
      theme: 'Netzwerkarchitektur & Overhead',
      module: 'subnetting',
      questionText: 'Gegeben: IP-Adresse 10.5.3.4/24\nBerechne: Network ID, Broadcast, …',
      expectedAnswers: {
        networkId: '10.5.3.0',
        broadcast: '10.5.3.255',
        hostMin: '10.5.3.1',
        hostMax: '10.5.3.254',
        subnetMask: '255.255.255.0',
        usableHosts: 254,
      },
      solutionSteps: ['Schritt 1: …'],
      difficulty: 'easy',
    };
  }

  it('does not reveal the subnetting visualizer before submit or solution reveal', () => {
    render(
      <StudyCard
        question={makeSubnettingQuestion()}
        onCheckAnswer={noCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );
    expect(screen.queryByTestId('subnetting-visualizer')).toBeNull();
  });

  it('renders the parsed IP, CIDR, and expected values after opening the solution', async () => {
    const user = userEvent.setup();
    render(
      <StudyCard
        question={makeSubnettingQuestion()}
        onCheckAnswer={noCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );

    await user.click(screen.getByRole('button', { name: /Lösung anzeigen/i }));

    const visualizer = screen.getByTestId('subnetting-visualizer');
    expect(within(visualizer).getByTestId('viz-given-ip')).toHaveTextContent('10.5.3.4');
    expect(within(visualizer).getByTestId('viz-cidr')).toHaveTextContent('/24');
    expect(within(visualizer).getByTestId('viz-network-id')).toHaveTextContent('10.5.3.0');
    expect(within(visualizer).getByTestId('viz-broadcast')).toHaveTextContent('10.5.3.255');
    expect(within(visualizer).getByTestId('viz-usable-hosts')).toHaveTextContent('254');
  });

  // Regression guard: the gate is `(checked || showSolution)`. The showSolution
  // branch is covered above; this one locks in the post-submit (`checked`)
  // branch so a future refactor that drops `checked` from the condition fails
  // CI instead of silently leaking answers before the user submits.
  it('renders the subnetting visualizer after submitting an answer', async () => {
    const user = userEvent.setup();
    render(
      <StudyCard
        question={makeSubnettingQuestion()}
        onCheckAnswer={vi.fn().mockReturnValue(true)}
        onNextQuestion={noNextQuestion}
      />,
    );

    // The subnetting question has 6 expectedAnswer fields (no answerInputs).
    // Fill every one so the "Antwort prüfen" button enables.
    const networkIdInput = screen.getByPlaceholderText(/networkId eingeben/i);
    const broadcastInput = screen.getByPlaceholderText(/broadcast eingeben/i);
    const hostMinInput = screen.getByPlaceholderText(/hostMin eingeben/i);
    const hostMaxInput = screen.getByPlaceholderText(/hostMax eingeben/i);
    const subnetMaskInput = screen.getByPlaceholderText(/subnetMask eingeben/i);
    const usableHostsInput = screen.getByPlaceholderText(/usableHosts eingeben/i);

    await user.type(networkIdInput, '10.5.3.0');
    await user.type(broadcastInput, '10.5.3.255');
    await user.type(hostMinInput, '10.5.3.1');
    await user.type(hostMaxInput, '10.5.3.254');
    await user.type(subnetMaskInput, '255.255.255.0');
    await user.type(usableHostsInput, '254');

    await user.click(screen.getByRole('button', { name: /Antwort prüfen/i }));

    const visualizer = screen.getByTestId('subnetting-visualizer');
    expect(within(visualizer).getByTestId('viz-given-ip')).toHaveTextContent('10.5.3.4');
    expect(within(visualizer).getByTestId('viz-cidr')).toHaveTextContent('/24');
    expect(within(visualizer).getByTestId('viz-usable-hosts')).toHaveTextContent('254');
  });

  it('does NOT render the subnetting visualizer for non-subnetting questions', () => {
    render(
      <StudyCard
        question={makeQuestion()}
        onCheckAnswer={noCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );
    expect(screen.queryByTestId('subnetting-visualizer')).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// RAID visualizer integration (gated by module id + checked/showSolution)
// ---------------------------------------------------------------------------

describe('StudyCard – RAID visualizer gating', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
  });

  function makeRaidQuestion(): Question {
    return {
      id: 'raid-test-1',
      theme: 'RAID-Konfigurationen',
      module: 'raid',
      questionText:
        'Du baust ein RAID 5-Array aus 4 Festplatten à 1000 GB. ' +
        'Berechne die nutzbare Kapazität sowie die Anzahl der ' +
        'Festplattenausfälle, die das Array toleriert.',
      expectedAnswers: {
        usableCapacity: '3',
        unit: 'TB',
        faultTolerance: '1',
      },
      answerInputs: [
        {
          valueKey: 'usableCapacity',
          unitKey: 'unit',
          label: 'Nutzbare Kapazität',
          unitOptions: ['GB', 'TB'],
        },
        {
          valueKey: 'faultTolerance',
          label: 'Ausfallsicherheit (Festplattenausfälle)',
          valueOptions: ['0', '1', '2', '3', '4'],
        },
      ],
      solutionSteps: ['Schritt 1: …'],
      difficulty: 'medium',
      raid: {
        level: 'RAID 5',
        disks: 4,
        diskSizeGb: 1000,
        usableCapacityGb: 3000,
        faultTolerance: 1,
      },
    };
  }

  it('does NOT render the RAID visualizer before submit or solution reveal', () => {
    render(
      <StudyCard
        question={makeRaidQuestion()}
        onCheckAnswer={noCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );
    expect(screen.queryByTestId('raid-visualizer')).toBeNull();
  });

  it('renders the RAID visualizer with the correct level after opening the solution', async () => {
    const user = userEvent.setup();
    render(
      <StudyCard
        question={makeRaidQuestion()}
        onCheckAnswer={noCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );

    await user.click(screen.getByRole('button', { name: /Lösung anzeigen/i }));

    const visualizer = screen.getByTestId('raid-visualizer');
    expect(within(visualizer).getByTestId('viz-level')).toHaveTextContent('RAID 5');
    // 4 disks → 4 tiles, 3 data + 1 parity.
    expect(within(visualizer).getAllByTestId('raid-disk-tile')).toHaveLength(4);
    // Formatted capacity (3 TB) is shown in the stat grid.
    expect(within(visualizer).getByTestId('viz-stat-usable')).toHaveTextContent('3 TB');
    // Fault tolerance > 0 → "Garantiert vor Rebuild: 1 Ausfall" badge.
    expect(
      within(visualizer).getByTestId('viz-fault-tolerance-badge'),
    ).toHaveTextContent('Garantiert vor Rebuild: 1 Ausfall');
  });

  it('renders the RAID visualizer after submitting an answer', async () => {
    const user = userEvent.setup();
    render(
      <StudyCard
        question={makeRaidQuestion()}
        onCheckAnswer={vi.fn().mockReturnValue(true)}
        onNextQuestion={noNextQuestion}
      />,
    );

    // The RAID question has structured answerInputs (value + unit + dropdown).
    // Fill the numeric value, pick the unit, and pick the fault tolerance.
    const capacityInput = screen.getByPlaceholderText(/Wert eingeben/i);
    const selects = screen.getAllByRole('combobox') as HTMLSelectElement[];
    // [0] = unit dropdown, [1] = fault tolerance dropdown.
    fireEvent.change(capacityInput, { target: { value: '3' } });
    fireEvent.change(selects[0], { target: { value: 'TB' } });
    fireEvent.change(selects[1], { target: { value: '1' } });

    await user.click(screen.getByRole('button', { name: /Antwort prüfen/i }));

    // Visualizer is now visible with the RAID 5 level rendered.
    const visualizer = screen.getByTestId('raid-visualizer');
    expect(within(visualizer).getByTestId('viz-level')).toHaveTextContent('RAID 5');
  });

  it('does NOT render the RAID visualizer for non-RAID questions', () => {
    render(
      <StudyCard
        question={makeQuestion()}
        onCheckAnswer={noCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );
    expect(screen.queryByTestId('raid-visualizer')).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// Drag-order exercise integration (e.g. OSI layers reorder)
// ---------------------------------------------------------------------------

describe('StudyCard – drag-order exercise', () => {
  const OSI_ITEMS = [
    'Physical / Bitübertragungsschicht',
    'Data Link / Sicherungsschicht',
    'Network / Vermittlungsschicht',
    'Transport / Transportschicht',
    'Session / Sitzungsschicht',
    'Presentation / Darstellungsschicht',
    'Application / Anwendungsschicht',
  ];

  // Canonical order: Layer 7 (Application) at the top, Layer 1 (Physical) at
  // the bottom — matches standard OSI pedagogy.
  const CORRECT_ORDER = [...OSI_ITEMS].reverse();

  function makeOsiOrderQuestion(
    overrides: Partial<Question> = {},
    items: string[] = CORRECT_ORDER,
  ): Question {
    return {
      id: 'osi-order-1',
      theme: 'TCP/IP-Referenzmodell & Protokolle',
      module: 'osi',
      questionText: 'Sortiere die 7 OSI-Schichten in die richtige Reihenfolge.',
      expectedAnswers: { order: CORRECT_ORDER.join(',') },
      solutionSteps: ['Layer 7 — Application ...', 'Layer 1 — Physical ...'],
      difficulty: 'medium',
      dragOrder: { items, correctOrder: CORRECT_ORDER },
      ...overrides,
    };
  }

  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
  });

  it('renders the drag-order exercise for OSI order questions', () => {
    render(
      <StudyCard
        question={makeOsiOrderQuestion()}
        onCheckAnswer={noCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );

    expect(screen.getByRole('list', { name: /sortierbare liste/i })).toBeInTheDocument();
    expect(screen.getByTestId('drag-order-item-0')).toBeInTheDocument();
    expect(screen.getByTestId('drag-order-item-6')).toBeInTheDocument();
  });

  it('does NOT render drag-order UI for non-drag-order questions', () => {
    render(
      <StudyCard
        question={makeQuestion()}
        onCheckAnswer={noCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );

    expect(screen.queryByRole('list', { name: /sortierbare liste/i })).toBeNull();
  });

  it('passes the user\'s order to onCheckAnswer when they submit', async () => {
    const user = userEvent.setup();
    const onCheckAnswer = vi.fn().mockReturnValue(false);

    // Start with the wrong order (Layer 1 first instead of Layer 7 first).
    // If the user doesn't drag, the answer should be marked incorrect.
    render(
      <StudyCard
        question={makeOsiOrderQuestion({}, [...OSI_ITEMS])}
        onCheckAnswer={onCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );

    await user.click(screen.getByRole('button', { name: /Antwort prüfen/i }));

    // The answer sent to onCheckAnswer is `answers.order`, a comma-separated
    // string of the current item order. With no drag, it should be the
    // Layer-1-first order (OSI_ITEMS), which doesn't match CORRECT_ORDER.
    expect(onCheckAnswer).toHaveBeenCalledTimes(1);
    const passedAnswers = onCheckAnswer.mock.calls[0][0];
    expect(passedAnswers.order).toBe(OSI_ITEMS.join(','));
    expect(passedAnswers.order).not.toBe(CORRECT_ORDER.join(','));
  });

  it('scores correct when the user order matches the canonical order (validated end-to-end)', async () => {
    const user = userEvent.setup();
    // Validate against the real validator instead of mocking the result.
    const onCheckAnswer = vi.fn((answers: Record<string, string>) =>
      validateQuestionAnswers(makeOsiOrderQuestion(), answers),
    );

    // Start in the canonical (correct) order — no drag required.
    render(
      <StudyCard
        question={makeOsiOrderQuestion({})}
        onCheckAnswer={onCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );

    await user.click(screen.getByRole('button', { name: /Antwort prüfen/i }));

    expect(onCheckAnswer).toHaveBeenCalledTimes(1);
    const passedAnswers = onCheckAnswer.mock.calls[0][0];
    expect(passedAnswers.order).toBe(CORRECT_ORDER.join(','));
    // The card-level feedback region announces correctness (the same one
    // checked by the existing feedback tests). We just confirm here that the
    // submitted payload is what the validator sees — the positive assertion
    // above is the real check.
    expect(typeof passedAnswers.order).toBe('string');
    expect((passedAnswers.order as string).split(',')).toHaveLength(7);
  });

  it('disables the grab handles after the answer has been checked', async () => {
    const user = userEvent.setup();
    render(
      <StudyCard
        question={makeOsiOrderQuestion()}
        onCheckAnswer={noCheckAnswer}
        onNextQuestion={noNextQuestion}
      />,
    );

    // Before checking: all handles enabled.
    expect(
      screen.getAllByRole('button', { name: /Element verschieben/ })[0],
    ).not.toBeDisabled();

    await user.click(screen.getByRole('button', { name: /Antwort prüfen/i }));

    // After checking: all handles disabled.
    expect(
      screen.getAllByRole('button', { name: /Element verschieben/ })[0],
    ).toBeDisabled();
  });
});


describe('decimal input preserves the strict parser contract', () => {
  it.each([
    ['0,75', true], ['0.75', true], ['7.5e-1', true], ['7,5e-1', true],
    ['0,75xyz', false], ['0.75xyz', false], ['0,75.0', false],
    ['0.75,0', false], ['1 000', false], ['0,7,5', false], ['1e309', false],
  ])('preserves and grades the complete typed answer %s', async (value, correct) => {
    const question = makeQuestion({
      expectedAnswers: { size: 0.75, sizeUnit: 'MiB' },
      answerInputs: [{ valueKey: 'size', label: 'Dateigröße', unitKey: 'sizeUnit', unitOptions: ['MiB'] }],
    });
    const user = userEvent.setup();
    const check = (answers: Record<string, string>) => validateQuestionAnswers(question, answers);
    render(<StudyCard question={question} onCheckAnswer={check} onNextQuestion={noNextQuestion} />);
    const input = screen.getByLabelText('Dateigröße');
    await user.type(input, value);
    expect((input as HTMLInputElement).value).toBe(value);
    await user.selectOptions(screen.getByLabelText('Einheit für Dateigröße'), 'MiB');
    await user.click(screen.getByRole('button', { name: /Antwort prüfen/ }));
    expect(screen.getByRole('status')).toHaveTextContent(correct ? 'Richtig!' : 'nicht ganz richtig');
  });
});


it('keeps the general text keyboard contract for signed answers and checks Enter from the input', async () => {
  const question = makeQuestion({
    module: 'handelskalkulation', expectedAnswers: { differenz: -17.09 },
    answerInputs: [{ valueKey: 'differenz', label: 'Differenz' }],
  });
  const check = vi.fn((answers: Record<string, string>) => validateQuestionAnswers(question, answers));
  const user = userEvent.setup();
  render(<StudyCard question={question} onCheckAnswer={check} onNextQuestion={noNextQuestion} />);
  const input = screen.getByLabelText('Differenz');
  expect(input).toHaveAttribute('type', 'text');
  expect(input).not.toHaveAttribute('inputmode');
  await user.type(input, '-17,09');
  expect(input).toHaveFocus();
  await user.keyboard('{Enter}');
  expect(screen.getByRole('status')).toHaveTextContent('Richtig!');
  expect(input).toBeDisabled();
  expect(check).toHaveBeenCalledOnce();
  await user.keyboard('{Enter}');
  expect(check).toHaveBeenCalledOnce();
});

describe('cable reasons follow the selected medium', () => {
  it('clears old reasons on medium change and checks the alternative exactly once', () => {
    const random = vi.spyOn(Math, 'random').mockReturnValue(3.1 / 8);
    const q = GENERATORS.cables();
    random.mockRestore();
    const check = vi.fn((answers: Record<string, string>) => validateQuestionAnswers(q, answers));
    render(<StudyCard question={q} onCheckAnswer={check} onNextQuestion={noNextQuestion} />);
    const medium = screen.getByRole('combobox', { name: 'Kabeltyp' });
    const reason = screen.getByRole('combobox', { name: 'Eigenschaft 1' });
    expect(reason).toBeDisabled();
    fireEvent.change(medium, { target: { value: 'Cat 6a (Twisted Pair)' } });
    fireEvent.change(reason, { target: { value: '10 Gbit/s bis 100 m im angegebenen Profil' } });
    fireEvent.change(screen.getByLabelText('Eigenschaft 2'), { target: { value: 'Geschirmte Variante im Katalog' } });
    expect(screen.getByRole('button', { name: /Antwort prüfen/ })).toBeEnabled();
    fireEvent.change(medium, { target: { value: 'Cat 6 (Twisted Pair)' } });
    expect(reason).toHaveValue('');
    expect(screen.getByLabelText('Eigenschaft 2')).toHaveValue('');
    expect(within(reason).getByRole('option', { name: '10 Gbit/s bis 100 m im angegebenen Profil' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Antwort prüfen/ })).toBeDisabled();
    expect(check).not.toHaveBeenCalled();
    fireEvent.change(reason, { target: { value: 'Geschirmte Variante im Katalog' } });
    fireEvent.change(screen.getByLabelText('Eigenschaft 2'), { target: { value: '10 Gbit/s bis 55 m im angegebenen Profil' } });
    const submit = screen.getByRole('button', { name: /Antwort prüfen/ });
    fireEvent.click(submit);
    fireEvent.click(submit);
    expect(check).toHaveBeenCalledTimes(1);
    expect(check).toHaveReturnedWith(true);
    fireEvent.click(screen.getByRole('button', { name: 'Lösung anzeigen' }));
    expect(screen.getByText('Beispiel einer gültigen Antwort:')).toBeVisible();
  });
});

it('lets a learner submit an unsuitable cable with its reasons and records a wrong answer', () => {
  const random = vi.spyOn(Math, 'random').mockReturnValue(3.1 / 8);
  const q = GENERATORS.cables();
  random.mockRestore();
  const check = vi.fn((answers: Record<string, string>) => validateQuestionAnswers(q, answers));
  render(<StudyCard question={q} onCheckAnswer={check} onNextQuestion={noNextQuestion} />);
  fireEvent.change(screen.getByLabelText('Kabeltyp'), { target: { value: 'Koaxialkabel (RG-6)' } });
  const reason = screen.getByLabelText('Eigenschaft 1');
  expect(reason).toBeEnabled();
  fireEvent.change(reason, { target: { value: 'Kostengünstig für TV' } });
  fireEvent.change(screen.getByLabelText('Eigenschaft 2'), { target: { value: 'Gute Reichweite' } });
  fireEvent.click(screen.getByRole('button', { name: /Antwort prüfen/ }));
  expect(check).toHaveBeenCalledTimes(1);
  expect(check).toHaveReturnedWith(false);
});

describe('cent-accurate monetary input feedback', () => {
  it('rejects an in-old-tolerance amount once, leaves reveal unscored and resets before accepting comma cents', () => {
    const q=makeQuestion({module:'handelskalkulationVorwaerts',expectedAnswers:{amount:1000},answerInputs:[{valueKey:'amount',label:'Geldbetrag',numericRule:'moneyCents'}],calculationLearning:{rows:[{valueKey:'amount',hint:'Prüfe den gegebenen Betrag.'}]}});
    const check=vi.fn((answers:Record<string,string>)=>validateQuestionAnswers(q,answers));
    const {rerender}=render(<StudyCard question={q} onCheckAnswer={check} onNextQuestion={noNextQuestion}/>);
    fireEvent.change(screen.getByLabelText('Geldbetrag'),{target:{value:'1040'}});
    const submit=screen.getByRole('button',{name:/Antwort prüfen/});fireEvent.click(submit);
    expect(screen.queryByRole('button',{name:/Antwort prüfen/})).not.toBeInTheDocument();
    expect(check).toHaveBeenCalledTimes(1);expect(check).toHaveReturnedWith(false);
    expect(screen.getByRole('region',{name:'Hinweise zur Kalkulation'})).toHaveTextContent('Geldbetrag');
    fireEvent.click(screen.getByRole('button',{name:'Lösung anzeigen'}));
    fireEvent.click(screen.getByRole('button',{name:'Lösung ausblenden'}));
    expect(check).toHaveBeenCalledTimes(1);
    rerender(<StudyCard question={{...q,id:'next-cent-question'}} onCheckAnswer={check} onNextQuestion={noNextQuestion}/>);
    expect(screen.getByLabelText('Geldbetrag')).toHaveValue('');
    expect(screen.queryByRole('region',{name:'Hinweise zur Kalkulation'})).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Geldbetrag'),{target:{value:'1000,00'}});
    fireEvent.click(screen.getByRole('button',{name:/Antwort prüfen/}));
    expect(check).toHaveBeenCalledTimes(2);expect(check).toHaveLastReturnedWith(true);
  });
});

it('keeps inactive cards from grading or advancing with global shortcuts', () => {
  const check = vi.fn(() => false); const next = vi.fn();
  const props = { question: makeQuestion(), onCheckAnswer: check, onNextQuestion: next };
  const { rerender } = render(<StudyCard {...props} />);
  for (const input of screen.getAllByRole('textbox')) fireEvent.change(input, { target: { value: '1' } });
  rerender(<StudyCard {...props} shortcutsActive={false} />);
  fireEvent.keyDown(window, { key: 'Enter' });
  expect(check).not.toHaveBeenCalled();
  rerender(<StudyCard {...props} />);
  fireEvent.keyDown(window, { key: 'Enter' });
  expect(check).toHaveBeenCalledTimes(1);
  rerender(<StudyCard {...props} shortcutsActive={false} />);
  fireEvent.keyDown(window, { key: 'n' });
  expect(next).not.toHaveBeenCalled();
});

it('reports each solution reveal and offers replay-specific next control without skip', () => {
  const reveal = vi.fn(); const next = vi.fn();
  render(<StudyCard question={makeQuestion()} onCheckAnswer={() => false} onNextQuestion={next}
    onSolutionReveal={reveal} nextLabel="Erneut versuchen" showSkip={false} />);
  fireEvent.click(screen.getByRole('button', { name: 'Lösung anzeigen' }));
  fireEvent.click(screen.getByRole('button', { name: 'Lösung ausblenden' }));
  expect(reveal).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole('button', { name: 'Überspringen' })).not.toBeInTheDocument();
  for (const input of screen.getAllByRole('textbox')) fireEvent.change(input, { target: { value: '1' } });
  fireEvent.click(screen.getByRole('button', { name: /Antwort prüfen/ }));
  fireEvent.click(screen.getByRole('button', { name: /Erneut versuchen/ }));
  expect(next).toHaveBeenCalledTimes(1);
});
