import TechniqueTemplate from "@/components/TechniqueTemplate";
import { ThemeProvider } from "@/components/ThemeContext";
import Layout from "@/components/Layout";
import { BoxCell, CandidateBox } from "@/components/SmallUiWidgets";
export default function NakedSubsets() {
    return (
        <ThemeProvider>
            <Layout>
                <main className="sudoku-app" style={{ width: '100%', padding: '4rem 2rem 6rem', maxWidth: '900px', textAlign: 'left', flex: '1 0 auto' }}>

                    <TechniqueTemplate
                        title={"Naked Subsets"}
                        badgeTitle={"Intermediate Technique"}
                        hero={{
                            diagram: (
                                <CandidateBox
                                    idPrefix="naked-subset-box"
                                    title="A naked pair in a Sudoku row"
                                    desc="A 3×3 box with four filled cells and five empty cells showing pencil marks. The top-middle and middle-left cells each hold only 2 and 6, so 2 and 6 are struck out of the other empty cells."
                                    highlight={[2, 6]}

                                    keyDigits={[3, 9]}
                                    eliminate={{ 1: [3, 9], 3: [3, 9], 5: [3, 9], 7: [3, 9] }}
                                    cells={[
                                        { given: 1 },
                                        { candidates: [2, 6] },
                                        { given: 9 },
                                        { candidates: [2, 6] },
                                        { given: 3 },
                                        { candidates: [2, 4, 7] },
                                        { given: 8 },
                                        { candidates: [2, 5, 6, 7] },
                                        { candidates: [4, 5, 6] },
                                    ]} digit={0} />),
                            caption: "The two highlighted cells can hold only 2 and 6, so those digits are struck out of every other cell in the box."
                        }}
                        intro="A naked subset is a group of two, three, or four cells in one row, column, or box that together use only that many different candidates. Those digits must fill those cells, so you can remove them from every other cell in the unit."
                        breadcrumbs={[
                            { label: "Home", href: '/' },
                            { label: "Sudoku Tips", href: '/sudokuTips/#beginner' },
                            { label: "Naked Subsets", href: '/nakedSubsets' },
                        ]}
                        sections={{
                            whatIs: {
                                title: "What is the Naked Subsets in Sudoku?",
                                paragraphs: [
                                    "A Naked Subset occurs when \(N\) cells within a single unit (a row, column, or 3x3 box) contain a combined total of only \(N\) unique candidate numbers. Because those \(N\) numbers must occupy those \(N\) cells, they cannot appear anywhere else in that unit.",
                                    "The logic is a matter of counting. If two cells in a unit can hold only 2 and 6, they will use up both digits between them, in one order or the other. Neither digit can go anywhere else in the unit, so you can remove 2 and 6 from every other cell there, without knowing which of the two cells gets which digit.",
                                    "Naked subsets come in three common sizes:"
                                ],
                                list: [
                                    "Naked pair: two cells that use only two digits, such as 2 and 6.",
                                    "Naked triple: three cells that together use only three digits, such as the candidates 2 and 5, 5 and 7, and 2 and 7.",
                                    "Naked quad: four cells that together use only four digits. It is rare and hard to spot without full pencil marks."
                                ]
                            },
                            howToApply: {
                                title: "How to Apply It?",
                                description: "Naked subsets depend on complete, accurate pencil marks, so work through one row, column, or box at a time.",
                                steps: [
                                    "Fill in pencil marks for every empty cell in the unit, and update them after each placement.",
                                    "Look for cells with only two or three candidates. Those are the cells that can belong to a pair or a triple.",
                                    "For a pair, find two cells in the same unit that hold the same two digits. For a triple, find three cells whose candidates, taken together, use only three digits.",
                                    "Check the count. A subset of N cells must use exactly N digits. If the cells together use more digits, they are not a naked subset.",
                                    "Remove those digits from the candidates of every other cell in the same unit. The subset cells keep their own candidates. If the cells also share a row or column, clear that line too.",
                                    "Look for new singles. The eliminations often leave a cell with one candidate, or a digit with one possible cell. Place it, then repeat in the other units.",
                                ]
                            },
                            workedExample: {
                                title: "Worked Example",
                                paragraphs: [
                                    "Example 1: a naked pair (the diagram at the top of this page). The top-middle and middle-left cells can each hold only a 2 or a 6. Together they use both digits, so no other cell in the box can contain a 2 or a 6. Strike the 2 from the middle-right and bottom-middle cells, and the 6 from the bottom-middle and bottom-right cells. The three remaining cells are left with candidates from 4, 5, and 7 only.",
                                    "Example 2: a naked triple (the diagram below). The highlighted cells hold the candidates 2 and 5, 5 and 7, and 2 and 7. They are not identical, but all three together use only the digits 2, 5, and 7. Those cells must contain 2, 5, and 7 between them, so remove those digits from the rest of the box: the 5 from the bottom-left cell, the 7 from the bottom-middle cell, and the 2 from the bottom-right cell. The bottom row is then left with the candidates 3, 6, and 8.",
                                ],
                                diagram: (
                                    <SubsetBox
                                        idPrefix="naked-triple-box"
                                        title="A naked triple in a Sudoku box"
                                        desc="A 3×3 box with three filled cells and six empty cells showing pencil marks. The top-middle, middle-left, and middle-right cells use only the digits 2, 5, and 7, so those digits are struck out of the bottom row."
                                        subset={[1, 3, 5]}
                                        eliminated={[
                                            { cell: 6, digit: 5 },
                                            { cell: 7, digit: 7 },
                                            { cell: 8, digit: 2 },
                                        ]}
                                        cells={[
                                            { given: 9 },
                                            { candidates: [2, 5] },
                                            { given: 1 },
                                            { candidates: [5, 7] },
                                            { given: 4 },
                                            { candidates: [2, 7] },
                                            { candidates: [3, 5, 6] },
                                            { candidates: [3, 6, 7, 8] },
                                            { candidates: [2, 6, 8] },
                                        ]}
                                    />
                                ),
                                diagramCaption: "The three highlighted cells use only 2, 5, and 7, so those digits are struck out of the other cells in the box.",
                                note: "After removing candidates, check every cell in the unit again. Look for a cell with a single candidate (a naked single) or a digit that now fits in only one place (a hidden single).",
                                noteIcon: "🔍"
                            },
                            commonMistakes: {
                                title: "Common Mistakes to Avoid",
                                description: "Keep these points in mind when you look for naked subsets:",
                                items: [
                                    "Working from incomplete pencil marks. A missing candidate can make a group of cells look like a subset when it is not, so fill in and update every cell in the unit first.",
                                    "Miscounting. A naked subset needs exactly as many digits as cells. Three cells that together use four digits are not a naked triple.",
                                    "Removing digits from the subset cells themselves. The pair or triple keeps its own candidates, and only the other cells in the unit lose them.",
                                    "Assuming the cells must be next to each other, or must have identical candidates. They can be anywhere in the unit, and in a triple each cell may hold only some of the three digits.",
                                    "Forgetting the other unit. If a pair sits in the same row and the same box, remove its digits from both.",
                                    "Confusing naked and hidden subsets. In a naked subset the cells hold only the subset digits. In a hidden subset the digits are confined to a few cells that also hold other candidates.",
                                ]
                            }
                        }} />
                </main>
            </Layout>
        </ThemeProvider>

    );
}


const S = 100; // cell size in SVG units

export type Elimination = { cell: number; digit: number };

interface SubsetBoxProps {
    cells: BoxCell[]; // 9 cells, left to right, top to bottom
    subset: number[]; // 0–8: cells that form the naked pair/triple (highlighted)
    eliminated?: Elimination[]; // candidates to strike out in the other cells
    idPrefix: string; // must be unique on the page
    title: string;
    desc: string;
}

/** A 3×3 box with pencil marks: the naked subset is highlighted, eliminated candidates are struck out. */
export function SubsetBox({ cells, subset, eliminated = [], idPrefix, title, desc }: SubsetBoxProps) {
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

                            return (
                                <g key={`cand-${i}-${d}`}>
                                    <text
                                        x={tx}
                                        y={ty}
                                        textAnchor="middle"
                                        dominantBaseline="central"
                                        className={
                                            inSubset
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