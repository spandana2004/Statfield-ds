import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
  HelpCircle,
  Layers,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { CHAPTER_MAP, getFlashcardsByTopic, getQuestionsByTopic, TOPICS } from '../data/curriculum';
import type { MasteryStatus, Topic, TopicProgressRecord } from '../types/study';
import { MathFormula } from './MathText';
import { TopicVisualizer } from './visualizers/TopicVisualizer';

interface TopicReaderViewProps {
  topic: Topic;
  progress: TopicProgressRecord | undefined;
  onBack: () => void;
  onNavigateTopic: (topicId: string) => void;
  onUpdateProgress: (
    topicId: string,
    patch: Partial<{
      status: MasteryStatus;
      bookmarked: boolean;
      readComplete: boolean;
      notes: string;
    }>
  ) => void;
  onPracticeFlashcards: (topicId: string) => void;
  onQuizTopic: (topicId: string) => void;
}

export function TopicReaderView({
  topic,
  progress,
  onBack,
  onNavigateTopic,
  onUpdateProgress,
  onPracticeFlashcards,
  onQuizTopic,
}: TopicReaderViewProps) {
  const chapter = CHAPTER_MAP[topic.chapterId];
  const topicIndex = TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = topicIndex > 0 ? TOPICS[topicIndex - 1] : null;
  const nextTopic = topicIndex < TOPICS.length - 1 ? TOPICS[topicIndex + 1] : null;

  const cardsCount = getFlashcardsByTopic(topic.id).length;
  const quizCount = getQuestionsByTopic(topic.id).length;

  const status: MasteryStatus = progress?.status ?? 'not_started';
  const [notesDraft, setNotesDraft] = useState(progress?.notes ?? '');
  const [savedNotice, setSavedNotice] = useState(false);
  const [openQA, setOpenQA] = useState<number | null>(0);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  useEffect(() => {
    setNotesDraft(progress?.notes ?? '');
    setOpenQA(0);
    setSavedNotice(false);
  }, [topic.id, progress?.notes]);

  const saveNotes = () => {
    if (notesDraft === (progress?.notes ?? '')) return;
    onUpdateProgress(topic.id, { notes: notesDraft });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  const copyCode = async (snippet: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedIdx(idx);
      window.setTimeout(() => setCopiedIdx(null), 1500);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Top Breadcrumb + Quick Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4b5563] dark:text-[#94a3b8] hover:text-[#111827] dark:hover:text-[#f8fafc] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to topics
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onUpdateProgress(topic.id, { bookmarked: !progress?.bookmarked })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#d1d7e0] dark:border-[#2a3950] bg-white dark:bg-[#111827] text-[#374151] dark:text-[#cbd5e1] hover:bg-[#f1f4f8] dark:hover:bg-[#1a263b] transition-colors whitespace-nowrap"
          >
            <Bookmark
              className={`w-3.5 h-3.5 ${
                progress?.bookmarked ? 'fill-[#0369a1] text-[#0369a1] dark:fill-[#38bdf8] dark:text-[#38bdf8]' : ''
              }`}
            />
            {progress?.bookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>

          <button
            type="button"
            onClick={() =>
              onUpdateProgress(topic.id, {
                readComplete: !progress?.readComplete,
                status: !progress?.readComplete && status === 'not_started' ? 'reviewing' : status,
              })
            }
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
              progress?.readComplete
                ? 'border-[#047857]/30 bg-[#ecfdf5] dark:bg-[#064e3b]/30 text-[#047857] dark:text-[#34d399]'
                : 'border-[#d1d7e0] dark:border-[#2a3950] bg-white dark:bg-[#111827] text-[#374151] dark:text-[#cbd5e1] hover:bg-[#f1f4f8] dark:hover:bg-[#1a263b]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {progress?.readComplete ? 'Read' : 'Mark read'}
          </button>
        </div>
      </div>

      {/* Article Header */}
      <header className="pb-8 border-b border-[#e2e6ec] dark:border-[#1f2d42] mb-10">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#596273] dark:text-[#94a3b8] mb-3">
          <span>
            {chapter.number}. {chapter.title}
          </span>
          <span aria-hidden="true">·</span>
          <span>{topic.difficulty}</span>
          <span aria-hidden="true">·</span>
          <span>{topic.interviewWeight} priority</span>
          <span aria-hidden="true">·</span>
          <span>{topic.readMinutes} min read</span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827] dark:text-[#f8fafc] leading-tight text-balance mb-4">
          {topic.title}
        </h1>

        <p className="text-base sm:text-lg leading-relaxed text-[#4b5563] dark:text-[#cbd5e1] max-w-[66ch] mb-6">
          {topic.shortSummary}
        </p>

        {/* Practice Actions Bar */}
        <div className="flex flex-wrap items-center gap-3">
          {cardsCount > 0 && (
            <button
              type="button"
              onClick={() => onPracticeFlashcards(topic.id)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-[#0369a1] text-white hover:bg-[#075985] dark:bg-[#0ea5e9] dark:text-[#0b1120] dark:hover:bg-[#38bdf8] transition-colors whitespace-nowrap"
            >
              <Layers className="w-3.5 h-3.5" />
              Practice {cardsCount} flashcards
            </button>
          )}
          {quizCount > 0 && (
            <button
              type="button"
              onClick={() => onQuizTopic(topic.id)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-[#d1d7e0] dark:border-[#2a3950] bg-white dark:bg-[#111827] text-[#111827] dark:text-[#f1f5f9] hover:bg-[#f1f4f8] dark:hover:bg-[#1a263b] transition-colors whitespace-nowrap"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Quiz this topic ({quizCount})
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <article className="space-y-10">
        {/* Plain-English Overview first so readers grasp intuition before math */}
        <section className="space-y-6">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#111827] dark:text-[#f8fafc] tracking-tight">
              The big idea in plain English
            </h2>
            <p className="text-[15.5px] leading-[1.78] text-[#273142] dark:text-[#dbe3ee] max-w-[70ch]">
              {topic.plainEnglishIntro}
            </p>
          </div>

          {/* Everyday Analogy + Worked Example */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            <div className="rounded-xl bg-[#f1f5f9] dark:bg-[#111d30] border border-[#dce3ec] dark:border-[#1f3048] p-5 space-y-2">
              <div className="text-xs font-semibold text-[#0369a1] dark:text-[#38bdf8]">
                Everyday analogy · {topic.realWorldAnalogy.title}
              </div>
              <p className="text-sm leading-[1.68] text-[#334155] dark:text-[#cbd5e1]">
                {topic.realWorldAnalogy.body}
              </p>
            </div>

            <div className="rounded-xl bg-white dark:bg-[#111827] border border-[#e2e6ec] dark:border-[#1f2d42] p-5 space-y-2.5">
              <div className="text-xs font-semibold text-[#047857] dark:text-[#34d399]">
                Worked example
              </div>
              <p className="text-xs font-medium text-[#111827] dark:text-[#f1f5f9]">
                {topic.workedExample.scenario}
              </p>
              <ol className="space-y-1.5 pl-4 list-decimal text-xs leading-relaxed text-[#4b5563] dark:text-[#cbd5e1]">
                {topic.workedExample.walkthrough.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
          </div>

          {/* Key Takeaway surface */}
          <div className="rounded-xl bg-[#eef4f9] dark:bg-[#112035] border border-[#cfe0f0] dark:border-[#1e3552] p-5">
            <div className="text-xs font-semibold text-[#0369a1] dark:text-[#38bdf8] mb-1">
              Key interview takeaway
            </div>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#1e293b] dark:text-[#e2e8f0]">
              {topic.keyTakeaway}
            </p>
          </div>
        </section>

        {/* Detailed Technical Sections */}
        {topic.sections.map((section, sIdx) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#111827] dark:text-[#f8fafc] tracking-tight">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, i) => (
              <p key={i} className="text-[15px] leading-[1.72] text-[#374151] dark:text-[#cbd5e1] max-w-[70ch]">
                {p}
              </p>
            ))}

            {section.formula && (
              <figure className="my-5 rounded-xl bg-white dark:bg-[#111827] border border-[#e2e6ec] dark:border-[#1f2d42] px-5 py-5 overflow-x-auto">
                <MathFormula latex={section.formula.latex} display />
                <figcaption className="text-xs text-[#596273] dark:text-[#94a3b8] text-center mt-2">
                  {section.formula.caption}
                </figcaption>
              </figure>
            )}

            {section.bullets && (
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#0369a1] dark:marker:text-[#38bdf8] text-[15px] leading-[1.68] text-[#374151] dark:text-[#cbd5e1] max-w-[70ch]">
                {section.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            )}

            {section.code && (
              <div className="my-5 rounded-xl overflow-hidden border border-[#243248] bg-[#0f172a] text-[#e2e8f0]">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#1e293b] text-xs text-[#94a3b8]">
                  <span>{section.code.label}</span>
                  <button
                    type="button"
                    onClick={() => copyCode(section.code!.snippet, sIdx)}
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    {copiedIdx === sIdx ? <Check className="w-3.5 h-3.5 text-[#34d399]" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedIdx === sIdx ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <pre className="p-4 text-[13px] leading-relaxed font-mono overflow-x-auto">
                  <code>{section.code.snippet}</code>
                </pre>
              </div>
            )}
          </section>
        ))}

        {/* Embedded Interactive Visualizer */}
        {topic.visualizerId && (
          <section className="pt-2">
            <TopicVisualizer visualizerId={topic.visualizerId} />
          </section>
        )}

        {/* Comparison Table */}
        {topic.comparison && (
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#111827] dark:text-[#f8fafc] tracking-tight">
              {topic.comparison.title}
            </h2>
            <div className="rounded-xl border border-[#e2e6ec] dark:border-[#1f2d42] bg-white dark:bg-[#111827] overflow-x-auto">
              <table className="w-full text-sm border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-[#e2e6ec] dark:border-[#1f2d42] bg-[#f8fafc] dark:bg-[#151f33]">
                    {topic.comparison.headers.map((h) => (
                      <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-[#374151] dark:text-[#cbd5e1]">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e6ec] dark:divide-[#1f2d42]">
                  {topic.comparison.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3 text-[13px] leading-relaxed ${
                            cIdx === 0
                              ? 'font-medium text-[#111827] dark:text-[#f8fafc]'
                              : 'text-[#4b5563] dark:text-[#94a3b8]'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Common Interview Traps */}
        <section className="rounded-xl border border-[#f5d0d7] dark:border-[#5f2232] bg-[#fff5f6] dark:bg-[#231219] p-6 space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#9f1239] dark:text-[#fda4af]">
            Common interview traps
          </h2>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-relaxed text-[#4c1d28] dark:text-[#fecdd3]">
            {topic.interviewTraps.map((trap, i) => (
              <li key={i}>{trap}</li>
            ))}
          </ul>
        </section>

        {/* Rapid-Fire Q&A Accordion */}
        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#111827] dark:text-[#f8fafc] tracking-tight">
            Rapid-fire interview Q&amp;A
          </h2>
          <div className="rounded-xl border border-[#e2e6ec] dark:border-[#1f2d42] bg-white dark:bg-[#111827] divide-y divide-[#e2e6ec] dark:divide-[#1f2d42] overflow-hidden">
            {topic.rapidFireQA.map((item, idx) => {
              const isOpen = openQA === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => setOpenQA(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#f6f8fb] dark:hover:bg-[#151f33] transition-colors"
                  >
                    <span className="text-sm font-semibold text-[#111827] dark:text-[#f8fafc]">{item.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#596273] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-[#374151] dark:text-[#cbd5e1]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Crisp Web Reading Links & Sources */}
        <section className="pt-6 border-t border-[#e2e6ec] dark:border-[#1f2d42] space-y-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#111827] dark:text-[#f8fafc]">
              Crisp web guides &amp; further reading
            </h2>
            <p className="text-xs text-[#596273] dark:text-[#94a3b8] mt-1">
              Trusted external articles, interactive visuals, and official documentation worth bookmarking.
            </p>
          </div>
          <div className="rounded-xl border border-[#e2e6ec] dark:border-[#1f2d42] bg-white dark:bg-[#111827] divide-y divide-[#e2e6ec] dark:divide-[#1f2d42] overflow-hidden">
            {topic.sources.map((src, i) => (
              <div key={i} className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5 min-w-0">
                  {src.url ? (
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369a1] dark:text-[#38bdf8] hover:underline underline-offset-4"
                    >
                      <span>{src.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  ) : (
                    <div className="text-sm font-semibold text-[#111827] dark:text-[#f8fafc]">{src.label}</div>
                  )}
                  {(src.author || src.note) && (
                    <p className="text-xs text-[#596273] dark:text-[#94a3b8]">
                      {src.author && <span>{src.author}</span>}
                      {src.author && src.note && <span aria-hidden="true" className="mx-1.5">·</span>}
                      {src.note && <span>{src.note}</span>}
                    </p>
                  )}
                </div>
                {src.url && (
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#4b5563] dark:text-[#cbd5e1] hover:text-[#0369a1] dark:hover:text-[#38bdf8] whitespace-nowrap shrink-0"
                  >
                    Open guide
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Mastery Control + Personal Notes */}
        <section className="pt-8 border-t border-[#e2e6ec] dark:border-[#1f2d42] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#111827] dark:text-[#f8fafc]">
                Your mastery status
              </h3>
              <p className="text-xs text-[#596273] dark:text-[#94a3b8]">
                Track your confidence as you revise this topic.
              </p>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#e9edf2] dark:bg-[#162033]">
              {([
                ['not_started', 'Not started'],
                ['reviewing', 'Reviewing'],
                ['mastered', 'Mastered'],
              ] as const).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => onUpdateProgress(topic.id, { status: val })}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    status === val
                      ? 'bg-white dark:bg-[#0b1120] text-[#111827] dark:text-[#f8fafc] shadow-xs'
                      : 'text-[#4b5563] dark:text-[#94a3b8]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="topic-notes" className="text-sm font-medium text-[#111827] dark:text-[#f8fafc]">
                Personal study notes
              </label>
              <span className="text-xs text-[#047857] dark:text-[#34d399]">
                {savedNotice ? 'Saved' : `${notesDraft.length} / 4000`}
              </span>
            </div>
            <textarea
              id="topic-notes"
              rows={4}
              maxLength={4000}
              value={notesDraft}
              onChange={(e) => setNotesDraft(e.target.value)}
              onBlur={saveNotes}
              placeholder="Write your own analogies, formulas, or follow-up questions to remember..."
              className="w-full rounded-xl border border-[#d1d7e0] dark:border-[#2a3950] bg-white dark:bg-[#111827] p-4 text-sm leading-relaxed text-[#111827] dark:text-[#f1f5f9] placeholder:text-[#6b7280] focus:outline-none focus:ring-2 focus:ring-[#0369a1]/40"
            />
            <div className="flex justify-end">
              <button
                type="button"
                onClick={saveNotes}
                className="px-4 py-1.5 text-xs font-medium rounded-lg border border-[#d1d7e0] dark:border-[#2a3950] bg-white dark:bg-[#111827] text-[#111827] dark:text-[#f1f5f9] hover:bg-[#f1f4f8] dark:hover:bg-[#1a263b] transition-colors"
              >
                Save notes
              </button>
            </div>
          </div>
        </section>

        {/* Previous / Next Navigation */}
        <nav className="pt-6 border-t border-[#e2e6ec] dark:border-[#1f2d42] grid grid-cols-1 sm:grid-cols-2 gap-4">
          {prevTopic ? (
            <button
              type="button"
              onClick={() => onNavigateTopic(prevTopic.id)}
              className="p-4 rounded-xl border border-[#e2e6ec] dark:border-[#1f2d42] bg-white dark:bg-[#111827] text-left hover:border-[#0369a1]/50 transition-colors"
            >
              <div className="text-xs text-[#596273] dark:text-[#94a3b8] mb-1 inline-flex items-center gap-1">
                <ArrowLeft className="w-3 h-3" /> Previous topic
              </div>
              <div className="text-sm font-semibold text-[#111827] dark:text-[#f8fafc]">{prevTopic.title}</div>
            </button>
          ) : (
            <div />
          )}
          {nextTopic && (
            <button
              type="button"
              onClick={() => onNavigateTopic(nextTopic.id)}
              className="p-4 rounded-xl border border-[#e2e6ec] dark:border-[#1f2d42] bg-white dark:bg-[#111827] text-right hover:border-[#0369a1]/50 transition-colors"
            >
              <div className="text-xs text-[#596273] dark:text-[#94a3b8] mb-1 inline-flex items-center gap-1 justify-end">
                Next topic <ArrowRight className="w-3 h-3" />
              </div>
              <div className="text-sm font-semibold text-[#111827] dark:text-[#f8fafc]">{nextTopic.title}</div>
            </button>
          )}
        </nav>
      </article>
    </div>
  );
}
