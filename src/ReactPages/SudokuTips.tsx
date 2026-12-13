import { useRef, useState } from 'react';
import Layout from '@/components/Layout';
import { ThemeProvider } from '@/components/ThemeContext';
import OutlinedCard, { SectionHeader, PageLevelNavMenu, TipLinkCard } from '@/components/SmallUiWidgets';
import { useSectionNavigation } from '@/hooks/useGeneralUtils';
import ShareBoxes from '@/components/ShareBoxes';

const BEGINNER_TIPS = [
    {
        n: '01',
        title: 'Scan Before You Write',
        body: "Before placing any number, scan rows, columns, and boxes to build a mental map of what's already placed and what's missing.",
        callout: 'A quick scan at the start often reveals cells you can solve immediately.',
    },
    {
        n: '02',
        title: "Eliminate, Don't Guess",
        body: "For each empty cell, remove digits already present in its row, column, and 3×3 box. The remaining digits are its candidates.",
        callout: 'If a cell has exactly one candidate remaining, it is solved.',
    },
    {
        n: '03',
        title: 'Work the Constraints',
        body: 'Digits already placed many times create tighter constraints elsewhere. Focus on the rows, columns, and boxes where that digit is still missing.',
        callout: 'Heavily placed digits can reduce the search space quickly.',
    },
];

// const ADVANCED_TIPS = [
//     // {
//     //     n: '07',
//     //     title: 'Pointing Pairs',
//     //     body: 'If a candidate in a 3×3 box is restricted to one row or column, remove it from the rest of that line outside the box.',
//     // },
//     {
//         n: '01',
//         title: 'Box/Line Reduction',
//         body: 'If a candidate in a row or column is restricted to one box, remove it from the other cells in that box outside the line.',
//     },
//     {
//         n: '02',
//         title: 'X-Wing',
//         body: 'When a candidate appears in exactly two cells in each of two rows, aligned in the same columns, remove it from those columns in other rows.',
//     },
// ];

// Define the sections for the page nav
const PAGE_SECTIONS = [
    { id: 'solving-mindset', title: 'Solving Mindset' },
    { id: 'beginner', title: 'Beginner' },
    { id: 'intermediate', title: 'Intermediate' },
    { id: 'advanced', title: 'Advanced' }
];

function SudokuTips() {
    // const tips = getTips();
    const [activeSlug, setActiveSlug] = useState('solving-mindset');
    const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

    const { handleNavClick } = useSectionNavigation(
        PAGE_SECTIONS, sectionRefs, activeSlug, setActiveSlug
    );

    return (
        <ThemeProvider>
            <Layout>
                <main className="sudoku-app" style={{ width: '100%', padding: '6rem 2rem 6rem', maxWidth: '900px', textAlign: 'left', flex: '1 0 auto' }}>

                    <div className='mb-6'>
                        <h1 className="text-3xl font-bold text-center mt-6 mb-6 dark:text-white">
                            Tips & Strategies
                        </h1>
                        <p className='text-center md:text-md lg:text-lg'>
                            From the right solving mindset to advanced elimination techniques — a structured guide for players at every level.
                        </p>
                    </div>
                    {/* Sticky section nav */}
                    <PageLevelNavMenu
                        sections={PAGE_SECTIONS}
                        activeSlug={activeSlug}
                        onNavClick={handleNavClick}
                    />

                    <div className="w-full space-y-12 max-w-[800px] mx-auto">

                        {/* Section 1 */}
                        <section className="border border-gray-600 rounded-lg md:rounded-md sm:rounded-sm pt-4 p-2 py-2 px-3 bg-yellow-50 
                        dark:bg-gray-800" id="solving-mindset"
                            ref={(el) => { sectionRefs.current['solving-mindset'] = el; }} >
                            <h2 className="text-2xl font-bold mb-4 text-gray-600 dark:text-gray-300">Think Broadly, Not Quickly</h2>
                            <p className="text-gray-600 dark:text-gray-300">
                                The most common mistake in Sudoku is fixating on one cell and forcing an answer.
                                The game rewards a wider lens.
                            </p>
                            <p className='text-gray-600 dark:text-gray-300 mt-4'>
                                Every cell lives at the intersection of three units — its row, its column, and its 3×3 box. A digit placed anywhere in those units constrains what can appear in your cell.
                            </p>
                            <div className="border-l-2 border-accent pl-[18px] mt-4">
                                <p className="font-sans text-[15px] italic leading-[1.65] text-on-panel/55 m-0">
                                    Stuck on a cell? Step away from it. Scan a different row,
                                    column, or box. New placements elsewhere often unblock the
                                    cell you left behind.
                                </p>
                            </div>
                        </section>

                        {/* Section 2 - added mb-0 to reduce the space between section 1 and 2 */}
                        <section id="beginner" ref={(el) => { sectionRefs.current['beginner'] = el; }} className="mb-0">
                            <SectionHeader
                                label="Section 01 · Beginner"
                                heading="Building the Foundation"
                                subtext="Before techniques, before tricks — these three habits separate solvers who improve from those who plateau."
                            />
                            <div className='flex grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-3 w-full'>
                                {BEGINNER_TIPS.map((tip) => (
                                    <OutlinedCard
                                        key={tip.n}
                                        icon={tip.n}
                                        title={tip.title}
                                        bgColor='bg-orange-50'
                                        maxWidthVar='max-w-[260px]'
                                    >
                                        {tip.body}
                                        <>{tip.callout}</>
                                    </OutlinedCard>
                                ))}
                            </div>
                            <div id="beginner-techniques" className="mt-8">
                                <h3 className="mb-3 text-xl font-bold text-gray-700 dark:text-gray-200">
                                    Here Comes the Beginner Techniques
                                </h3>
                                <div className="flex w-full max-w-[730px] justify-items-center gap-3 sm:grid-cols-2">
                                    <div className="flex min-h-[360px] w-full max-w-[280px]">
                                        <TipLinkCard
                                            label="Beginner Technique"
                                            title="Cross-hatching"
                                            description="Scan across the 3×3 boxes to rule out impossible positions and find where a digit must go."
                                            href="/crossHatching"
                                            imageSrc="/images/svg/beginner-tips.svg"
                                            imageAlt="Sudoku grid with a row and column highlighted for cross-hatching"
                                        />
                                    </div>
                                    <div className="flex min-h-[360px] w-full max-w-[280px]">
                                        <TipLinkCard
                                            label="Beginner Technique"
                                            title="Counting"
                                            description="Use the rows and columns crossing a 3×3 box to eliminate impossible positions and find where a missing digit must go."
                                            href="/counting"
                                            iconText="Counting #"
                                        />
                                    </div>
                                    <div className="flex min-h-[360px] w-full max-w-[280px]">
                                        <TipLinkCard
                                            label="Beginner Technique"
                                            title="Hidden Single"
                                            description="Look at a row, column, or box & ask where a specific number must go, even if the cell itself could hold other candidates."
                                            href="/hiddenSingle"
                                            iconText="Hidden Single 🔍"
                                        />
                                    </div>
                                    <div className="flex min-h-[360px] w-full max-w-[280px]">
                                        <TipLinkCard
                                            label="Beginner Technique"
                                            title="Naked Single"
                                            description="A naked single is a cell that has only one possible digit left, after you rule out every digit already in its row, column & box."
                                            href="/nakedSingle"
                                            iconText="Naked Single 🧩"
                                        />
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Section 3 */}
                        <section id="intermediate" ref={(el) => { sectionRefs.current['intermediate'] = el; }} className="">
                            <SectionHeader
                                label="Section 02 · Intermediate"
                                heading="Named Techniques"
                                subtext="Once you can scan and eliminate reliably, these named patterns will let you solve any medium-difficulty puzzle without guessing."
                            />

                            <div id='intermediate-techniques' className="flex w-full max-w-[730px]justify-items-center gap-3 sm:grid-cols-2">
                                <div className="flex min-h-[360px] w-full max-w-[280px]">
                                    <TipLinkCard label="Intermediate Technique"
                                        title="Naked Subsets"
                                        description="Naked pairs, triples, & quads are three closely related techniques that help you spot & eliminate candidates in rows, columns, & boxes."
                                        href="/nakedSubsets"
                                        imageSrc="/images/svg/intermediate-tips.svg"
                                        imageAlt="Sudoku grid with a row and column highlighted for Naked=subsets"
                                    />
                                </div>
                                <div className="flex min-h-[360px] w-full max-w-[280px]">
                                    <TipLinkCard
                                        label="Intermediate Technique"
                                        title="Hidden Subsets"
                                        description="A hidden subset is a group of digits that can go in only that many cells of a row, column, or box."
                                        href="/hiddenSubsets"
                                        imageSrc="/images/svg/intermediate-tips.svg"
                                        imageAlt="Sudoku grid with a row and column highlighted for cross-hatching"
                                    />
                                </div>
                                <div className="flex min-h-[360px] w-full max-w-[280px]">
                                    <TipLinkCard label="Intermediate Technique"
                                        title="Pointing & Claiming"
                                        description="This Sudoku technique work on a digit that is stuck in the overlap between a box and a row or column."
                                        href="/pointingClaiming"
                                        imageSrc="/images/svg/intermediate-tips.svg"
                                        imageAlt="Sudoku grid with a row and column highlighted for cross-hatching"
                                    />
                                </div>
                                <div className="flex min-h-[360px] w-full max-w-[280px]">
                                    <TipLinkCard label="Intermediate Technique"
                                        title="X-Wing (Basic Fish)(In progress)"
                                        description="The classic bridge between intermediate & hard puzzles."
                                        href="/"
                                        imageSrc="/images/svg/intermediate-tips.svg"
                                        imageAlt="Sudoku grid with a row and column highlighted for cross-hatching"
                                    />
                                </div>
                            </div>

                            <div className="mt-2 border-yellow-300 dark:border-[rgba(245,158,11,0.3)] 
                            bg-yellow-100 dark:bg-[rgba(245,158,11,0.06)] 
                            py-5 px-7 border border-border rounded-lg md:rounded-md transition-colors
                             duration-250 dark:border-border-dark">
                                <p className="text-gray-600 dark:text-gray-300 text-sm leading-[1.65] text-ink m-0">
                                    <strong className="font-semibold text-yellow-700 dark:text-yellow-400">A note on candidate marking:</strong>{" "}
                                    Intermediate techniques require tracking candidates — the possible
                                    digits for each empty cell. Use the in-game notes feature (pencil
                                    icon) to pencil in candidates before applying these patterns.
                                </p>
                            </div>
                        </section>

                        {/* Section 4 */}
                        <section id="advanced" ref={(el) => { sectionRefs.current['advanced'] = el; }} className="">
                            <SectionHeader
                                label="Section 03 · Advanced"
                                heading="Pattern Recognition"
                                subtext="These techniques require fully marked candidate grids and systematic pattern search. Master them and no expert puzzle will stop you."
                            />
                            {/* <div id="advanced-techniques" className='flex mb-3 grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-3'>
                                {ADVANCED_TIPS.map((tip) => (
                                    <OutlinedCard
                                        key={tip.n}
                                        icon={tip.n}
                                        title={tip.title}
                                        bgColor='bg-pink-50'
                                        maxWidthVar='max-w-[280px]'
                                    >
                                        {tip.body}
                                    </OutlinedCard>
                                ))}
                            </div> */}
                            <h3 className="mb-3 text-xl font-bold text-gray-700 dark:text-gray-200">
                                Advanced Techniques (Update in Progress)
                            </h3>
                            <div id='advanced-techniques' className="flex w-full max-w-[730px]justify-items-center gap-3 sm:grid-cols-2">
                                <div className="flex min-h-[360px] w-full max-w-[280px]">
                                    <TipLinkCard
                                        label="Advanced Technique"
                                        title="Wings (XY & XYZ)"
                                        description="Upgrades the Y-Wing by giving the pivot cell three candidates instead of two, narrowing the elimination zone to cells that see all three cells."
                                        href="/"
                                        imageSrc="/images/svg/advanced-tips.svg"
                                        imageAlt="Sudoku grid with a row and column highlighted for cross-hatching" />
                                </div>
                                <div className="flex min-h-[360px] w-full max-w-[280px]">
                                    <TipLinkCard
                                        label="Advanced Technique"
                                        title="Skyscraper"
                                        description="Connects two parallel strong links (like two columns where a digit only appears twice) to eliminate candidates at the 'roof' of the pattern."
                                        href="/"
                                        imageSrc="/images/svg/advanced-tips.svg"
                                        imageAlt="Sudoku grid with a row and column highlighted for cross-hatching" />
                                </div>
                                <div className="flex min-h-[360px] w-full max-w-[280px]">
                                    <TipLinkCard
                                        label="Advanced Technique"
                                        title="Two-String Kite"
                                        description="Links a row and a column through a shared 3x3 box to force a candidate elimination where their ends meet."
                                        href="/"
                                        imageSrc="/images/svg/advanced-tips.svg"
                                        imageAlt="Sudoku grid with a row and column highlighted for cross-hatching" />
                                </div>
                                <div className="flex min-h-[360px] w-full max-w-[280px]">
                                    <TipLinkCard
                                        label="Advanced Technique"
                                        title="Simple Coloring"
                                        description="Tracks a single candidate across a network of conjugate pairs (either/or links) to spot contradictions or shared eliminations."
                                        href="/"
                                        imageSrc="/images/svg/advanced-tips.svg"
                                        imageAlt="Sudoku grid with a row and column highlighted for cross-hatching" />
                                </div>
                            </div>

                        </section>

                    </div>

                    <div className="mt-12 text-center text-md text-gray-500 dark:text-gray-400">
                        Still feeling lost? Check out our <a href="/detailedGuide">
                            How SudokuPlays Works</a> guide for more help using the site and playing Sudoku.
                        <br />
                        For more deep explanations and other professional Sudoku strategies,
                        checkout
                        <a href="https://www.sudokuwiki.org/"> Sudoku Wiki</a>.
                    </div>
                    <div className='mt-4 justify-center items-center'>
                        <ShareBoxes score={0} difficulty={''} timeUsed={''} isGameCompleted={false} />
                    </div>
                    <p className='mt-[1.5rem] text-sm text-gray-500'>Ready to put these strategies to the test?</p>

                    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                        <a href="/" className="new-game-btn" style={{ textDecoration: 'none', display: 'inline-block' }}>
                            Play Sudoku
                        </a>
                    </div>
                </main>
            </Layout>
        </ThemeProvider >
    );
};

export default SudokuTips;
