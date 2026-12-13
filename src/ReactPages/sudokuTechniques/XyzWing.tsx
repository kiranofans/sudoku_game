import Layout from '@/components/Layout';
import { ThemeProvider } from '@/components/ThemeContext';
import TechniquePage from '@/components/TechniqueTemplate';

export default function XYZWing() {
    return (
        <ThemeProvider>
            <Layout>
                <main className="sudoku-app" style={{ width: '100%', padding: '4rem 2rem 6rem', maxWidth: '900px', textAlign: 'left', flex: '1 0 auto' }}>
                    <TechniquePage
                        title={'XY-Wing and XYZ-Wing'}
                        badgeTitle={'Advanced Technique'}
                        badgeIcon={'🪽'}
                        hero={{
                            diagram: (
                                <WingGrid
                                    idPrefix="xy-wing-grid"
                                    z={3}
                                    title="An XY-Wing in a Sudoku grid"
                                    desc="A Sudoku grid with a pivot cell in the center holding 1 and 2. A pincer in the same row holds 1 and 3, and a pincer in the same column holds 2 and 3. The cell in row 2, column 8 sees both pincers, so the 3 is struck out of it."
                                    links={[[[5, 5], [5, 8]], [[5, 5], [2, 5]]]}
                                    cells={[
                                        { r: 5, c: 5, candidates: [1, 2], role: 'wing' },
                                        { r: 5, c: 8, candidates: [1, 3], role: 'wing' },
                                        { r: 2, c: 5, candidates: [2, 3], role: 'wing' },
                                        { r: 2, c: 8, candidates: [3, 8], role: 'target' },
                                        { r: 1, c: 2, candidates: [4, 6], role: 'context' },
                                        { r: 3, c: 3, candidates: [5, 9], role: 'context' },
                                        { r: 7, c: 4, candidates: [4, 7], role: 'context' },
                                        { r: 8, c: 1, candidates: [6, 9], role: 'context' },
                                        { r: 9, c: 9, candidates: [2, 5], role: 'context' },
                                    ]}
                                />
                            ),
                            caption: "Only the cells that matter show their pencil marks. A 3 must end up in one of the two pincers, so the 3 is struck out of the cell that sees both."
                        }}
                        intro={"XY-Wing and XYZ-Wing use a short chain of cells with two or three candidates each. Whichever way the chain resolves, one digit ends up in one of its end cells, so any cell that sees them all cannot hold that digit."}
                        breadcrumbs={[
                            { label: 'Home', href: '/' },
                            { label: 'Sudoku Tips', href: '/sudokuTips/#advanced' },
                            { label: 'XY-Wing and XYZ-Wing' },
                        ]}
                        sections={{
                            whatIs: {
                                title: 'What Are XY-Wing and XYZ-Wing in Sudoku?',
                                paragraphs: [
                                    "An XY-Wing uses three cells and three digits, which we will call X, Y, and Z. The pivot holds exactly X and Y. It sees two pincer cells: one holds X and Z, and the other holds Y and Z. Each of the three cells has only two candidates. The pincers do not need to see each other.",
                                    "The logic is a short chain of “if… then” steps. If the pivot is X, the first pincer cannot be X, so it must be Z. If the pivot is Y, the second pincer cannot be Y, so it must be Z. Either way, one of the pincers is Z. Any cell that sees both pincers cannot be Z, so you can remove Z from it.",
                                    "An XYZ-Wing is a close relative. The pivot holds all three digits, X, Y, and Z, and the pincers hold X and Z, and Y and Z, as before. The reasoning has one extra case: if the pivot is Z, then the pivot itself holds Z. So Z always lands in the pivot or in one of the pincers. That is why the cell you clear must see all three cells.",
                                    "Here is how the two wings compare:",
                                ],
                                list: [
                                    "XY-Wing: the pivot has two candidates (X and Y). Remove Z from every cell that sees both pincers.",
                                    "XYZ-Wing: the pivot has three candidates (X, Y, and Z). Remove Z only from cells that see the pivot and both pincers. These cells are fewer, and they are usually in the box or line the pivot shares with a pincer.",
                                    "In both wings, the pivot sees both pincers, and the two pincers share the digit Z.",
                                ],
                            },
                            howToApply: {
                                title: 'How to Find XY-Wing and XYZ-Wing',
                                description: "Wings need complete pencil marks. Start by looking for cells with only two candidates, since they are the easiest to chain.",
                                steps: [
                                    "Fill in pencil marks for every empty cell, and update them after each placement.",
                                    "XY-Wing: pick a cell with exactly two candidates, X and Y, as the pivot.",
                                    "Find two cells that see the pivot (in its row, column, or box) and have exactly two candidates each: one holds X and Z, the other holds Y and Z. The digit Z must be the same in both.",
                                    "Find the cells that see both pincers, and remove Z from every one of them that has it.",
                                    "XYZ-Wing: pick a cell with exactly three candidates, X, Y, and Z, as the pivot. Look for pincers that see the pivot and hold X and Z, and Y and Z. Remove Z only from cells that see the pivot and both pincers.",
                                    "Test the chain by hand. Set the pivot to each of its candidates in turn, and check that Z ends up in a wing cell every time. If one case fails, it is not a wing.",
                                    "Look for new results. The cell you clear often becomes a single.",
                                ]
                            },
                            workedExample: {
                                title: 'Worked Examples',
                                paragraphs: [
                                    "Example 1: an XY-Wing (the diagram at the top of this page). The pivot in the center cell holds 1 and 2. It sees two pincers: the cell in its row, in column 8, holds 1 and 3, and the cell in its column, in row 2, holds 2 and 3. Test both cases. If the pivot is 1, the pincer in its row cannot be 1, so it is 3. If the pivot is 2, the pincer in its column cannot be 2, so it is 3. Either way, one pincer is a 3. The cell in row 2, column 8 sees both pincers, so it cannot be 3. Strike the 3, and that cell is left with 8.",
                                    "Example 2: an XYZ-Wing (the diagram below). The pivot in the top-left box holds 1, 2, and 3. One pincer, in the same box, holds 1 and 3. The other pincer, further down the pivot’s column, holds 2 and 3. Test all three cases. If the pivot is 3, the cell above it cannot be 3. If the pivot is 1, the box pincer must be 3. If the pivot is 2, the column pincer must be 3. In every case a 3 sits in one of the three wing cells, and the cell above the pivot sees all of them, so it cannot be 3. Strike the 3, and that cell is left with 9.",
                                ],
                                diagram: (
                                    <WingGrid
                                        idPrefix="xyz-wing-grid"
                                        z={3}
                                        title="An XYZ-Wing in a Sudoku grid"
                                        desc="A Sudoku grid with a pivot cell in the top-left box holding 1, 2, and 3. A pincer in the same box holds 1 and 3, and a pincer in the same column holds 2 and 3. The cell above the pivot sees all three cells, so the 3 is struck out of it."
                                        cells={[
                                            { r: 2, c: 2, candidates: [1, 2, 3], role: 'wing' },
                                            { r: 3, c: 1, candidates: [1, 3], role: 'wing' },
                                            { r: 7, c: 2, candidates: [2, 3], role: 'wing' },
                                            { r: 1, c: 2, candidates: [3, 9], role: 'target' },
                                            { r: 5, c: 5, candidates: [4, 8], role: 'context' },
                                            { r: 4, c: 8, candidates: [6, 7], role: 'context' },
                                            { r: 6, c: 3, candidates: [5, 9], role: 'context' },
                                            { r: 8, c: 7, candidates: [1, 5], role: 'context' },
                                            { r: 9, c: 9, candidates: [2, 6], role: 'context' },
                                        ]}
                                    />
                                ),
                                diagramCaption: "The pivot holds 1, 2, and 3. A 3 must sit in the pivot or in one of the pincers, so the 3 is struck out of the cell that sees all three.",
                                note: "A quick test for any wing: set the pivot to each of its candidates in turn. If the shared digit always ends up in one of the wing cells, no cell that sees all of those cells can hold it.",
                                noteIcon: "🧪"
                            },
                            commonMistakes: {
                                title: 'Common Mistakes to Avoid',
                                description: "Keep these points in mind when you look for wings:",
                                items: [
                                    "Using a pivot with the wrong number of candidates. In an XY-Wing the pivot has exactly two candidates, and in an XYZ-Wing it has exactly three.",
                                    "Using different Z digits. Both pincers must share the same Z, and in an XY-Wing the pivot must not contain it.",
                                    "Forgetting that the pivot must see both pincers. If a pincer does not see the pivot, the chain breaks.",
                                    "Removing Z from cells that see only one pincer. A cell must see both pincers, and for an XYZ-Wing it must also see the pivot.",
                                    "Expecting the pincers to see each other. They usually do not, and they do not need to.",
                                    "Skipping the hand test. Set the pivot to each of its candidates in turn, and make sure Z lands in a wing cell every time.",
                                ]
                            }
                        }} />
                </main >
            </Layout >
        </ThemeProvider >
    );
}

type Pos = [row: number, col: number]; // 1-based

export type WingCell = {
    r: number;
    c: number;
    candidates: number[]; // up to 3 digits
    role: 'wing' | 'target' | 'context';
};

const CELL = 48;

interface WingGridProps {
    cells: WingCell[]; // only the cells you want to show pencil marks for
    z: number; // the shared digit: emphasized in the wing cells, struck out in the target
    links?: Array<[Pos, Pos]>; // dashed lines from the pivot to the pincers
    idPrefix: string; // must be unique on the page
    title: string;
    desc: string;
}

/** A 9×9 grid that shows pencil marks for the cells of an XY-Wing or XYZ-Wing. */
export function WingGrid({ cells, z, links = [], idPrefix, title, desc }: WingGridProps) {
    const lines = Array.from({ length: 10 }, (_, i) => i);
    const size = 9 * CELL;
    const cx = (c: number) => (c - 1) * CELL + CELL / 2;
    const cy = (r: number) => (r - 1) * CELL + CELL / 2 + 1;

    return (
        <svg
            viewBox={`-2 -2 ${size + 4} ${size + 4}`}
            className="mx-auto h-auto w-full max-w-[280px] text-gray-700 dark:text-gray-200"
            role="img"
            aria-labelledby={`${idPrefix}-title ${idPrefix}-desc`}
        >
            <title id={`${idPrefix}-title`}>{title}</title>
            <desc id={`${idPrefix}-desc`}>{desc}</desc>

            {cells
                .filter((cell) => cell.role !== 'context')
                .map((cell) => (
                    <rect
                        key={`bg-${cell.r}-${cell.c}`}
                        x={(cell.c - 1) * CELL}
                        y={(cell.r - 1) * CELL}
                        width={CELL}
                        height={CELL}
                        className={
                            cell.role === 'wing'
                                ? 'fill-amber-100 dark:fill-amber-900/60'
                                : 'fill-rose-100 dark:fill-rose-900/40'
                        }
                    />
                ))}

            {lines.map((i) => (
                <g key={`line-${i}`}>
                    <line x1={i * CELL} y1="0" x2={i * CELL} y2={size} stroke="currentColor" strokeWidth={i % 3 === 0 ? 3 : 1} />
                    <line x1="0" y1={i * CELL} x2={size} y2={i * CELL} stroke="currentColor" strokeWidth={i % 3 === 0 ? 3 : 1} />
                </g>
            ))}

            {links.map(([[r1, c1], [r2, c2]]) => (
                <line
                    key={`link-${r1}-${c1}-${r2}-${c2}`}
                    x1={cx(c1)}
                    y1={cy(r1)}
                    x2={cx(c2)}
                    y2={cy(r2)}
                    strokeWidth="2"
                    strokeDasharray="6 4"
                    className="stroke-sky-700 dark:stroke-sky-300"
                />
            ))}

            {cells.map((cell) =>
                cell.candidates.map((d, i) => {
                    const x = cx(cell.c) + (i - (cell.candidates.length - 1) / 2) * 15;
                    const y = cy(cell.r);
                    const isZ = d === z;
                    const struck = cell.role === 'target' && isZ;

                    return (
                        <g key={`cand-${cell.r}-${cell.c}-${d}`}>
                            <text
                                x={x}
                                y={y}
                                textAnchor="middle"
                                dominantBaseline="central"
                                className={
                                    cell.role === 'context'
                                        ? 'fill-current text-sm opacity-50'
                                        : struck
                                            ? 'fill-rose-600 text-base font-semibold dark:fill-rose-400'
                                            : cell.role === 'wing' && isZ
                                                ? 'fill-sky-700 text-base font-bold dark:fill-sky-300'
                                                : 'fill-current text-base font-semibold'
                                }
                            >
                                {d}
                            </text>
                            {struck && (
                                <line
                                    x1={x - 7}
                                    y1={y}
                                    x2={x + 7}
                                    y2={y}
                                    strokeWidth="2"
                                    className="stroke-rose-600 dark:stroke-rose-400"
                                />
                            )}
                        </g>
                    );
                })
            )}
        </svg>
    );
}