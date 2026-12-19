export type SudokuVariantGuideData = {
    guideTitle: string;
    guideDescription: string;
    href: string;
    sections: {
        title: string;
        paragraphs?: {
            title: string;
            content: string;
            icon?: string;
        }[];
        bullets?: string[];
        steps?: string[];
        outcomes?: {
            win: {
                title: string;
                description: string;
            };
            lose: {
                title: string;
                description: string;
            };
        };
    }[];
};

export default function useXsudokuGuide(): SudokuVariantGuideData {
    return {
        guideTitle: 'Diagonal Sudoku (X Sudoku) Guide',
        guideDescription:
            'X Sudoku uses the familiar 9×9 Sudoku grid with one extra rule: each of its two long diagonals must also contain every digit from 1 to 9 exactly once.',
        href: '/sudokuVariants/',
        sections: [
            {
                title: 'The X Sudoku Rules',
                paragraphs: [
                    {
                        title: 'Classic Sudoku',
                        content:
                            'Fill the grid so that every row, every column, and every 3×3 box contains the digits 1–9 without repetition.',
                        icon: '1–9',
                    },
                    {
                        title: 'The Two Diagonals',
                        content:
                            'The top-left to bottom-right diagonal and the top-right to bottom-left diagonal must each contain 1–9 exactly once.',
                        icon: '×',
                    },
                    {
                        title: 'The Center Cell',
                        content:
                            'The center belongs to both diagonals, as well as its row, column, and 3×3 box. Its value must be valid in every one of those units.',
                        icon: '✦',
                    },
                ],
            },
            {
                title: 'A Practical Solving Routine',
                steps: [
                    'Scan rows, columns, and 3×3 boxes for missing digits, just as you would in classic Sudoku.',
                    'Check both diagonals for missing digits. On the board, consider a digit only in cells where it is not already present in that row, column, box, or diagonal.',
                    'Place a digit when a cell has only one legal candidate, or when a digit has only one possible location in a row, column, box, or diagonal.',
                    'After every placement, update the affected row, column, box, and any diagonal crossing that cell, then repeat the scan.',
                ],
            },
            {
                title: 'X Sudoku Solving Tips',
                bullets: [
                    'Treat each long diagonal like another Sudoku unit: note its missing digits and eliminate candidates that conflict with them.',
                    'Look for diagonal singles. A digit may have only one available position on a diagonal even when several positions remain in its row or box.',
                    'Give the center cell extra attention because it is shared by both diagonals. A candidate there must be allowed on both diagonals.',
                    'Use candidate notes to track possibilities, and prefer logical eliminations over guessing.',
                ],
            },
            {
                title: 'Complete X Sudoku',
                outcomes: {
                    win: {
                        title: 'You Win',
                        description:
                            'Fill all 81 cells correctly. Every row, column, 3×3 box, and both long diagonals must contain the digits 1–9 exactly once.',
                    },
                    lose: {
                        title: 'You Lose',
                        description:
                            'The game ends when you reach 10 mistakes. Incorrect entries appear in red, so correct them before mistakes add up.',
                    },
                },
            },
        ],
    };
}