import Homepage from './Homepage';
import { Breadcrumb, sudokuVariations, SudokuVariantsWidget } from '@/components/SmallUiWidgets';

export default function SudokuVariants() {
    const currentVariant = sudokuVariations['x-sudoku'];

    return (
        <Homepage
            initialGameMode="x-sudoku"
            showHomeContent={false}
            showDailyPuzzleCalendar
            sideContent={
                <aside
                    aria-label="Sudoku variants"
                    className="w-full max-w-[720px] flex-shrink-0 text-left lg:max-w-[340px] xl:max-w-[380px]"
                >
                    <SudokuVariantsWidget layout="sidebar" currentVariant="x-sudoku" />
                </aside>
            }
            pageHeading={
                <>
                    <div className="flex w-full justify-start pb-4">
                        <div className="w-full max-w-[720px] text-left">
                            <Breadcrumb items={[
                                { label: 'Home', href: '/' },
                                { label: currentVariant.titleKey, href: currentVariant.href },
                            ]} />
                        </div>
                    </div>

                    <h1 className="sr-only mb-4 self-start text-left text-xl font-semibold text-gray-700 dark:text-gray-100">
                        Try Diagonal Sudoku aka X Sudoku Online
                    </h1>
                </>
            }
        />
    );
}