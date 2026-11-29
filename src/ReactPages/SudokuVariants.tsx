import Homepage from './Homepage';
import { SudokuVariantsWidget } from '@/components/SmallUiWidgets';

export default function SudokuVariants() {
    return (
        <Homepage
            initialGameMode="x-sudoku"
            showHomeContent={false}
            sideContent={
                <aside
                    aria-label="Sudoku variants"
                    className="w-full max-w-[720px] flex-shrink-0 text-left lg:max-w-[340px] xl:max-w-[380px]"
                >
                    <SudokuVariantsWidget layout="sidebar" currentVariant="x-sudoku" />
                </aside>
            }
            pageHeading={
                <h1 className="mb-4 self-start text-left text-xl font-semibold text-gray-700 dark:text-gray-100">
                    Try Diagonal Sudoku aka X Sudoku Online
                </h1>
            }
        />
    );
}