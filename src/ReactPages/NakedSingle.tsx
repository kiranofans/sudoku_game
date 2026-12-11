import TechniqueTemplate from "@/components/TechniqueTemplate";
import { ThemeProvider } from "@/components/ThemeContext";
import Layout from "@/components/Layout";
import { CandidateBox } from "@/components/SmallUiWidgets";
export default function NakedSingle() {
    return (
        <ThemeProvider>
            <Layout>
                <main className="sudoku-app" style={{ width: '100%', padding: '4rem 2rem 6rem', maxWidth: '900px', textAlign: 'left', flex: '1 0 auto' }}>
                    <TechniqueTemplate title={"Naked Single"}
                        badgeTitle={"Beginner Technique"}
                        intro="A naked single is a cell that has only one possible digit left. Every other digit is already in the cell’s row, column, or 3×3 box, so the remaining digit must go there."
                        breadcrumbs={[
                            { label: 'Home', href: '/' },
                            { label: 'Sudoku Tips', href: '/sudokuTips/#beginner' },
                            { label: 'Naked Singles' },
                        ]}

                        hero={{
                            diagram: (
                                // <NakedSingleDiagram cells={[]} idPrefix={""} title={""} desc={""} />
                                <CandidateBox cells={[
                                    { given: 3 },
                                    { candidates: [2, 4, 5] },
                                    { given: 9 },
                                    { candidates: [2, 4, 8] },
                                    { given: 1 },
                                    { candidates: [7] },
                                    { given: 6 },
                                    { candidates: [2, 5, 7, 8] },
                                    { candidates: [4, 5, 8] },
                                ]}
                                    target={5} digit={7}
                                    idPrefix={"naked-single-box"}
                                    title={""}
                                    desc={"A 3×3 box with four filled cells and five empty cells showing pencil marks. The cell on the right of the middle row lists only the digit 7, so it must be 7."} />
                            ),
                            caption: "The highlighted cell has only one candidate left, so it must be 7."
                        }}

                        sections={{
                            whatIs: {
                                title: "What is Naked Single in Sudoku?",
                                paragraphs: [
                                    "A naked single is a cell with exactly one candidate. A candidate is a digit that could still go in the cell without repeating in its row, column, or 3×3 box. When only one candidate is left, the digit is “naked”: you can read it straight off the cell without searching anywhere else.",
                                    "A naked single looks at the cell and asks what it can hold. A hidden single looks at a digit and asks where it can go. A full house is also a naked single, because the last empty cell in a unit can hold only one digit. Most naked singles appear in units that still have several empty cells.",
                                    "A cell “sees” three groups of digits, and each group removes candidates:",
                                ],
                                list: [
                                    "Its row: any digit already in the row is ruled out.",
                                    "Its column: any digit already in the column is ruled out.",
                                    "Its 3×3 box: any digit already in the box is ruled out.",
                                ]
                            },

                            howToApply: {
                                title: "How to Apply it?",
                                description: "Check one empty cell at a time, or fill in pencil marks and look for a cell that has just one number.",
                                steps: [
                                    "Pick an empty cell. Cells in crowded rows, columns, or boxes are good places to start.",
                                    "Note the digits already in the cell’s row.",
                                    "Add the digits in the cell’s column and in its 3×3 box.",
                                    "Cross those digits out of 1 to 9. If exactly one digit is left, you have a naked single.",
                                    "Write that digit in the cell. If two or more digits remain, leave the cell and try another one.",
                                    "With pencil marks, scan for cells that contain a single number. After each placement, remove that digit from the candidates in the same row, column, and box. This often creates the next naked single.",
                                ]
                            },
                            workedExample: {
                                title: "Worked Example",
                                paragraphs: [
                                    "Example 1: pencil marks (the diagram at the top of this page). In the 3×3 box, the cell on the right of the middle row has only one candidate, a 7. It is a naked single, so the 7 goes there. The cell in the bottom middle also lists a 7, which shows the difference from a hidden single: the 7 is not the only place for that digit in the box, but it is the only digit this cell can hold.",
                                    "Example 2: checking the whole grid (the diagram below). Take the center cell. Its row already has a 1 and a 2. Its column has a 3 and a 4. Its 3×3 box has a 5, 6, 7, and 8. Together they rule out every digit from 1 to 8, so the cell must be 9.",
                                ],
                                diagram: (
                                    <NakedSingleDiagram
                                        idPrefix="naked-single-grid"
                                        box={4}
                                        title="A naked single in the center cell of a Sudoku grid"
                                        desc="The center cell sees a 1 and 2 in its row, a 3 and 4 in its column, and 5, 6, 7, and 8 in its box. The only digit left for the cell is 9."
                                        bands={[
                                            { axis: 'row', index: 5 },
                                            { axis: 'col', index: 5 },
                                        ]}
                                        cells={[
                                            { r: 5, c: 1, v: 1, tone: 'key' },
                                            { r: 5, c: 8, v: 2, tone: 'key' },
                                            { r: 1, c: 5, v: 3, tone: 'key' },
                                            { r: 8, c: 5, v: 4, tone: 'key' },
                                            { r: 4, c: 4, v: 5, tone: 'key' },
                                            { r: 6, c: 6, v: 6, tone: 'key' },
                                            { r: 4, c: 6, v: 7, tone: 'key' },
                                            { r: 6, c: 4, v: 8, tone: 'key' },
                                            { r: 5, c: 5, v: 9, tone: 'target' },
                                        ]}
                                    />
                                ),
                                diagramCaption: "The row (1, 2), the column (3, 4), and the outlined box (5, 6, 7, 8) rule out every digit from 1 to 8. Only 9 is left for the highlighted cell.",
                                note: "After you place a digit, check the empty cells in its row, column, and box. Each one has one candidate fewer, so another naked single may be waiting there.",
                                noteIcon: "✏️"
                            },
                            commonMistakes: {
                                title: "Common Mistakes to Avoid",
                                description: "Keep these points in mind when you look for naked singles:",
                                items: [
                                    "Forgetting one of the three groups. A digit in the box but not in the row or column is easy to miss, so check the row, column, and box every time.",
                                    "Trusting old pencil marks. After each placement, remove the new digit from the affected candidates, or you will miss naked singles.",
                                    "Calling a cell a naked single when two candidates remain. If any other digit is still possible, the cell is not a naked single.",
                                    "Guessing between two candidates. A naked single is forced by logic. If a cell has two options, move on to another cell.",
                                    "Ignoring the hidden single view. A cell can have several candidates and still be the only place for a digit, so check both ways.",
                                ]
                            }
                        }} />
                </main>
            </Layout>
        </ThemeProvider>
    );
}

const CELL = 40;

export type Band = { axis: 'row' | 'col'; index: number }; // 1-based
export type GridCell = { r: number; c: number; v: number; tone?: 'key' | 'target' }; // 1-based

interface SudokuGridProps {
    cells: GridCell[];
    bands?: Band[]; // rows/columns tinted blue
    box?: number; // 0–8, left to right, top to bottom: outlined 3×3 box
    idPrefix: string; // must be unique on the page
    title: string;
    desc: string;
}

/** A 9×9 grid with optional tinted rows/columns, an outlined box and highlighted digits. */
export function NakedSingleDiagram({ cells, bands = [], box, idPrefix, title, desc }: SudokuGridProps) {
    const lines = Array.from({ length: 10 }, (_, i) => i);

    return (
        <svg
            viewBox="-2 -2 364 364"
            className="mx-auto h-auto w-full max-w-[220px] text-gray-700 dark:text-gray-200"
            role="img"
            aria-labelledby={`${idPrefix}-title ${idPrefix}-desc`}
        >
            <title id={`${idPrefix}-title`}>{title}</title>
            <desc id={`${idPrefix}-desc`}>{desc}</desc>

            {bands.map(({ axis, index }) => (
                <rect
                    key={`${axis}-${index}`}
                    x={axis === 'col' ? (index - 1) * CELL : 0}
                    y={axis === 'row' ? (index - 1) * CELL : 0}
                    width={axis === 'col' ? CELL : 360}
                    height={axis === 'row' ? CELL : 360}
                    className="fill-sky-100 dark:fill-sky-900/40"
                />
            ))}

            {cells
                .filter((cell) => cell.tone === 'target')
                .map((cell) => (
                    <rect
                        key={`target-${cell.r}-${cell.c}`}
                        x={(cell.c - 1) * CELL}
                        y={(cell.r - 1) * CELL}
                        width={CELL}
                        height={CELL}
                        className="fill-amber-200 dark:fill-amber-700/70"
                    />
                ))}

            {lines.map((i) => (
                <g key={`line-${i}`}>
                    <line x1={i * CELL} y1="0" x2={i * CELL} y2="360" stroke="currentColor" strokeWidth={i % 3 === 0 ? 3 : 1} />
                    <line x1="0" y1={i * CELL} x2="360" y2={i * CELL} stroke="currentColor" strokeWidth={i % 3 === 0 ? 3 : 1} />
                </g>
            ))}

            {box !== undefined && (
                <rect
                    x={(box % 3) * 3 * CELL}
                    y={Math.floor(box / 3) * 3 * CELL}
                    width={3 * CELL}
                    height={3 * CELL}
                    fill="none"
                    strokeWidth="4"
                    className="stroke-amber-500"
                />
            )}

            {cells.map((cell) => (
                <text
                    key={`digit-${cell.r}-${cell.c}`}
                    x={(cell.c - 1) * CELL + CELL / 2}
                    y={(cell.r - 1) * CELL + CELL / 2 + 1}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className={
                        cell.tone === 'key'
                            ? 'fill-sky-700 text-xl font-bold dark:fill-sky-300'
                            : cell.tone === 'target'
                                ? 'fill-amber-800 text-xl font-bold dark:fill-amber-200'
                                : 'fill-current text-xl font-semibold'
                    }
                >
                    {cell.v}
                </text>
            ))}
        </svg>
    );
}