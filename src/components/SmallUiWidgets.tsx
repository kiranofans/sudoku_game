import i18n, { useTranslation } from "../i18n";
import { changelog } from "@/hooks/useChangeLog";
import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { getLocalDateKey, type CompletedDailyPuzzle } from "@/lib/persistenceStorage";
import ExpandableBox from "./ExpandableBox";

export type SudokuVariantId = 'classic' | 'x-sudoku';

type SudokuVariation = {
    id: SudokuVariantId;
    titleKey: string;
    descriptionKey: string;
    href: string;
    guideTitleKey: string;
    guideDescriptionKey: string;
};

export const sudokuVariations = {
    'x-sudoku': {
        id: 'x-sudoku',
        titleKey: 'variations.xSudoku.title',
        descriptionKey: 'variations.xSudoku.description',
        href: '/sudokuVariants/',
        guideTitleKey: 'variations.xSudoku.guideTitle',
        guideDescriptionKey: 'variations.xSudoku.guideDescription',
    },
    classic: {
        id: 'classic',
        titleKey: 'variations.classic.title',
        descriptionKey: 'variations.classic.description',
        href: '/',
        guideTitleKey: 'variations.classic.guideTitle',
        guideDescriptionKey: 'variations.classic.guideDescription',
    },
} as const satisfies Record<SudokuVariantId, SudokuVariation>;

export function SudokuVariantsWidget({
    layout = 'horizontal',
    currentVariant = 'classic',
}: {
    layout?: 'horizontal' | 'sidebar';
    currentVariant?: SudokuVariantId;
}) {
    const isSidebar = layout === 'sidebar';
    const activeVariation = sudokuVariations[currentVariant];
    const availableVariations = Object.values(sudokuVariations).filter((variation) => variation.id !== currentVariant);
    const { t } = useTranslation();

    return (
        <>
            <div className={isSidebar ? 'flex w-full flex-col gap-3' : 'mt-4 flex snap-x gap-4 overflow-x-auto pb-3'}>
                {availableVariations.map((variation, index) => (
                    <article
                        key={variation.id}
                        className={`rounded-xl border border-gray-200 dark:border-gray-700 ${isSidebar ? 'w-full p-3' : 'w-[22rem] max-w-full shrink-0 snap-start p-4'
                            }`}
                    >
                        {isSidebar && index === 0 && (
                            <h2 className="mb-3 border-b border-gray-200 pb-3 text-lg font-bold text-gray-900 dark:border-gray-700 dark:text-gray-100">
                                {t("sudokuVariants.otherSudokuVariants")}
                            </h2>
                        )}
                        <svg
                            aria-label={variation.id === 'x-sudoku' ? 'A Sudoku grid with both long diagonals highlighted' : 'A classic Sudoku grid'}
                            className={`mx-auto block aspect-square w-full ${isSidebar ? 'max-w-[9rem]' : 'max-w-[12rem]'}`}
                            role="img"
                            viewBox="0 0 300 300"
                        >
                            <rect x="10" y="10" width="280" height="280" rx="8" fill="#eff6ff" />
                            {[10, 103.33, 196.66, 290].map((point) => (
                                <React.Fragment key={point}>
                                    <line x1={point} y1="10" x2={point} y2="290" stroke="#60a5fa" strokeWidth="5" />
                                    <line x1="10" y1={point} x2="290" y2={point} stroke="#60a5fa" strokeWidth="5" />
                                </React.Fragment>
                            ))}
                            {variation.id === 'x-sudoku' && (
                                <>
                                    <line x1="10" y1="10" x2="290" y2="290" stroke="#329f93" strokeWidth="7" opacity="0.8" />
                                    <line x1="290" y1="10" x2="10" y2="290" stroke="#329f93" strokeWidth="7" opacity="0.8" />
                                </>
                            )}
                            <text x="54" y="79" fontSize="48" fontWeight="700" fill="#111827">5</text>
                            <text x="139" y="171" fontSize="48" fontWeight="700" fill="#111827">7</text>
                            <text x="229" y="254" fontSize="48" fontWeight="700" fill="#111827">3</text>
                        </svg>
                        <h3 className={`mt-4 font-bold text-gray-900 dark:text-gray-100 ${isSidebar ? 'text-lg' : 'text-xl'}`}>
                            {t(activeVariation.titleKey)}
                        </h3>
                        <p className={`mt-3 leading-relaxed text-gray-600 dark:text-gray-300 ${isSidebar ? 'text-sm' : 'text-base'}`}>
                            {t(activeVariation.descriptionKey)}
                        </p>
                        <a
                            href={variation.href}
                            className={`mt-3 inline-flex items-center gap-2 font-semibold text-teal-700 hover:text-teal-800 dark:text-teal-400 dark:hover:text-teal-300 ${isSidebar ? 'text-sm' : 'text-base'}`}
                        >
                            {t("sudokuVariants.playNowBtn")}
                            <span aria-hidden="true">→</span>
                        </a>
                    </article>
                ))}
            </div>
            {isSidebar && (
                <section className="mt-4 rounded-xl border border-gray-200 p-3 text-sm text-gray-600 dark:border-gray-700 dark:text-gray-300">
                    <h2 className="mb-3 border-b border-gray-200 pb-3 text-lg font-bold text-gray-900 dark:border-gray-700 dark:text-gray-100">
                        {t(activeVariation.guideTitleKey)}{t("sudokuVariants.variantsSudokuGuide")}
                    </h2>
                    <p className="leading-relaxed mb-2">{t(activeVariation.guideDescriptionKey)}
                    </p>
                    <p className="mb-3">{t("sudokuVariants.variantsSuodkuGuideDepict2")}<b>{t("nav.quickGuide")}</b>
                        {t("sudokuVariants.variantsSuodkuGuideDepict3")}<strong>{t(activeVariation.guideTitleKey)}</strong>{t("sudokuVariants.variantsSuodkuGuideDepict4")}
                    </p>
                    <a href="/sudokuVariantsGuide/"
                        className="gap-3">
                        {t(activeVariation.guideTitleKey)}{t("sudokuVariants.xSudokuGuideLinkBtn")}<span aria-hidden="true">→</span>
                    </a>
                </section>
            )}
        </>
    );
}

/**
 * Small UI Widgets Collection
 * A grouped set of reusable UI components
 */
export const SmallUiWidgets = {
    Breadcrumb, ChangelogEntry, DailyPuzzleWidget, KnownIssuesBox, Timeline
};

export interface BreadcrumbItem {
    label: string;
    href?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
    if (items.length === 0) return null;

    return (
        <nav aria-label="Breadcrumb" className="text-sm text-gray-600 dark:text-gray-300">
            <ol className="flex flex-wrap items-center gap-2">
                {items.map((item, index) => {
                    const isCurrentPage = index === items.length - 1;
                    const content = (
                        <>
                            {item.label === 'Home' && (
                                <span aria-hidden="true" className="mr-1">⌂</span>
                            )}
                            {item.label}
                        </>
                    );

                    return (
                        <li key={`${item.label}-${index}`} className="flex items-center gap-2">
                            {index > 0 && <span aria-hidden="true">
                                <ChevronRight className="h-4 w-4 text-gray-400 dark:text-gray-500" />
                            </span>}
                            {item.href && !isCurrentPage ? (
                                <a
                                    href={item.href}
                                    className="hover:text-blue-600 hover:underline dark:hover:text-blue-400"
                                >
                                    {content}
                                </a>
                            ) : (
                                <span aria-current={isCurrentPage ? 'page' : undefined}>
                                    {content}
                                </span>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}

/* DailyPuzzle Calendar Widget */
export interface DailyPuzzleWidgetProps {
    variant?: SudokuVariantId;
    completedPuzzles?: CompletedDailyPuzzle[];
    onDateSelect?: (date: Date) => void;

    /** Local YYYY-MM-DD key computed on the server (or caller) for initial render */
    initDateKey?: string;
}

function parseLocalDateKey(dateKey: string): Date {
    const [year, month, day] = dateKey.split("-").map(Number);
    return new Date(year, (month || 1) - 1, day || 1);
}

const DATE_KEY_RE = /^\d{4}-\d{2}-\d{2}$/;
function normalizeDateKey(dateKey?: string): string | undefined {
    if (!dateKey || !DATE_KEY_RE.test(dateKey)) return undefined;
    const parsed = parseLocalDateKey(dateKey);
    return Number.isNaN(parsed.getTime()) ? undefined : dateKey;
}

export function DailyPuzzleWidget({
    variant = 'classic',
    completedPuzzles = [],
    onDateSelect,
    initDateKey,
}: DailyPuzzleWidgetProps) {
    const { t } = useTranslation();
    const validInitKey = normalizeDateKey(initDateKey);

    // Track "today" as a key so SSR and first client hydration match.
    // If initDateKey isn't provided, start undefined until mounted on the client.
    const [todayKey, setTodayKey] = useState<string | undefined>(validInitKey);

    // Keep selectedDateKey as a string (or derive from validInitKey) instead of calling new Date() in SSR.
    const [selectedDateKey, setSelectedDateKey] = useState<string | undefined>(validInitKey);

    useEffect(() => {
        const clientTodayKey = getLocalDateKey(new Date());
        setTodayKey(clientTodayKey);
        setSelectedDateKey((prev) => prev ?? clientTodayKey);
    }, []);

    // If a parent later supplies/updates initDateKey while still uninitialized, adopt it.
    useEffect(() => {
        if (!validInitKey) return;
        setTodayKey((prev) => prev ?? validInitKey);
        setSelectedDateKey((prev) => prev ?? validInitKey);
    }, [validInitKey]);

    const activeDateKey = selectedDateKey ?? validInitKey;
    const selectedDate = activeDateKey ? parseLocalDateKey(activeDateKey) : undefined;

    const weekDates = selectedDate
        ? (() => {
            const weekStart = new Date(selectedDate);
            weekStart.setDate(selectedDate.getDate() - ((selectedDate.getDay() + 6) % 7));
            return Array.from({ length: 7 }, (_, index) => {
                const date = new Date(weekStart);
                date.setDate(weekStart.getDate() + index);
                return date;
            });
        })()
        : [];

    // const today = new Date();
    // const todayKey = getLocalDateKey(today);
    // const selectedDateKey = getLocalDateKey(selectedDate);
    // const weekStart = new Date(selectedDate);
    // weekStart.setDate(selectedDate.getDate() - ((selectedDate.getDay() + 6) % 7));
    // const weekDates = Array.from({ length: 7 }, (_, index) => {
    //     const date = new Date(weekStart);
    //     date.setDate(weekStart.getDate() + index);
    //     return date;
    // });
    const completedPuzzlesByDate = new Map(
        completedPuzzles
            .filter((puzzle) => puzzle.variant === variant)
            .map((puzzle) => [puzzle.date, puzzle] as const)
    );
    const weekdays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

    const locale = i18n.language || 'en';
    //Use the browsers system timezoneand date time translation; no need to specific timezone unless needed
    const weekdayLabels = Array.from({ length: 7 }, (_, i) =>
        new Intl.DateTimeFormat(i18n.language, { weekday: 'short', })
            .format(new Date(Date.UTC(2024, 0, 1 + i))).toLocaleUpperCase(i18n.language) // Jan 1, 2024 is a Monday
    );

    //
    const monthLabel = selectedDate
        ? selectedDate.toLocaleDateString(locale, { month: 'long', year: 'numeric' })
        : '';
    const shortMonthLabel = selectedDate
        ? selectedDate.toLocaleDateString(locale, { month: 'short', year: 'numeric' })
        : '';

    function selectDate(date: Date) {
        const nextDate = new Date(date);
        setSelectedDateKey(getLocalDateKey(nextDate));
        onDateSelect?.(nextDate);
    }

    function changeWeek(offset: number) {
        if (!selectedDate) return;
        const nextDate = new Date(selectedDate);
        nextDate.setDate(selectedDate.getDate() + offset * 7);
        selectDate(nextDate);
    }

    return (
        <section
            aria-label="Daily puzzle selector"
            className="rounded-2xl bg-[#eef2ff] p-4 text-gray-900 dark:bg-slate-800 dark:text-gray-100"
        >
            <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-start text-xl font-semibold">{t('calendar.dailyPlay')}</h2>
                    <p className="mt-1 text-base text-gray-600 dark:text-gray-300">
                        {t('calendar.choosePuzzle')}
                    </p>
                </div>
                <div className="flex items-center gap-1">
                    <button
                        type="button"
                        aria-label="Previous week"
                        onClick={() => changeWeek(-1)}
                        className="inline-flex h-8 w-8 items-center justify-center !rounded-full !border-0 !bg-transparent !p-0 !text-gray-600 hover:!bg-white/70 dark:!text-gray-300 dark:hover:!bg-slate-700"
                    >
                        <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                    </button>
                    <h3 aria-label={monthLabel} className="min-w-[8rem] text-center text-xl font-semibold sm:min-w-[10rem]">
                        <span className="daily-puzzle-month-short">{shortMonthLabel}</span>
                        <span className="daily-puzzle-month-full">{monthLabel}</span>
                    </h3>
                    <button
                        type="button"
                        aria-label="Next week"
                        onClick={() => changeWeek(1)}
                        className="inline-flex h-8 w-8 items-center justify-center !rounded-full !border-0 !bg-transparent !p-0 !text-gray-600 hover:!bg-white/70 dark:!text-gray-300 dark:hover:!bg-slate-700"
                    >
                        <ChevronRight aria-hidden="true" className="h-5 w-5" />
                    </button>
                </div>
            </header>
            <div className="flex snap-x snap-mandatory gap-1.5 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-2">
                {weekDates.map((date, index) => {
                    const dateKey = getLocalDateKey(date);
                    const isSelected = dateKey === selectedDateKey;
                    const isToday = todayKey !== undefined && dateKey === todayKey;
                    const isFuture = todayKey !== undefined && dateKey > todayKey;
                    const isHighlighted = isSelected || isToday;
                    const completion = isFuture ? undefined : completedPuzzlesByDate.get(dateKey);
                    const isCompleted = completion !== undefined;
                    const difficultyLabel = completion?.difficulty
                        ?.split('-')
                        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                        .join(' ');

                    return (
                        <button
                            key={dateKey}
                            type="button"
                            disabled={isFuture}
                            aria-label={`${weekdays[index]} ${date.toLocaleDateString('en-US', {
                                month: 'long',
                                day: 'numeric',
                                year: 'numeric',
                            })}${isToday ? ', today' : ''}${isCompleted ? ', completed' : ''}${difficultyLabel ? `, ${difficultyLabel} difficulty` : ''}`}
                            aria-pressed={isSelected}
                            aria-current={isToday ? 'date' : undefined}
                            onClick={() => selectDate(date)}
                            style={isHighlighted ? {
                                backgroundColor: 'var(--num-pad-bg)',
                                borderColor: 'var(--num-pad-bg)',
                            } : undefined}
                            className={`flex min-h-[6.4rem] min-w-[7rem] flex-1 shrink-0 snap-start flex-col items-center justify-center rounded-xl border px-1 py-2 transition-colors ${isHighlighted
                                ? 'border-[var(--num-pad-bg)] bg-[var(--num-pad-bg)] text-white shadow-sm'
                                : 'border-neutral-200 bg-white/80 text-[#64748b] hover:border-blue-300 dark:border-slate-600 dark:bg-slate-700 dark:text-gray-300'
                                } disabled:cursor-not-allowed disabled:opacity-50`}
                        >
                            <span className={`text-sm font-medium tracking-wide ${isHighlighted
                                ? 'text-white'
                                : 'text-[#64748b] dark:text-gray-300'
                                }`}>
                                {weekdayLabels[index]}
                            </span>
                            <span className={`mt-1 text-2xl font-semibold leading-8 ${isHighlighted ? 'text-white' : 'text-[#26364d] dark:text-gray-100'
                                }`}>
                                {date.getDate()}
                            </span>
                            <span className="mt-1 flex min-h-4 items-center justify-center gap-1">
                                {isCompleted && (
                                    <Check
                                        aria-hidden="true"
                                        className={`h-4 w-4 ${isHighlighted ? 'text-white' : 'text-gray-600 dark:text-emerald-400'
                                            }`}
                                        strokeWidth={2.5}
                                    />
                                )}
                                {isToday ? (
                                    <span className="text-xs text-white">
                                        {difficultyLabel ? `Today · ${difficultyLabel}` : 'Today'}
                                    </span>
                                ) : isCompleted && difficultyLabel ? (
                                    <span className={`text-xs ${isHighlighted ? 'text-white' : 'text-gray-600 dark:text-gray-300'}`}>
                                        {difficultyLabel}
                                    </span>
                                ) : !isCompleted ? (
                                    <span
                                        aria-hidden="true"
                                        className={`h-1 w-1 rounded-full ${isHighlighted ? 'bg-white' : 'bg-[#328fd0]'
                                            }`}
                                    />
                                ) : null}
                            </span>
                        </button>
                    );
                })}
            </div>
        </section>
    );
}

function Timeline({ children }: { children: React.ReactNode }) {
    return (
        <div className="relative border-l border-gray-300 
        dark:border-gray-700 pl-6 space-y-10">
            {children}
        </div>
    );
}

/* =========================
   TYPES
========================= */

type ChangelogEntryProps = {
    date: string;
    version: string;
    title: string;
    items: React.ReactNode[];
    color?: string;
};

/* =========================
   COMPONENT: ChangelogEntry
========================= */

function ChangelogEntry({
    date,
    version,
    title,
    items,
    color = "bg-gray-400 dark:bg-gray-300",

}: ChangelogEntryProps) {
    return (

        <div className="relative">
            {/* Dot */}
            <div
                className={`absolute -left-[20px] top-1 w-3 h-3 rounded-full ${color}`}
            />

            {/* Date */}
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                {date} • Version {version}
            </p>

            {/* Card */}
            <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-6 space-y-6">
                <div>
                    <h3 className="text-lg font-semibold dark:text-white mb-2">
                        {title}
                    </h3>

                    <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300">
                        {items.map((item, idx) => (
                            <li key={idx}>{item}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

/* =========================
   COMPONENT: UnorderedListUI
========================= */
type ListItem = {
    content: React.ReactNode;
    subItems?: ListItem[]; // Recursive definition
};

type ListUiProps = {
    items: ListItem[];
    subSectionTitle?: string;
    supplementalText?: string;
    isOrdered?: boolean;
};

export function ListUi({ items, subSectionTitle, supplementalText,
    isOrdered = false }: ListUiProps) {
    const Tag = isOrdered ? 'ol' : 'ul';
    const listStyle = isOrdered ? 'md:list-decimal' : "md:list-disc";

    return (
        <Tag className={`${listStyle} space-y-2 text-gray-700 dark:text-gray-300 text-sm`}>
            {items.map((item, idx) => (
                <li key={idx} className="mb-4">

                    {subSectionTitle && (
                        <p className="mb-1 font-bold">{subSectionTitle}</p>
                    )}

                    {supplementalText && (
                        <p className="mb-1 font-bold">{supplementalText}</p>
                    )}

                    {/* Main content */}
                    <div>{item.content}</div>

                    {/* Nested list */}
                    {item.subItems && item.subItems.length > 0 && (
                        <div className="mt-1 ml-4">
                            <ListUi items={item.subItems} />
                        </div>
                    )}
                </li>
            ))}
        </Tag>
    );
}


type KnownIssuesBoxProps = {
    items: React.ReactNode[];
    isOnHomePage?: boolean;
    defaultOpen?: boolean;
    bgColor?: string;
};

export function getLatestKnownIssues() {
    const latest = changelog.find(
        (c) => c.showKnownIssuesBox && c.knownIssues?.length
    );
    return latest?.knownIssues ?? [];
}

function KnownIssuesBox({
    items,
    isOnHomePage: initialIsOnHomePage = false,
    defaultOpen = false,
    bgColor = "bg-yellow-50 dark:bg-[rgba(245,158,11,0.06)]"
}: KnownIssuesBoxProps) {
    const { t } = useTranslation();
    const [isOnHomePage, setIsOnHomePage] = React.useState(initialIsOnHomePage);
    const [isOpen, setIsOpen] = React.useState(defaultOpen);


    React.useEffect(() => {
        setIsOnHomePage(window.location.pathname === "/" || window.location.pathname === "/sudoku_game/");
    }, []);

    if (!items.length) return null;

    const onWherePlaced = isOnHomePage ? "game-only-issues mt-auto" : "";

    return (
        /* Container div*/
        <div data-nosnippet className={`${onWherePlaced} w-full mx-auto px-2 pb-2 text-md text-gray-600 mt-4 mb-0.5 mx-2 known-issues-container`}>
            <div className=" max-w-[800px] mx-auto " style={{ width: '100%', maxWidth: '900px', textAlign: 'left', flex: '1 0 auto' }}>
                <ExpandableBox
                    title={
                        <span className="flex items-center space-around font-bold text-yellow-900 dark:text-[#fbbf24]">
                            <span className="mr-1">⚠️</span>
                            <span className="line-clamp-1">{t("knownIssueBox.boxTitle")}</span>
                        </span>
                    }
                    isOpen={isOpen}
                    onToggle={() => setIsOpen(!isOpen)}
                    bgColor={`${bgColor} border-yellow-200 dark:border-[rgba(245,158,11,0.3)]`}
                >
                    <ol className="pl-0 space-y-1 text-yellow-900 dark:text-yellow-100">
                        {items.map((item, idx) => (
                            <li key={idx}>{item}</li>
                        ))}
                        {isOnHomePage && (
                            <>
                                {/* <span className="mx-2">|</span> */}

                                <span className="my-2 text-xs line-clamp-1">
                                    {t("knownIssueBox.forMore")}{' '}
                                    <a href="/changeLog/">{t('nav.whatsNew')}</a>
                                </span>
                            </>
                        )}
                    </ol>
                </ExpandableBox>
            </div>
        </div>
    );
}

{/* Outlined Button */ }
type OutlinedButtonProps = {
    text: string;
    borderColor: string;
    bgColor?: string;
    href?: string;
}

export function OutlinedButton({
    text, borderColor, bgColor, href,
}: OutlinedButtonProps) {
    return (
        <div>
            <a href={href ?? ""}
                className={`border ${borderColor} ${bgColor} items-center rounded-sm sm:rounded-md xs:rounded-sm
                hover:border-blue-400 dark:hover:border-blue-400 dark:hover:text-blue-400 m-2 py-1 px-1.5 p-1`}>
                {text}
            </a>
        </div>
    );
}

type TipLinkCardProps = {
    label: string;
    title: string;
    description: string;
    href: string;
} & (
        | { imageSrc: string; imageAlt: string; iconText?: never }
        | { imageSrc?: never; imageAlt?: never; iconText: string }
    );

export function TipLinkCard({
    label,
    title,
    description,
    href,
    imageSrc,
    imageAlt,
    iconText,
}: TipLinkCardProps) {
    return (
        <a
            href={href}
            aria-label={`${label}: ${title}`}
            className="group block h-fit max-w-[640px] rounded-xl border border-gray-200 bg-white/70 p-3
            text-gray-700 transition-colors hover:border-teal-500 hover:text-teal-700 focus-visible:outline 
            focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:border-gray-700 
            dark:bg-gray-800/70 dark:text-gray-200 dark:hover:border-teal-400 dark:hover:text-teal-300 dark:focus-visible:outline-teal-400"
        >
            {imageSrc ? (
                <img
                    src={imageSrc}
                    alt={imageAlt}
                    width="640"
                    height="360"
                    loading="lazy"
                    className="mb-4 aspect-[16/9] w-full max-w-[620px] rounded-lg object-cover"
                />
            ) : (
                <span
                    aria-hidden="true"
                    className="mb-3 flex aspect-[2/1] w-full items-center justify-center rounded-lg 
                    bg-teal-50 text-xl font-bold text-teal-700 dark:bg-teal-950/40 dark:text-teal-300"
                >
                    {iconText}
                </span>
            )}
            <span className="text-xs font-semibold text-teal-700 dark:text-teal-400">{label}</span>
            <span className="mt-1 flex items-center justify-between gap-2 text-base font-semibold">
                {title}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </span>
            <span className="mt-2 line-clamp-4 block text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                {description}
            </span>
        </a>
    );
}

/* In Page Blue Tag UI for Guide*/
interface InPageTagProps {
    title: string;
    subText?: string;
    icon?: string;
}
export function LabelBadge({ title, subText, icon }: InPageTagProps) {
    return (
        <div className="pt-4">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 
            bg-blue-50 px-3 py-1 text-xs font-semibold tracking-wide text-blue-700 dark:border-blue-900/60 
            dark:bg-blue-950/40 dark:text-blue-300">
                <span aria-hidden="true">{icon}</span>
                {title}
            </span>
            {subText && (
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {subText}
                </p>
            )}
        </div>
    );
}

/* outlined card*/
export default function OutlinedCard({ icon, title, href, children,
    bgColor, hasMaxWidth, maxWidthVar = 'max-w-[240px]' }:
    {
        icon?: string; title?: string; href?: string, children: React.ReactNode,
        bgColor?: string, hasMaxWidth?: boolean, maxWidthVar?: string, useCustomFontSize?: boolean,
    }) {
    const childArray = React.Children.toArray(children);
    const body = childArray[0];
    const callout = childArray.slice(1);
    return (
        <div className={`${bgColor} group rounded-lg border dark:border-[#2d3748] dark:bg-[#161b22] p-4 
        dark:hover:border-[#3b82f6] transition-all duration-200 dark:hover:bg-[rgba(59,130,246,0.04)]
         ${hasMaxWidth ? maxWidthVar : ''}`}>
            <div className="flex items-start gap-1">
                <div className="shrink-0 w-8 h-8 rounded-lg dark:bg-[rgba(59,130,246,0.12)] flex 
                items-center justify-center dark:text-[#60a5fa] text-md font-bold">
                    {icon}
                </div>
                <div>
                    {href ? (
                        <a
                            href={href}
                            className="font-semibold dark:text-[#e2e8f0] hover:text-blue-600 dark:hover:text-[#60a5fa] 
                            text-sm mb-1 block transition-colors"
                            style={{ fontFamily: "Outfit, sans-serif" }}
                        >
                            {title}
                        </a>
                    ) : (
                        <span
                            className="font-semibold dark:text-[#e2e8f0] text-sm mb-1"
                            style={{ fontFamily: "Outfit, sans-serif" }}
                        >
                            {title}
                        </span>
                    )}
                    <div className="dark:text-[#8b97a8] text-sm leading-relaxed">{body}</div>

                    {/* Optional callout(s), the small nested gray card */}
                    {callout.length > 0 && (
                        <div className="mt-4 rounded-md border border-blue-100 bg-blue-50/60 
                        px-1.5 py-2.5 text-xs leading-relaxed text-gray-600 dark:border-blue-900/40 
                        dark:bg-blue-950/20 dark:text-[#9aa6b8]">
                            {callout}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

// ─── Section Header ───────────────────────────────────────────────────────────

interface SectionHeaderProps {
    label: string;
    heading: string;
    subtext?: string;
}

export function SectionHeader({ label, heading, subtext }: SectionHeaderProps) {
    return (
        <div className="mb-6">
            <p className=" text-[11px] font-semibold m-0 mb-[10px]">
                {label}
            </p>
            <h2 className=" text-[clamp(22px,3vw,36px)] font-semibold leading-[1.2] m-0">
                {heading}
            </h2>
            {subtext && (
                <p className="leading-[1.6] text-ink-muted max-w-[560px] m-0 mt-2.5">
                    {subtext}
                </p>
            )}
        </div>
    );
}

/*============
Page level navigation menu widget
==============*/

export interface PageSection {
    id: string;
    number?: string;
    icon?: string,
    content?: null,
    title: string;
}

interface PageLevelNavMenuProps {
    sections: PageSection[];
    activeSlug: string;
    onNavClick?: (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => void;
}

export function PageLevelNavMenu({ sections, activeSlug, onNavClick }: PageLevelNavMenuProps) {
    const navRef = useRef<HTMLElement | null>(null);
    const tabRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
    const isFirstRender = useRef(true);

    // Automatically scroll the horizontal navigation widget when the active section changes
    useEffect(() => {
        if (!activeSlug) return;
        const activeTab = tabRefs.current[activeSlug];
        const nav = navRef.current;
        if (!activeTab || !nav) return;

        const navRect = nav.getBoundingClientRect();
        const tabRect = activeTab.getBoundingClientRect();

        const tabCenter = tabRect.left + tabRect.width / 2;
        const navCenter = navRect.left + navRect.width / 2;
        const diff = tabCenter - navCenter;

        // If the active item is not centered, smoothly scroll it into focus
        if (Math.abs(diff) > 10 || isFirstRender.current) {
            const targetLeft = nav.scrollLeft + diff;
            const maxScrollLeft = nav.scrollWidth - nav.clientWidth;
            const finalLeft = Math.max(0, Math.min(targetLeft, maxScrollLeft));

            nav.scrollTo({
                left: finalLeft,
                behavior: isFirstRender.current ? 'auto' : 'smooth',
            });
        }

        if (isFirstRender.current) {
            isFirstRender.current = false;
        }
    }, [activeSlug]);

    return (
        <nav
            ref={navRef}
            className="sticky top-[var(--header-inner-height,48px)] z-[1000] w-full flex gap-3 sm:gap-8 border-b border-gray-200 
            dark:border-gray-700 bg-white dark:bg-[var(--bg-color)] mb-8 overflow-x-auto
            [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            style={{ WebkitOverflowScrolling: 'touch', WebkitBackdropFilter: 'blur(12px)' }}
        >
            {sections.map((section) => {
                const slug = section.id;
                return (
                    <a
                        key={slug}
                        ref={(el) => {
                            tabRefs.current[slug] = el;
                        }}
                        href={`#${slug}`}
                        className={`py-4 text-[0.85rem] md:text-md sm:text-sm whitespace-nowrap relative transition-colors
                            duration-200 ease-[ease] after:content-[''] after:absolute after:bottom-[-1px] after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:bg-[var(--num-pad-bg)] 
                            after:transition-[width] after:duration-300 after:ease-[ease] hover:!text-gray-800 hover:!font-bold dark:hover:!text-gray-200 no-underline ${activeSlug === slug
                                ? '!text-gray-900 dark:!text-gray-100 !font-bold after:w-full'
                                : '!text-gray-500 dark:!text-gray-400 after:w-0'
                            }`}
                        onClick={(e) => onNavClick?.(e, slug)}
                    >
                        {section.title}
                    </a>
                );
            })}
        </nav>
    );
}

/* Arrow link button with arrow UI */
export interface ArrowLinkButtonUIProps {
    label: string;
    href: string;
}
export function ArrowLinkButtonUI({ label, href, }: ArrowLinkButtonUIProps) {
    return (
        <div className="mt-4">
            <a
                href={href}
                className="inline-flex items-center text-xs sm:text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 hover:underline"
            >
                {label}
                <svg className="ml-1 w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 0 1 .02-1.06L10.94 10 7.23 6.29a.75.75 0 1 1 1.06-1.06l4.24 4.24a.75.75 0 0 1 0 1.06l-4.24 4.24a.75.75 0 0 1-1.06 0Z" clipRule="evenodd" />
                </svg>
            </a>
        </div>
    );
}

/*
 3x3 candidate Box for sudoku techniques' hero
*/
export type BoxCell = { given?: number; candidates?: number[] };

const S = 100; // cell size in SVG units

interface CandidateBoxProps {
    cells: BoxCell[]; // 9 cells, left to right, top to bottom
    idPrefix: string; // must be unique on the page
    title: string;
    desc: string;

    /** Single technique (hidden/naked single): one highlighted cell and one digit */
    target?: number; // 0–8
    digit?: number;

    /** Subset technique (pairs/triples): several highlighted cells and their digits */
    highlight?: number[]; // 0–8
    keyDigits?: number[];

    /** Candidates to strike out: cell index -> digits */
    eliminate?: Record<number, number[]>;
}

/** A 3×3 box with pencil marks. Highlighted cells are tinted; eliminated candidates are struck through. */
export function CandidateBox({
    cells,
    idPrefix,
    title,
    desc,
    target,
    digit,
    highlight,
    keyDigits,
    eliminate = {},
}: CandidateBoxProps) {
    const lines = [0, 1, 2, 3];
    const tinted = highlight ?? (target !== undefined ? [target] : []);
    const boldDigits = keyDigits ?? (digit !== undefined ? [digit] : []);

    return (
        <svg
            viewBox="-2 -2 304 304"
            className="mx-auto h-auto w-full max-w-[280px] text-gray-700 dark:text-gray-200"
            role="img"
            aria-labelledby={`${idPrefix}-title ${idPrefix}-desc`}
        >
            <title id={`${idPrefix}-title`}>{title}</title>
            <desc id={`${idPrefix}-desc`}>{desc}</desc>

            {tinted.map((i) => (
                <rect
                    key={`hl-${i}`}
                    x={(i % 3) * S}
                    y={Math.floor(i / 3) * S}
                    width={S}
                    height={S}
                    className="fill-amber-100 dark:fill-amber-900/60"
                />
            ))}

            {lines.map((i) => (
                <g key={`line-${i}`}>
                    <line x1={i * S} y1="0" x2={i * S} y2={3 * S} stroke="currentColor" strokeWidth={i === 0 || i === 3 ? 3 : 1} />
                    <line x1="0" y1={i * S} x2={3 * S} y2={i * S} stroke="currentColor" strokeWidth={i === 0 || i === 3 ? 3 : 1} />
                </g>
            ))}

            {cells.map((cell, i) => {
                const x = (i % 3) * S;
                const y = Math.floor(i / 3) * S;

                return (
                    <g key={`cell-${i}`}>
                        {cell.given !== undefined && (
                            <text
                                x={x + S / 2}
                                y={y + S / 2 + 1}
                                textAnchor="middle"
                                dominantBaseline="central"
                                className="fill-current text-3xl font-semibold"
                            >
                                {cell.given}
                            </text>
                        )}
                        {cell.candidates?.map((d) => {
                            const cx = x + 24 + ((d - 1) % 3) * 26;
                            const cy = y + 24 + Math.floor((d - 1) / 3) * 26;
                            const isKey = tinted.includes(i) && boldDigits.includes(d);
                            const isStruck = eliminate[i]?.includes(d) ?? false;

                            return (
                                <g key={`cand-${i}-${d}`}>
                                    <text
                                        x={cx}
                                        y={cy}
                                        textAnchor="middle"
                                        dominantBaseline="central"
                                        className={
                                            isKey
                                                ? 'fill-sky-700 text-xl font-bold dark:fill-sky-300'
                                                : isStruck
                                                    ? 'fill-current text-sm opacity-60'
                                                    : 'fill-current text-sm opacity-70'
                                        }
                                    >
                                        {d}
                                    </text>
                                    {isStruck && (
                                        <line
                                            x1={cx - 7}
                                            y1={cy}
                                            x2={cx + 7}
                                            y2={cy}
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            className="stroke-rose-600 dark:stroke-rose-400"
                                        />
                                    )}
                                </g>
                            );
                        })}
                    </g>
                );
            })}
        </svg>
    );
}

/*
    Digit map for x-wing, pointing & claiming, Skyscraper, two-string kite and simple coloring techniques
*/
export type MapCell = [row: number, col: number]; // 1-based

const CELL = 40;

interface DigitMapProps {
    digit: number; // the digit whose candidates are drawn
    focus: MapCell[]; // the pointing/claiming cells (highlighted)
    others?: MapCell[]; // other candidates, drawn faded for context
    eliminated?: MapCell[]; // candidates removed by the pattern (struck out)
    box?: number; // 0–8, left to right, top to bottom: outlined 3×3 box
    line?: { axis: 'row' | 'col'; index: number }; // tinted row or column (1-based)
    bands?: Array<{ axis: 'row' | 'col'; index: number }>; // extra tinted rows/columns (e.g. both base lines of an X-Wing)
    connect?: boolean; // draw a dashed rectangle through the focus cells
    links?: Array<{ from: MapCell; to: MapCell; kind?: 'strong' | 'weak' | 'conflict' }>; // lines between cells (strong = solid, weak = dashed)
    idPrefix: string; // must be unique on the page
    title: string;
    desc: string;
    colorA?: MapCell[];
    colorB?: MapCell[];
}

/** A 9×9 grid that shows only the cells where one digit is still a candidate. */
export function DigitMap({ digit, focus, others = [], eliminated = [], box, line,
    bands = [], connect = false, links = [], idPrefix, title,
    desc, colorA = [], colorB = [] }: DigitMapProps) {
    const lines = Array.from({ length: 10 }, (_, i) => i);
    const cx = (c: number) => (c - 1) * CELL + CELL / 2;
    const cy = (r: number) => (r - 1) * CELL + CELL / 2 + 1;
    const allBands = [...(line ? [line] : []), ...bands];
    const rows = focus.map(([r]) => r);
    const cols = focus.map(([, c]) => c);

    return (
        <svg
            viewBox="-2 -2 364 364"
            className="mx-auto h-auto w-full max-w-[280px] text-gray-700 dark:text-gray-200"
            role="img"
            aria-labelledby={`${idPrefix}-title ${idPrefix}-desc`}
        >
            <title id={`${idPrefix}-title`}>{title}</title>
            <desc id={`${idPrefix}-desc`}>{desc}</desc>

            {allBands.map((b) => (
                <rect
                    key={`band-${b.axis}-${b.index}`}
                    x={b.axis === 'col' ? (b.index - 1) * CELL : 0}
                    y={b.axis === 'row' ? (b.index - 1) * CELL : 0}
                    width={b.axis === 'col' ? CELL : 360}
                    height={b.axis === 'row' ? CELL : 360}
                    className="fill-sky-100 dark:fill-sky-900/40"
                />
            ))}

            {focus.map(([r, c]) => (
                <rect
                    key={`focus-${r}-${c}`}
                    x={(c - 1) * CELL}
                    y={(r - 1) * CELL}
                    width={CELL}
                    height={CELL}
                    className="fill-amber-100 dark:fill-amber-900/60"
                />
            ))}

            {colorA.map(([r, c]) => (
                <rect
                    key={`color-a-${r}-${c}`}
                    x={(c - 1) * CELL}
                    y={(r - 1) * CELL}
                    width={CELL}
                    height={CELL}
                    className="fill-sky-200 dark:fill-sky-800/70"
                />
            ))}

            {colorB.map(([r, c]) => (
                <rect
                    key={`color-b-${r}-${c}`}
                    x={(c - 1) * CELL}
                    y={(r - 1) * CELL}
                    width={CELL}
                    height={CELL}
                    className="fill-orange-200 dark:fill-orange-800/70"
                />
            ))}

            {lines.map((i) => (
                <g key={`line-${i}`}>
                    <line x1={i * CELL} y1="0" x2={i * CELL} y2="360" stroke="currentColor" strokeWidth={i % 3 === 0 ? 3 : 1} />
                    <line x1="0" y1={i * CELL} x2="360" y2={i * CELL} stroke="currentColor" strokeWidth={i % 3 === 0 ? 3 : 1} />
                </g>
            ))}

            {box !== undefined && (
                <rect
                    x={(box % 3) * 3 * CELL}
                    y={Math.floor(box / 3) * 3 * CELL}
                    width={3 * CELL}
                    height={3 * CELL}
                    fill="none"
                    strokeWidth="4"
                    className="stroke-amber-500"
                />
            )}

            {links.map(({ from, to, kind = 'strong' }) => {
                const x1 = cx(from[1]);
                const y1 = cy(from[0]);
                const x2 = cx(to[1]);
                const y2 = cy(to[0]);
                const len = Math.hypot(x2 - x1, y2 - y1) || 1;
                const ux = (x2 - x1) / len;
                const uy = (y2 - y1) / len;
                const gap = 14; // keep the line clear of the digits at both ends

                return (
                    <line
                        key={`link-${from[0]}-${from[1]}-${to[0]}-${to[1]}`}
                        x1={x1 + ux * gap}
                        y1={y1 + uy * gap}
                        x2={x2 - ux * gap}
                        y2={y2 - uy * gap}
                        strokeWidth={kind === 'strong' ? 3 : 2}
                        strokeDasharray={
                            kind === 'weak'
                                ? '6 4'
                                : kind === 'conflict'
                                    ? '2 4'
                                    : undefined
                        }
                        className={kind === 'conflict'
                            ? 'stroke-rose-600 dark:stroke-rose-400'
                            : 'stroke-sky-700 dark:stroke-sky-300'
                        }
                    />
                );
            })}

            {connect && focus.length > 1 && (
                <rect
                    x={cx(Math.min(...cols))}
                    y={cy(Math.min(...rows))}
                    width={cx(Math.max(...cols)) - cx(Math.min(...cols))}
                    height={cy(Math.max(...rows)) - cy(Math.min(...rows))}
                    fill="none"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                    className="stroke-sky-700 dark:stroke-sky-300"
                />
            )}

            {others.map(([r, c]) => (
                <text
                    key={`other-${r}-${c}`}
                    x={cx(c)}
                    y={cy(r)}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="fill-current text-base opacity-50"
                >
                    {digit}
                </text>
            ))}

            {eliminated.map(([r, c]) => (
                <g key={`out-${r}-${c}`}>
                    <text
                        x={cx(c)}
                        y={cy(r)}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="fill-rose-600 text-base font-semibold dark:fill-rose-400"
                    >
                        {digit}
                    </text>
                    <line
                        x1={cx(c) - 10}
                        y1={cy(r)}
                        x2={cx(c) + 10}
                        y2={cy(r)}
                        strokeWidth="2"
                        className="stroke-rose-600 dark:stroke-rose-400"
                    />
                </g>
            ))}

            {focus.map(([r, c]) => (
                <text
                    key={`focus-digit-${r}-${c}`}
                    x={cx(c)}
                    y={cy(r)}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="fill-sky-700 text-xl font-bold dark:fill-sky-300"
                >
                    {digit}
                </text>
            ))}
        </svg>
    );
}