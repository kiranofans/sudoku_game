export type SudokuVariantGuideData = {
    guideTitle: string;
    guideDescription: string;
    href: string;
};

export default function useXsudokuGuide(): SudokuVariantGuideData {
    return {
        guideTitle: 'Diagonal Sudoku (X Sudoku) Guide',
        guideDescription: 'Follow the standard Sudoku rules, and make sure both long diagonals contain 1–9 exactly once.',
        href: '/sudokuVariants',
    };
}