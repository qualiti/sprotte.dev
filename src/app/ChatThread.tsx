'use client';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { ArrowUp, RotateCcw, Send } from 'lucide-react';
import { useChatDictionary, type ChatDictionary } from '@/i18n/chat';
import { mailto, profile } from './content';
import { Avatar } from './Avatar';

type Stage = 'topic' | 'message' | 'name' | 'email' | 'review' | 'sent';

type Line = { text: string; summary?: boolean };
type Message = Line & { id: number; from: 'tony' | 'you' };

type Answers = {
  topic: string;
  message: string;
  name: string;
  email: string;
};

const emptyAnswers: Answers = { topic: '', message: '', name: '', email: '' };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const asLines = (texts: string[]): Line[] => texts.map((text) => ({ text }));

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function buildMailto(a: Answers, t: ChatDictionary['mail']) {
  const body = [
    t.greeting,
    '',
    t.topic(a.topic),
    '',
    a.message || t.noDetails,
    '',
    t.signOff,
    a.name,
    a.email,
  ].join('\n');
  return mailto(t.subject(a.topic), body);
}

function summaryOf(a: Answers, t: ChatDictionary['thread']['summary']) {
  return [
    `${t.what}: ${a.topic}`,
    a.message ? `${t.note}: ${a.message}` : '',
    `${t.from}: ${a.name}, ${a.email}`,
  ]
    .filter(Boolean)
    .join('\n');
}

/**
 * A scripted conversation that collects a project inquiry and ends in a prefilled email.
 * No AI involved: Tony's lines are fixed, the visitor answers with chips and short inputs.
 */
export function ChatThread({
  start = true,
  topic,
  onEnd,
  className = '',
}: {
  /** The conversation begins once this turns true (e.g. when the inline chat scrolls into view). */
  start?: boolean;
  /** Already picked on the page: the conversation skips the first question. Read on mount only. */
  topic?: string;
  /** The conversation was sent or restarted, so it is no longer about `topic`. */
  onEnd?: () => void;
  className?: string;
}) {
  const uid = useId();
  const dict = useChatDictionary();
  const t = dict.thread;
  const [messages, setMessages] = useState<Message[]>(() =>
    topic
      ? [
          { id: 1, from: 'tony', text: t.greeting[0] },
          { id: 2, from: 'you', text: topic },
        ]
      : [],
  );
  // Tony's lines waiting to be "typed"; delivery only runs once `start` is true.
  const [queue, setQueue] = useState<Line[]>(() => asLines(topic ? [t.askMessage] : t.greeting));
  const [stage, setStage] = useState<Stage>(topic ? 'message' : 'topic');
  const [answers, setAnswers] = useState<Answers>({ ...emptyAnswers, topic: topic ?? '' });
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');

  const idRef = useRef(messages.length);
  const interactedRef = useRef(Boolean(topic));
  const listRef = useRef<HTMLDivElement>(null);
  const inputAreaRef = useRef<HTMLDivElement>(null);

  const typing = start && queue.length > 0;

  // Deliver Tony's queued lines one by one, with a short "typing" pause.
  useEffect(() => {
    if (!start || queue.length === 0) return;
    const [next, ...rest] = queue;
    const delay = prefersReducedMotion() ? 0 : Math.min(1300, 450 + next.text.length * 14);
    const t = setTimeout(() => {
      const id = ++idRef.current;
      setMessages((m) => [...m, { ...next, id, from: 'tony' }]);
      setQueue(rest);
    }, delay);
    return () => clearTimeout(t);
  }, [start, queue]);

  // Keep the newest message in view.
  useEffect(() => {
    const list = listRef.current;
    if (list) {
      list.scrollTo({
        top: list.scrollHeight,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    }
  }, [messages, typing]);

  // After the visitor answered, move focus to the next control so keyboard users can keep going.
  useEffect(() => {
    if (typing || !interactedRef.current) return;
    const target = inputAreaRef.current?.querySelector<HTMLElement>('input, textarea, button, a');
    target?.focus({ preventScroll: true });
  }, [stage, typing]);

  function reply(text: string, next: Stage, lines: Line[]) {
    interactedRef.current = true;
    const id = ++idRef.current;
    setMessages((m) => [...m, { id, from: 'you', text }]);
    setStage(next);
    setDraft('');
    setError('');
    setQueue((q) => [...q, ...lines]);
  }

  function pickTopic(picked: string) {
    setAnswers((a) => ({ ...a, topic: picked }));
    reply(picked, 'message', [{ text: t.askMessage }]);
  }

  function submitMessage(message: string) {
    setAnswers((a) => ({ ...a, message }));
    reply(message || t.noMessage, 'name', [{ text: t.askName }]);
  }

  function submitText(event: FormEvent) {
    event.preventDefault();
    const value = draft.trim();

    if (stage === 'message') {
      submitMessage(value);
    } else if (stage === 'name') {
      if (!value) return setError(t.nameError);
      setAnswers((a) => ({ ...a, name: value }));
      reply(value, 'email', [{ text: t.greetName(value) }, { text: t.askEmail }]);
    } else if (stage === 'email') {
      if (!emailPattern.test(value)) return setError(t.emailError);
      const final = { ...answers, email: value };
      setAnswers(final);
      reply(value, 'review', [
        { text: t.review },
        { text: summaryOf(final, t.summary), summary: true },
      ]);
    }
  }

  function markSent() {
    onEnd?.();
    reply(t.send, 'sent', asLines(t.sent));
  }

  function restart() {
    onEnd?.();
    interactedRef.current = true;
    setMessages([]);
    setAnswers(emptyAnswers);
    setStage('topic');
    setDraft('');
    setError('');
    setQueue([{ text: t.restart }]);
  }

  return (
    <div className={`flex min-h-0 flex-col ${className}`}>
      <div
        ref={listRef}
        aria-live="polite"
        aria-relevant="additions"
        className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto px-4 py-5 sm:px-5"
      >
        {messages.map((m) => (
          <div
            key={m.id}
            className={`au-msg flex items-end gap-2 ${m.from === 'you' ? 'justify-end' : ''}`}
          >
            {m.from === 'tony' && <Avatar size={26} className="mb-0.5" />}
            <p
              className={
                m.from === 'you'
                  ? 'max-w-[80%] rounded-2xl rounded-br-md bg-(--au-blue-deep) px-3.5 py-2 text-[0.94rem] leading-snug text-white'
                  : m.summary
                    ? 'max-w-[85%] rounded-2xl rounded-bl-md border border-(--au-line) bg-(--au-soft) px-3.5 py-3 text-[0.9rem] leading-relaxed whitespace-pre-line text-(--au-ink)'
                    : 'max-w-[80%] rounded-2xl rounded-bl-md bg-[#eef2f7] px-3.5 py-2 text-[0.94rem] leading-snug text-(--au-ink)'
              }
            >
              <span className="sr-only">{m.from === 'tony' ? t.speakerTony : t.speakerYou}</span>
              {m.text}
            </p>
          </div>
        ))}

        {typing && (
          <div className="flex items-end gap-2">
            <Avatar size={26} className="mb-0.5" />
            <span className="au-typing inline-flex items-center gap-1 rounded-2xl rounded-bl-md bg-[#eef2f7] px-3.5 py-3">
              <span />
              <span />
              <span />
              <span className="sr-only">{t.typing}</span>
            </span>
          </div>
        )}
      </div>

      <div
        ref={inputAreaRef}
        // Inert (not just faded) so keyboard users can't answer before the question appears.
        inert={typing || messages.length === 0}
        className={`border-t border-(--au-line) px-4 py-3.5 transition-opacity sm:px-5 ${
          typing || messages.length === 0 ? 'opacity-40' : ''
        }`}
        aria-busy={typing}
      >
        {stage === 'topic' && (
          <Chips
            label={t.topicLabel}
            options={[...t.topics.map((topic) => topic.label), t.somethingElse]}
            onPick={pickTopic}
          />
        )}

        {(stage === 'name' || stage === 'email' || stage === 'message') && (
          <form onSubmit={submitText} noValidate>
            <div className="flex items-end gap-2">
              <label htmlFor={`${uid}-${stage}`} className="sr-only">
                {stage === 'name' ? t.nameLabel : stage === 'email' ? t.emailLabel : t.messageLabel}
              </label>
              {stage === 'message' ? (
                <textarea
                  id={`${uid}-${stage}`}
                  rows={3}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                      e.preventDefault();
                      submitMessage(draft.trim());
                    }
                  }}
                  placeholder={t.messagePlaceholder}
                  className="min-h-11 flex-1 resize-none rounded-2xl border border-(--au-line) bg-white px-3.5 py-2.5 text-[0.94rem] outline-none placeholder:text-(--au-muted)/70 focus:border-(--au-blue)"
                />
              ) : (
                <input
                  id={`${uid}-${stage}`}
                  type={stage === 'email' ? 'email' : 'text'}
                  autoComplete={stage === 'email' ? 'email' : 'name'}
                  value={draft}
                  onChange={(e) => {
                    setDraft(e.target.value);
                    setError('');
                  }}
                  placeholder={stage === 'email' ? t.emailPlaceholder : t.namePlaceholder}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? `${uid}-${stage}-error` : undefined}
                  className="h-11 flex-1 rounded-full border border-(--au-line) bg-white px-4 text-[0.94rem] outline-none placeholder:text-(--au-muted)/70 focus:border-(--au-blue)"
                />
              )}
              <button
                type="submit"
                aria-label={t.submit}
                className="grid size-11 shrink-0 place-items-center rounded-full bg-(--au-blue-deep) text-white transition hover:bg-(--au-blue-darkest)"
              >
                <ArrowUp className="size-4.5" />
              </button>
            </div>
            <div className="mt-2 flex min-h-5 items-center justify-between text-xs">
              <span id={`${uid}-${stage}-error`} className="text-[#c2410c]" role="alert">
                {error}
              </span>
              {stage === 'message' && (
                <button
                  type="button"
                  onClick={() => submitMessage('')}
                  className="font-medium text-(--au-muted) hover:text-(--au-ink)"
                >
                  {t.skip}
                </button>
              )}
            </div>
          </form>
        )}

        {stage === 'review' && (
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={buildMailto(answers, dict.mail)}
              onClick={markSent}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-(--au-blue-deep) px-5 text-sm font-semibold text-white transition hover:bg-(--au-blue-darkest)"
            >
              {t.send} <Send className="size-4" />
            </a>
            <button
              type="button"
              onClick={restart}
              className="inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-sm font-medium text-(--au-muted) hover:text-(--au-ink)"
            >
              <RotateCcw className="size-3.5" /> {t.startOver}
            </button>
          </div>
        )}

        {stage === 'sent' && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-(--au-muted)">
            <span>
              {t.nothingOpened}{' '}
              <a href={mailto()} className="font-medium text-(--au-blue)">
                {profile.email}
              </a>
            </span>
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center gap-1.5 font-medium hover:text-(--au-ink)"
            >
              <RotateCcw className="size-3.5" /> {t.newMessage}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Chips({
  label,
  options,
  onPick,
}: {
  label: string;
  options: string[];
  onPick: (value: string) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onPick(option)}
          className="rounded-full border border-(--au-blue)/30 bg-white px-3.5 py-2 text-sm font-medium text-(--au-blue-deep) transition hover:border-(--au-blue) hover:bg-(--au-blue)/5"
        >
          {option}
        </button>
      ))}
    </div>
  );
}
