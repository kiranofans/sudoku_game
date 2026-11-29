import React from 'react';
import { ArrowLinkButtonUI } from './SmallUiWidgets';

const sudokuVariations = [
    {
        id: 'x-sudoku',
        title: 'Diagonal Sudoku (X Sudoku)',
        description: 'Both diagonals must also contain numbers 1–9.',
        href: '/sudokuVariants',
    },
];

function XSudokuIllustration() {
    return (
        <svg
            aria-label="A Sudoku grid with both long diagonals highlighted"
            className="mx-auto block aspect-square w-full max-w-[18rem]"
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
            <line x1="10" y1="10" x2="290" y2="290" stroke="#329f93" strokeWidth="7" opacity="0.8" />
            <line x1="290" y1="10" x2="10" y2="290" stroke="#329f93" strokeWidth="7" opacity="0.8" />
            <text x="54" y="79" fontSize="48" fontWeight="700" fill="#111827">5</text>
            <text x="139" y="171" fontSize="48" fontWeight="700" fill="#111827">7</text>
            <text x="229" y="254" fontSize="48" fontWeight="700" fill="#111827">3</text>
        </svg>
    );
}

export const HomeSideContent: React.FC = () => {
    return (
        <aside
            aria-label="Sudoku game information and guide"
            className="w-full max-w-[720px] max-h-[600px] overflow-y-auto lg:max-w-[340px] xl:max-w-[380px] flex-shrink-0 text-left px-2 sm:px-0"
        >
            <div className="divide-y divide-gray-200 dark:divide-gray-700/80">
                {/* Block 1: About this Sudoku game */}
                <section className="pb-4 lg:pt-1">
                    <h2 className="text-lg lg:text-xl font-bold text-gray-900 dark:text-gray-100 tracking-tight mb-2">
                        About this Site
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                        Welcome to SudokuPlays, a free and clean online Sudoku experience designed for both casual solvers and daily logic puzzle enthusiasts.
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mt-2">
                        Enjoy seamless gameplay with no sign-up required, built-in timer and error tracking, intelligent hints, and responsive controls optimized for desktop and mobile play.
                    </p>
                </section>

                {/* Block 2: How to play */}
                <section className="py-4">
                    <h2 className="text-lg lg:text-xl font-bold text-gray-900 dark:text-gray-100 tracking-tight mb-2">
                        Choose Sudoku Variation & Modes
                    </h2>
                    <p className='text-sm text-gray-600 dark:text-gray-300 leading-relaxed mt-2'>
                        SudokuPlays offers different variations and game modes. Each introduces its own puzzle rules, challenges, or constraints.
                        Check the following <b>Sudoku Variations</b>:
                        {/* For quick understanding, you can check the <b>Quick Guide</b> dropdown on the top right corner <b>after selecting a Sudoku variation</b>. */}
                    </p>
                    <div className="mt-4 flex snap-x gap-4 overflow-x-auto pb-3">
                        {sudokuVariations.map((variation) => (
                            <article
                                key={variation.id}
                                className="w-[22rem] max-w-full shrink-0 snap-start rounded-2xl border border-gray-200 p-4 dark:border-gray-700"
                            >
                                <XSudokuIllustration />
                                <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-gray-100">
                                    {variation.title}
                                </h3>
                                <p className="mt-3 text-base leading-relaxed text-gray-600 dark:text-gray-300">
                                    {variation.description}
                                </p>
                                <a
                                    href={variation.href}
                                    className="mt-3 inline-flex items-center gap-2 text-base font-semibold text-teal-700 hover:text-teal-800 dark:text-teal-400 dark:hover:text-teal-300"
                                >
                                    Play now
                                    <span aria-hidden="true">→</span>
                                </a>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Block 3: How to play */}
                <section className="py-4">
                    <h2 className="text-lg lg:text-xl font-bold text-gray-900 dark:text-gray-100 tracking-tight mb-2">
                        How to Play
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-2.5">
                        New to SudokuPlays? Open the <b>Quick Guide</b> dropdown on the top right corner for a quick overview for each Sudoku variant,
                        or explore <b>How SudokuPlays Works</b> for more details about the game rules, controls, hints, and scoring.                    </p>

                    <ArrowLinkButtonUI
                        label="Explore How SudokuPlays Works (the user guide)"
                        href="/detailedGuide"
                    />
                </section>

                {/* Block 4: Sudoku tips */}
                <section className="pt-4">
                    <h2 className="text-lg lg:text-xl font-bold text-gray-900 dark:text-gray-100 tracking-tight mb-2">
                        Sudoku Tips
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-2.5">
                        Improve your Sudoku skills with practical tips and proven techniques, from beginner basics to more advanced strategies.
                    </p>
                    <ArrowLinkButtonUI
                        label="Explore all Sudoku tips & strategies"
                        href="/sudokuTips"
                    />
                </section>
            </div>
        </aside>
    );
};

export default HomeSideContent;

