import Layout from '@/components/Layout';
import { ThemeProvider } from '@/components/ThemeContext';
import TechniquePage from '@/components/TechniqueTemplate';
import "../styles.css";
import { BoxCell } from '@/components/SmallUiWidgets';

export default function HiddenSubsets() {
    return (
        <ThemeProvider>
            <Layout>
                <main className="sudoku-app" style={{ width: '100%', padding: '4rem 2rem 6rem', maxWidth: '900px', textAlign: 'left', flex: '1 0 auto' }}>
                    <TechniquePage
                        title={'Hidden Subsets: Pairs and Triples'}
                        badgeTitle={'Intermediate Technique'}
                        badgeIcon={'🕵️'}
                        hero={{
                            diagram: (
                                <SubsetBox
                                    idPrefix="hidden-pair-box"
                                    title="A hidden pair in a Sudoku box"
                                    desc="A 3×3 box with three filled cells and six empty cells showing pencil marks. The digits 4 and 8 appear only in the middle-left and bottom-right cells, so every other candidate is struck out of those two cells."
                                    subset={[3, 8]}
                                    keyDigits={[4, 8]}
                                    eliminated={[
                                        { cell: 3, digit: 3 },
                                        { cell: 3, digit: 5 },
                                        { cell: 3, digit: 9 },
                                        { cell: 8, digit: 5 },
                                        { cell: 8, digit: 7 },
                                    ]}
                                    cells={[
                                        { given: 2 },
                                        { candidates: [3, 5, 7, 9] },
                                        { given: 6 },
                                        { candidates: [3, 4, 5, 8, 9] },
                                        { given: 1 },
                                        { candidates: [3, 5, 7, 9] },
                                        { candidates: [5, 7, 9] },
                                        { candidates: [3, 7, 9] },
                                        { candidates: [4, 5, 7, 8] },
                                    ]}
                                />
                            ),
                            caption: "The digits 4 and 8 fit in only the two highlighted cells, so every other candidate is struck out of those cells."
                        }}
                        intro={"A hidden subset is a group of digits that can go in only that many cells of a row, column, or box. Those cells must hold those digits, so you can remove every other candidate from them."}
                        breadcrumbs={[
                            { label: 'Home', href: '/' },
                            { label: 'Sudoku Tips', href: '/sudokuTips/#intermediate' },
                            { label: 'Hidden Subsets' },
                        ]}
                        sections={{
                            whatIs: {
                                title: 'What Are Hidden Subsets in Sudoku?',
                                paragraphs: [
                                    "A hidden subset is a group of N digits that can appear as candidates in only N cells of one row, column, or 3×3 box. The digits are “hidden” because those cells also list other candidates that disguise the pattern.",
                                    "The logic is the reverse of a naked subset. If the digits 4 and 8 can go in only two cells of a unit, those two cells must hold 4 and 8 between them, or one of the digits would have nowhere to go. So every other candidate in those two cells can be removed. A naked subset removes its digits from other cells, while a hidden subset removes other digits from its own cells.",
                                    "Hidden subsets come in three common sizes:",
                                ],
                                list: [
                                    "Hidden pair: two digits that fit in only two cells of the unit.",
                                    "Hidden triple: three digits that fit in only three cells. Each cell may hold only some of the three digits.",
                                    "Hidden quad: four digits that fit in only four cells. It is rare, and usually easier to find as a naked subset in the remaining cells.",
                                ],
                            },
                            howToApply: {
                                title: 'How to Find and Use Hidden Subsets',
                                description: "Hidden subsets are easiest to find in a unit with many empty cells and complete pencil marks. Work through one row, column, or box at a time.",
                                steps: [
                                    "Fill in pencil marks for every empty cell in the unit, and update them after each placement.",
                                    "List where each missing digit can go in the unit: which cells still hold a 1, which hold a 2, and so on.",
                                    "Look for digits that fit in only two or three cells. A digit that fits in a single cell is a hidden single, so deal with those first.",
                                    "For a pair, find two digits that share exactly the same two cells. For a triple, find three digits whose possible cells, taken together, add up to only three cells.",
                                    "Check the count. The cells must number exactly as many as the digits. If any of the digits also appears in another cell of the unit, there is no hidden subset.",
                                    "Remove every other candidate from those cells. They keep only the hidden digits.",
                                    "Look for new results. The reduced cells often form a naked pair or triple, and the eliminations may leave a single you can place.",
                                ]
                            },
                            workedExample: {
                                title: 'Worked Examples',
                                paragraphs: [
                                    "Example 1: a hidden pair (the diagram at the top of this page). In this box, the digits 4 and 8 appear as candidates in only two cells: the middle-left cell and the bottom-right cell. No other cell can hold a 4 or an 8, so these two cells must take them. Strike the 3, 5, and 9 from the middle-left cell and the 5 and 7 from the bottom-right cell. Both cells are left with just 4 and 8.",
                                    "Example 2: a hidden triple (the diagram below). Here the digits 2, 6, and 8 appear only in the top-right, center, and bottom-left cells. The 2 fits in the top-right and bottom-left cells, the 6 in the top-right and center cells, and the 8 in the center and bottom-left cells. Together they must fill those three cells, so strike the 3 and 5 from the top-right cell, the 4, 5, and 7 from the center cell, and the 3 and 4 from the bottom-left cell. The three cells are left with 2 and 6, 6 and 8, and 2 and 8.",
                                ],
                                diagram: (
                                    <SubsetBox
                                        idPrefix="hidden-triple-box"
                                        title="A hidden triple in a Sudoku box"
                                        desc="A 3×3 box with two filled cells and seven empty cells showing pencil marks. The digits 2, 6, and 8 appear only in the top-right, center, and bottom-left cells, so every other candidate is struck out of those three cells."
                                        subset={[2, 4, 6]}
                                        keyDigits={[2, 6, 8]}
                                        eliminated={[
                                            { cell: 2, digit: 3 },
                                            { cell: 2, digit: 5 },
                                            { cell: 4, digit: 4 },
                                            { cell: 4, digit: 5 },
                                            { cell: 4, digit: 7 },
                                            { cell: 6, digit: 3 },
                                            { cell: 6, digit: 4 },
                                        ]}
                                        cells={[
                                            { given: 1 },
                                            { candidates: [3, 5, 7] },
                                            { candidates: [2, 3, 5, 6] },
                                            { candidates: [4, 5, 7] },
                                            { candidates: [4, 5, 6, 7, 8] },
                                            { candidates: [3, 4, 7] },
                                            { candidates: [2, 3, 4, 8] },
                                            { candidates: [3, 4, 5] },
                                            { given: 9 },
                                        ]}
                                    />
                                ),
                                diagramCaption: "The digits 2, 6, and 8 fit in only the three highlighted cells, so every other candidate is struck out of them.",
                                note: "A hidden subset is the mirror of a naked subset in the rest of the unit. In the second example, the four other empty cells use only 3, 4, 5, and 7, which is a naked quad. The hidden version is much easier to spot.",
                                noteIcon: "🕵️"
                            },
                            commonMistakes: {
                                title: 'Common Mistakes to Avoid',
                                description: "Keep these points in mind when you look for hidden subsets:",
                                items: [
                                    "Working from incomplete pencil marks. One missing candidate can create a false subset or hide a real one, so fill in and update every cell in the unit first.",
                                    "Miscounting. N hidden digits must fit in exactly N cells. If any of the digits also fits in one more cell, there is no hidden subset.",
                                    "Removing the hidden digits instead of the other candidates. The hidden digits stay in their cells, and only the other candidates in those cells are removed.",
                                    "Treating a hidden single as a hidden pair. A digit that fits in only one cell goes straight into that cell, so check for hidden singles first.",
                                    "Expecting the cells to look alike. In a hidden triple, each cell may hold only some of the three digits.",
                                    "Mixing up naked and hidden subsets. A naked subset removes its digits from the other cells. A hidden subset removes the other digits from its own cells.",
                                ]
                            }
                        }} />
                </main >
            </Layout >
        </ThemeProvider >
    );
}

const S = 100; // cell size in SVG units

export type Elimination = { cell: number; digit: number };

interface SubsetBoxProps {
    cells: BoxCell[]; // 9 cells, left to right, top to bottom
    subset: number[]; // 0–8: cells that form the naked pair/triple (highlighted)
    eliminated?: Elimination[]; // candidates to strike out
    keyDigits?: number[]; // hidden subsets: only these digits are emphasized in the subset cells
    idPrefix: string; // must be unique on the page
    title: string;
    desc: string;
}

/** A 3×3 box with pencil marks: the naked subset is highlighted, eliminated candidates are struck out. */
export function SubsetBox({ cells, subset, eliminated = [], keyDigits, idPrefix, title, desc }: SubsetBoxProps) {
    const lines = [0, 1, 2, 3];

    return (
        <svg
            viewBox="-2 -2 304 304"
            className="mx-auto h-auto w-full max-w-[280px] text-gray-700 dark:text-gray-200"
            role="img"
            aria-labelledby={`${idPrefix}-title ${idPrefix}-desc`}
        >
            <title id={`${idPrefix}-title`}>{title}</title>
            <desc id={`${idPrefix}-desc`}>{desc}</desc>

            {subset.map((i) => (
                <rect
                    key={`subset-${i}`}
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
                            const tx = x + 24 + ((d - 1) % 3) * 26;
                            const ty = y + 24 + Math.floor((d - 1) / 3) * 26;
                            const inSubset = subset.includes(i);
                            const isEliminated = eliminated.some((e) => e.cell === i && e.digit === d);
                            const isKey = inSubset && !isEliminated && (!keyDigits || keyDigits.includes(d));

                            return (
                                <g key={`cand-${i}-${d}`}>
                                    <text
                                        x={tx}
                                        y={ty}
                                        textAnchor="middle"
                                        dominantBaseline="central"
                                        className={
                                            isKey
                                                ? 'fill-sky-700 text-lg font-bold dark:fill-sky-300'
                                                : isEliminated
                                                    ? 'fill-rose-600 text-sm font-semibold dark:fill-rose-400'
                                                    : 'fill-current text-sm opacity-70'
                                        }
                                    >
                                        {d}
                                    </text>
                                    {isEliminated && (
                                        <line
                                            x1={tx - 8}
                                            y1={ty}
                                            x2={tx + 8}
                                            y2={ty}
                                            strokeWidth="2"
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

