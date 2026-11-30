import type { ComponentType } from 'react';
import useXsudokuGuide, { type SudokuVariantGuideData } from '@/hooks/useXsudokuGuide';
import Layout from '@/components/Layout';
import { ThemeProvider } from '@/components/ThemeContext';

function GuideSection({ guide }: { guide: SudokuVariantGuideData }) {
    return (
        <ThemeProvider>
            <Layout>
                <main className="sudoku-app" style={{ width: '100%', padding: '6rem 2rem 6rem', maxWidth: '900px', textAlign: 'left', flex: '1 0 auto' }}>
                    <h2 className="mb-2 text-lg font-bold text-gray-900 dark:text-gray-100">
                        {guide.guideTitle}
                    </h2>
                    <p className="mb-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                        {guide.guideDescription}
                    </p>
                    <a
                        href={guide.href}
                        className="font-medium text-teal-700 hover:underline dark:text-teal-400"
                    >
                        Play this variant <span aria-hidden="true">→</span>
                    </a>
                </main>
            </Layout>
        </ThemeProvider>

    );
}

function XSudokuGuideSection() {
    return <GuideSection guide={useXsudokuGuide()} />;
}

export const SUDOKU_VARIANTS: Record<string, ComponentType> = {
    'x-sudoku': XSudokuGuideSection,
};

export default function SudokuVariantsGuide() {
    return (
        <main className="mx-auto w-full max-w-3xl px-4 py-8 text-left">
            <h1 className="mb-6 text-2xl font-bold text-gray-900 dark:text-gray-100">
                Sudoku Variant Guides
            </h1>
            <div className="space-y-4">
                {Object.entries(SUDOKU_VARIANTS).map(([variant, Guide]) => (
                    <Guide key={variant} />
                ))}
            </div>
        </main>
    );
}
