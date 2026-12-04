import { useMemo, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import Layout from '@/components/Layout';
import ShareBoxes from '@/components/ShareBoxes';
import OutlinedCard, {
    ListUi,
    PageLevelNavMenu,
    type PageSection,
} from '@/components/SmallUiWidgets';
import { ThemeProvider } from '@/components/ThemeContext';
import useXsudokuGuide, { type SudokuVariantGuideData } from '@/data/sudokuTips/xSudokuGuide';
import { useSectionNavigation } from '@/hooks/useGeneralUtils';

function GuideSection({
    guide,
    variant,
}: {
    guide: SudokuVariantGuideData;
    variant: string;
}) {
    const sections = useMemo<PageSection[]>(
        () =>
            guide.sections.map((section, index) => ({
                id: `${variant}-guide-${index + 1}`,
                number: String(index + 1).padStart(2, '0'),
                title: section.title,
            })),
        [guide.sections, variant],
    );
    const [activeSection, setActiveSection] = useState(sections[0]?.id ?? '');
    const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
    const { handleNavClick } = useSectionNavigation(
        sections,
        sectionRefs,
        activeSection,
        setActiveSection,
    );

    return (
        <main
            className="sudoku-app"
            style={{
                width: '100%',
                padding: '4rem 2rem 6rem',
                maxWidth: '900px',
                textAlign: 'left',
                flex: '1 0 auto',
            }}
        >
            <header className="mb-8 text-center">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300">
                    <span aria-hidden="true">✦</span>
                    Sudoku variant guide
                </span>
                <h1 className="mb-4 text-3xl font-bold leading-tight text-gray-900 dark:text-gray-100 md:text-4xl">
                    {guide.guideTitle}
                </h1>
                <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-300">
                    {guide.guideDescription}
                </p>
            </header>

            <PageLevelNavMenu
                sections={sections}
                activeSlug={activeSection}
                onNavClick={handleNavClick}
            />

            <div className="mt-8">
                {guide.sections.map((section, index) => {
                    const id = sections[index].id;

                    return (
                        <section
                            key={id}
                            id={id}
                            ref={(element) => {
                                sectionRefs.current[id] = element;
                            }}
                            className="mb-12 scroll-mt-32"
                        >
                            <div className="mb-6 flex items-center gap-3">
                                <span className="shrink-0 text-sm text-gray-500 dark:text-[#4a5568]">
                                    {sections[index].number}
                                </span>
                                <div
                                    aria-hidden="true"
                                    className="h-px min-w-0 flex-1 bg-gray-300 dark:bg-[#2d3748]"
                                />
                                <h2
                                    className="shrink-0 whitespace-nowrap text-xl font-bold text-gray-600 dark:text-[#e2e8f0]"
                                    style={{ fontFamily: 'Outfit, sans-serif' }}
                                >
                                    {section.title}
                                </h2>
                                <div
                                    aria-hidden="true"
                                    className="h-px min-w-0 flex-1 bg-gray-300 dark:bg-[#2d3748]"
                                />
                            </div>

                            {section.paragraphs && (
                                <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-3">
                                    {section.paragraphs.map((paragraph) => (
                                        <OutlinedCard
                                            key={paragraph.title}
                                            icon={paragraph.icon}
                                            title={paragraph.title}
                                            bgColor="bg-white"
                                        >
                                            {paragraph.content}
                                        </OutlinedCard>
                                    ))}
                                </div>
                            )}

                            {section.steps && (
                                <div className="rounded-xl border border-gray-200 bg-white p-4 pl-8 dark:border-gray-700 dark:bg-[#161b22]">
                                    <ListUi
                                        items={section.steps.map((step) => ({ content: step }))}
                                        isOrdered
                                    />
                                </div>
                            )}

                            {section.bullets && (
                                <div className="rounded-xl border border-gray-200 bg-white p-4 pl-6 dark:border-gray-700 dark:bg-[#161b22]">
                                    <ListUi
                                        items={section.bullets.map((bullet) => ({ content: bullet }))}
                                    />
                                </div>
                            )}

                            {section.outcomes && (
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div className="rounded-xl border border-[rgba(34,197,94,0.3)] bg-[rgba(34,197,94,0.05)] p-6">
                                        <div className="mb-3 flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(34,197,94,0.15)] text-[#22c55e]">
                                                ✓
                                            </div>
                                            <h3 className="font-bold text-gray-900 dark:text-[#e2e8f0]">
                                                {section.outcomes.win.title}
                                            </h3>
                                        </div>
                                        <p className="text-sm leading-relaxed text-gray-600 dark:text-[#8b97a8]">
                                            {section.outcomes.win.description}
                                        </p>
                                    </div>
                                    <div className="rounded-xl border border-[rgba(239,68,68,0.3)] bg-[rgba(239,68,68,0.05)] p-6">
                                        <div className="mb-3 flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(239,68,68,0.15)] text-xl text-[#ef4444]">
                                                ✗
                                            </div>
                                            <h3 className="font-bold text-gray-900 dark:text-[#e2e8f0]">
                                                {section.outcomes.lose.title}
                                            </h3>
                                        </div>
                                        <p className="text-sm leading-relaxed text-gray-600 dark:text-[#8b97a8]">
                                            {section.outcomes.lose.description}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </section>
                    );
                })}
            </div>

            <div className="flex flex-col items-center gap-4">
                <div className="text-md mb-4 text-gray-600 dark:text-gray-300">
                    <ShareBoxes score={0} difficulty={''} timeUsed={''} isGameCompleted={false} />
                </div>
                <a
                    href={guide.href}
                    className="new-game-btn"
                    style={{
                        textDecoration: 'none',
                        display: 'inline-block',
                        width: 'fit-content',
                    }}
                >
                    Try It Out
                </a>
            </div>
        </main>
    );
}

function XSudokuGuideSection() {
    return <GuideSection guide={useXsudokuGuide()} variant="x-sudoku" />;
}

export const SUDOKU_VARIANTS: Record<string, ComponentType> = {
    'x-sudoku': XSudokuGuideSection,
};

export default function SudokuVariantsGuide() {
    return (
        <ThemeProvider>
            <Layout>
                {Object.entries(SUDOKU_VARIANTS).map(([variant, Guide]) => (
                    <Guide key={variant} />
                ))}
            </Layout>
        </ThemeProvider>
    );
}
