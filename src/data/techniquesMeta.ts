// src/data/techniqueMeta.ts
// One title + description + canonical path per page. Paths use the trailing slash
// because that is the URL your server returns with HTTP 200 (the no-slash URL gets a 308).

export interface PageMeta {
    title: string;
    description: string;
    path: string;
}

export const techniqueMeta: Record<string, PageMeta> = {
    tipsHub: {
        title: 'Sudoku Tips & Strategies | Sudoku Plays',
        description: 'Sudoku tips from beginner to advanced: scanning, singles, subsets, wings, and coloring, with diagrams and worked examples for every technique.',
        path: '/sudokuTips/',
    },
    crossHatching: {
        title: 'Cross-Hatching Sudoku Technique | Sudoku Plays',
        description: 'Learn cross-hatching, the beginner scanning technique that finds where a digit must go in a 3×3 box. Includes a worked example and common mistakes.',
        path: '/crossHatching/',
    },
    counting: {
        title: 'Counting (Full House) Sudoku Technique | Sudoku Plays',
        description: 'Learn the counting technique, also called a full house: find the one missing digit in a row, column, or box. Steps, diagram, and common mistakes.',
        path: '/counting/',
    },
    hiddenSingle: {
        title: 'Hidden Single Sudoku Technique | Sudoku Plays',
        description: 'Learn the hidden single technique: find the one cell where a digit can go in a row, column, or box, with diagrams and worked examples.',
        path: '/hiddenSingle/',
    },
    nakedSingle: {
        title: 'Naked Single Sudoku Technique | Sudoku Plays',
        description: 'Learn the naked single technique: spot a cell that has only one possible digit left. Step-by-step guide with diagrams and common mistakes.',
        path: '/nakedSingle/',
    },
    nakedSubsets: {
        title: 'Naked Pairs and Triples in Sudoku | Sudoku Plays',
        description: 'Learn naked pairs and triples: spot them with pencil marks and remove candidates from the rest of the unit. Diagrams and worked examples.',
        path: '/nakedSubsets/',
    },
    hiddenSubsets: {
        title: 'Hidden Pairs and Triples in Sudoku | Sudoku Plays',
        description: 'Learn hidden pairs and triples: find digits confined to a few cells and clear the other candidates. Step-by-step guide with diagrams.',
        path: '/hiddenSubsets/',
    },
    pointingClaiming: {
        title: 'Pointing and Claiming in Sudoku | Sudoku Plays',
        description: 'Learn pointing and claiming (locked candidates): use box and line overlaps to eliminate candidates. Diagrams, steps, and common mistakes.',
        path: '/pointingClaiming/',
    },
    xWing: {
        title: 'X-Wing Sudoku Technique | Sudoku Plays',
        description: 'Learn the X-Wing technique: find the four-cell rectangle that removes a digit from two columns or rows. Diagrams and worked examples.',
        path: '/xWing/',
    },
    xyzWing: {
        title: 'XY-Wing and XYZ-Wing in Sudoku | Sudoku Plays',
        description: 'Learn XY-Wing and XYZ-Wing: chain cells with two or three candidates to eliminate a digit. Step-by-step guide with diagrams and examples.',
        path: '/xyzWing/',
    },
    skyscraper: {
        title: 'Skyscraper Sudoku Technique | Sudoku Plays',
        description: 'Learn the Skyscraper technique: link two strong links of one digit to eliminate candidates at the roof. Diagrams, steps, and common mistakes.',
        path: '/skyscraper/',
    },
    twoStringKite: {
        title: 'Two-String Kite Sudoku Technique | Sudoku Plays',
        description: 'Learn the Two-String Kite technique: link a row and a column through a box to eliminate a digit. Diagrams, steps, and worked examples.',
        path: '/twoStringKite/',
    },
    simpleColoring: {
        title: 'Simple Coloring Sudoku Technique | Sudoku Plays',
        description: 'Learn Simple Coloring: track one digit through conjugate pairs to find color wraps and color traps. Diagrams, steps, and worked examples.',
        path: '/simpleColoring/',
    },
};