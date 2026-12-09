import Layout from '@/components/Layout';
import { ThemeProvider } from '@/components/ThemeContext';
import TechniquePage from '@/components/TechniqueTemplate';
import "../styles.css";

export default function HiddenSingle() {
    return (
        <ThemeProvider>
            <Layout>
                <main className="sudoku-app" style={{ width: '100%', padding: '4rem 2rem 6rem', maxWidth: '900px', textAlign: 'left', flex: '1 0 auto' }}>
                    <TechniquePage
                        title={'Hidden Single'}
                        badgeTitle={'Beginner Technique'}
                        intro="A hidden single is a digit that has only one possible cell left in a row, column, or 3×3 box. The cell may still hold other candidates, but that digit has nowhere else to go, so it must be placed there."
                        breadcrumbs={[
                            { label: "Home", href: '/' },
                            { label: "Sudoku Tips", href: '/sudokuTilps#beginner' },
                            { label: "Hidden Single", href: '/hiddenSingle' },
                        ]
                        }
                        sections={{
                            whatIs: {
                                title: 'What Is a Hidden Single in Sudoku?',
                                paragraphs: [
                                    "A hidden single is a digit that can go in only one cell of a row, column, or 3×3 box. The cell itself may still have several pencil-mark candidates. That is why the digit is “hidden”: you find it by asking where the digit can go, not what the cell can hold.",
                                    "It is the mirror image of a naked single. A naked single is a cell with only one candidate left. A hidden single is a digit with only one cell left. Both give you a forced placement, but you find them by looking at the grid from opposite directions.",
                                    "Hidden singles can appear in a box, a row, or a column. Box hidden singles are the easiest to spot, and cross-hatching is simply a visual way of finding them. Row and column hidden singles are easier to see once you have pencil marks in place.",
                                ],

                            },

                            howToApply: {
                                title: 'How to Apply It?',
                                description: "Work one unit at a time (a row, a column, or a box) and ask the same question for each missing digit: how many cells in this unit can still hold it?",
                                steps: [
                                    "Pick a row, column, or 3×3 box. A box is a good place to start because it is easy to scan.",
                                    "Note which digits from 1 to 9 are still missing from that unit. Counting helps here.",
                                    "Take one missing digit and look at each empty cell in the unit. Rule out every cell that already “sees” that digit in its row, column, or box.",
                                    "If exactly one empty cell is left for the digit, you have a hidden single. Place the digit there, even if the cell also had other candidates.",
                                    "If two or more cells remain, move on to the next digit. Do not guess.",
                                    "After each placement, remove that digit from the candidates in the same row, column, and box, then check those units again. One placement often creates the next hidden single.",
                                ]
                            },
                            workedExample: {
                                title: 'Worked Examples',

                                paragraphs: [
                                    "Example 1: a hidden single in a box. Look at the top-left box and ask where the 5 can go. A 5 already sits in row 1 and in row 2, so no cell on those rows can take another 5. A 5 in column 1 and a 5 in column 2 rule out those columns too. That removes every empty cell in the box except one: row 3, column 3. The 5 must go there.",
                                    "Example 2: a hidden single in a row (the diagram at the top of this page). Four cells in the row are empty, and the digits 3, 4, 5, and 7 are missing. The 4 is not a candidate in the three other empty cells, because each of their columns or boxes already contains a 4. Only the seventh cell lists a 4, so it takes the 4, even though it also lists 3 and 5. Once it is placed, 3, 5, and 7 remain for the other three cells."
                                ],
                                diagram: (
                                    <CandidateBox cells={[
                                        { given: 1 },
                                        { candidates: [2, 5, 9] },
                                        { given: 4 },
                                        { candidates: [2, 7, 9] },
                                        { given: 8 },
                                        { candidates: [5, 7, 9] },
                                        { given: 3 },
                                        { candidates: [2, 5, 7, 9] },
                                        { candidates: [5, 6, 7] },
                                    ]}
                                        target={8} digit={6} idPrefix={'hidden-single-box'} title={'A hidden single in a Sudoku box'}
                                        desc={'A 3×3 box with four filled cells and five empty cells showing pencil marks. Only the bottom-right cell lists the digit 6, so the 6 must go there.'}
                                    />
                                ), diagramCaption: "Only the highlighted cell lists a 6, so the 6 must go there, even though the cell also lists 5 and 7.",
                                note: "Scan one digit at a time across the whole grid before moving to the next. A hidden single often appears right after you place another digit.",
                                noteIcon: "🔎"
                            },
                            commonMistakes: {
                                title: 'Common Mistakes to Avoid',
                                description: "Keep these points in mind when you look for hidden singles:",
                                items: [
                                    "Placing a digit because it fits in a cell, not because that cell is the only one left. A hidden single needs every other cell in the unit ruled out.",
                                    "Missing a digit that already exists in a cell’s row, column, or box. One overlooked digit can make a cell look like the only option, so double-check before writing.",
                                    "Only looking for naked singles. Many puzzles stall until you ask where each digit can go, so alternate between the two approaches.",
                                    "Forgetting to update pencil marks after a placement. Stale candidates hide new hidden singles or create false ones.",
                                    "Stopping after one unit. A digit that has two possible cells in a box may have only one in a row or column, so check all three kinds of units.",
                                ]
                            }
                        }}
                        hero={{
                            diagram: (
                                <CandidateBox cells={[
                                    { given: 1 },
                                    { candidates: [2, 5, 9] },
                                    { given: 4 },
                                    { candidates: [2, 7, 9] },
                                    { given: 8 },
                                    { candidates: [5, 7, 9] },
                                    { given: 3 },
                                    { candidates: [2, 5, 7, 9] },
                                    { candidates: [5, 6, 7] },
                                ]}
                                    target={8} digit={6} idPrefix={'hidden-single-box'} title={'A hidden single in a Sudoku box'}
                                    desc={'A 3×3 box with four filled cells and five empty cells showing pencil marks. Only the bottom-right cell lists the digit 6, so the 6 must go there.'} />
                            ),
                            caption: "Only the highlighted cell lists a 6, so the 6 must go there, even though the cell also lists 5 and 7.",

                        }}

                    />
                </main>
            </Layout>
        </ThemeProvider>
    );
}

export type BoxCell = { given?: number; candidates?: number[] };

const S = 100; // cell size in SVG units
interface CandidateBoxProps {
    cells: BoxCell[]; // 9 cells, left to right, top to bottom
    target: number; // 0–8: the highlighted cell
    digit: number; // the hidden single
    idPrefix: string; // must be unique on the page
    title: string;
    desc: string;
}
export function CandidateBox({ cells, target, digit, idPrefix, title, desc }: CandidateBoxProps) {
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

            <rect
                x={(target % 3) * S}
                y={Math.floor(target / 3) * S}
                width={S}
                height={S}
                className="fill-amber-100 dark:fill-amber-900/60"
            />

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
                            const col = (d - 1) % 3;
                            const row = Math.floor((d - 1) / 3);
                            const isKey = i === target && d === digit;

                            return (
                                <text
                                    key={`cand-${i}-${d}`}
                                    x={x + 24 + col * 26}
                                    y={y + 24 + row * 26}
                                    textAnchor="middle"
                                    dominantBaseline="central"
                                    className={
                                        isKey
                                            ? 'fill-sky-700 text-xl font-bold dark:fill-sky-300'
                                            : 'fill-current text-sm opacity-70'
                                    }
                                >
                                    {d}
                                </text>
                            );
                        })}
                    </g>
                );
            })}
        </svg>
    );
}
