import Layout from '@/components/Layout';
import { ThemeProvider } from '@/components/ThemeContext';
import TechniquePage from '@/components/TechniqueTemplate';
import { DigitMap } from '@/components/SmallUiWidgets';

export default function PointingClaiming() {
    return (
        <ThemeProvider>
            <Layout>
                <main className="sudoku-app" style={{ width: '100%', padding: '4rem 2rem 6rem', maxWidth: '900px', textAlign: 'left', flex: '1 0 auto' }}>
                    <TechniquePage
                        title={'Pointing and Claiming (Locked Candidates)'}
                        badgeTitle={'Intermediate Technique'}
                        badgeIcon={'🎯'}
                        hero={{
                            diagram: (
                                <DigitMap
                                    idPrefix="pointing-pair-map"
                                    digit={5}
                                    title="A pointing pair for the digit 5"
                                    desc="A Sudoku grid showing only the cells where 5 is a candidate. In the top-left box, the 5 fits only in the middle and right cells of the second row. The 5 is struck out of the fifth and eighth cells of that row."
                                    box={0}
                                    line={{ axis: 'row', index: 2 }}
                                    focus={[[2, 2], [2, 3]]}
                                    eliminated={[[2, 5], [2, 8]]}
                                    others={[[4, 2], [5, 9], [6, 7], [8, 4], [9, 1]]}
                                />
                            ),
                            caption: "Each number marks a cell where 5 is still a candidate. The 5 in the top-left box must sit in the highlighted cells, so it is struck out of the rest of that row."
                        }}
                        intro={"Pointing and claiming work on a digit that is stuck in the overlap between a box and a row or column. If a digit can go only in that overlap, you can remove it from the rest of the box or from the rest of the line."}
                        breadcrumbs={[
                            { label: 'Home', href: '/' },
                            { label: 'Sudoku Tips', href: '/sudokuTips/#intermediate' },
                            { label: 'Pointing and Claiming' },
                        ]}
                        sections={{
                            whatIs: {
                                title: 'What Are Pointing and Claiming in Sudoku?',
                                paragraphs: [
                                    "Both techniques use the same idea, known as locked candidates. A row or column crosses three boxes, and each box crosses three rows and three columns. Where a box and a line overlap, a digit can become “locked”: it can go only in the cells of that overlap.",
                                    "Pointing starts from the box. If a digit can go in only one row (or column) of a box, then the box’s copy of the digit must be in that row. The digit cannot go anywhere else in that row outside the box, so you remove it from those cells. The candidates “point” along the line.",
                                    "Claiming, also called box-line reduction, starts from the line. If a digit can go in only one box of a row (or column), then the row’s copy of the digit must be in that box. The digit cannot go in the box’s other cells, so you remove it from them. The line “claims” the digit for that box.",
                                    "Here is how the two techniques differ in practice:",
                                ],
                                list: [
                                    "Pointing pair or triple: two or three candidates in one box that share a row or column. Remove the digit from the rest of that line.",
                                    "Claiming pair or triple: two or three candidates in one row or column that share a box. Remove the digit from the rest of that box.",
                                    "Both techniques only remove candidates. They don’t place a digit themselves, but the eliminations often lead to singles.",
                                ],
                            },
                            howToApply: {
                                title: 'How to Find Pointing and Claiming',
                                description: "Both techniques need pencil marks for the digit you are checking. Take one digit at a time and look at where its candidates sit.",
                                steps: [
                                    "Pick a digit and mark every cell where it is still a candidate. Update the marks after each placement.",
                                    "Pointing: look at one box. If all of the digit’s candidates in that box sit in a single row or column, they point along that line.",
                                    "Claiming: look at one row or column. If all of the digit’s candidates in that line sit inside a single box, the line claims the digit for that box.",
                                    "Check the whole unit. Every candidate of the digit in the box (for pointing) or in the line (for claiming) must be in the overlap. One stray candidate breaks the pattern.",
                                    "Remove the digit from the other cells: along the line outside the box for pointing, or inside the box outside the line for claiming. The pattern cells keep their candidates.",
                                    "Look for new results. The eliminations often leave a naked or hidden single, and they can reveal more locked candidates for other digits.",
                                ]
                            },
                            workedExample: {
                                title: 'Worked Examples',
                                paragraphs: [
                                    "Example 1: pointing (the diagram at the top of this page). Each number marks a cell where the 5 is still a candidate. In the top-left box, the 5 fits only in the second row, in the middle and right cells. One of those two cells must hold the box’s 5, so the second row’s 5 is inside the box. Strike the 5 from the other candidates in the second row: the fifth and eighth cells.",
                                    "Example 2: claiming (the diagram below). Here the digit is 6. In the fifth row, the 6 fits only in the fourth and fifth cells, and both are inside the center box. So the fifth row’s 6 must be in the center box, which means the box’s own 6 is in that row. Strike the 6 from the center box’s candidates outside that row: the top-right cell and the bottom-left cell of the box.",
                                ],
                                diagram: (
                                    <DigitMap
                                        idPrefix="claiming-pair-map"
                                        digit={6}
                                        title="A claiming pair for the digit 6"
                                        desc="A Sudoku grid showing only the cells where 6 is a candidate. In the fifth row, the 6 fits only in the fourth and fifth cells, both inside the center box. The 6 is struck out of the center box's top-right and bottom-left cells."
                                        box={4}
                                        line={{ axis: 'row', index: 5 }}
                                        focus={[[5, 4], [5, 5]]}
                                        eliminated={[[4, 6], [6, 4]]}
                                        others={[[1, 3], [2, 8], [3, 9], [7, 2], [9, 6]]}
                                    />
                                ),
                                diagramCaption: "In the fifth row, the 6 can go only in the two highlighted cells, both inside the center box. The 6 is struck out of the box’s other cells.",
                                note: "A quick way to remember it: pointing goes from a box to a line, and claiming goes from a line to a box. Either way, you remove the digit only from cells outside the overlap.",
                                noteIcon: "🧭"
                            },
                            commonMistakes: {
                                title: 'Common Mistakes to Avoid',
                                description: "Keep these points in mind when you look for pointing and claiming:",
                                items: [
                                    "Removing the digit from the overlap itself. The pair or triple keeps its candidates, and only the cells outside the overlap lose them.",
                                    "Ignoring a stray candidate. If the digit also fits in even one other cell of the box (for pointing) or of the line (for claiming), nothing is locked.",
                                    "Mixing up the direction. For pointing, you remove along the line outside the box. For claiming, you remove inside the box outside the line.",
                                    "Working from stale pencil marks. A candidate you forgot to remove can hide a pattern or create a false one, so update the marks after each placement.",
                                    "Checking only rows. Both techniques work on columns too, so check both directions in every box.",
                                    "Expecting a placement. These techniques only remove candidates, so look for the singles they create.",
                                ]
                            }
                        }} />
                </main >
            </Layout >
        </ThemeProvider >
    );
}

// export type MapCell = [row: number, col: number]; // 1-based

// const CELL = 40;

// interface DigitMapProps {
//     digit: number; // the digit whose candidates are drawn
//     focus: MapCell[]; // the pointing/claiming cells (highlighted)
//     others?: MapCell[]; // other candidates, drawn faded for context
//     eliminated?: MapCell[]; // candidates removed by the pattern (struck out)
//     box?: number; // 0–8, left to right, top to bottom: outlined 3×3 box
//     line?: { axis: 'row' | 'col'; index: number }; // tinted row or column (1-based)
//     idPrefix: string; // must be unique on the page
//     title: string;
//     desc: string;
// }

// /** A 9×9 grid that shows only the cells where one digit is still a candidate. */
// export function DigitMap({ digit, focus, others = [], eliminated = [], box, line, idPrefix, title, desc }: DigitMapProps) {
//     const lines = Array.from({ length: 10 }, (_, i) => i);
//     const cx = (c: number) => (c - 1) * CELL + CELL / 2;
//     const cy = (r: number) => (r - 1) * CELL + CELL / 2 + 1;

//     return (
//         <svg
//             viewBox="-2 -2 364 364"
//             className="mx-auto h-auto w-full max-w-[280px] text-gray-700 dark:text-gray-200"
//             role="img"
//             aria-labelledby={`${idPrefix}-title ${idPrefix}-desc`}
//         >
//             <title id={`${idPrefix}-title`}>{title}</title>
//             <desc id={`${idPrefix}-desc`}>{desc}</desc>

//             {line && (
//                 <rect
//                     x={line.axis === 'col' ? (line.index - 1) * CELL : 0}
//                     y={line.axis === 'row' ? (line.index - 1) * CELL : 0}
//                     width={line.axis === 'col' ? CELL : 360}
//                     height={line.axis === 'row' ? CELL : 360}
//                     className="fill-sky-100 dark:fill-sky-900/40"
//                 />
//             )}

//             {focus.map(([r, c]) => (
//                 <rect
//                     key={`focus-${r}-${c}`}
//                     x={(c - 1) * CELL}
//                     y={(r - 1) * CELL}
//                     width={CELL}
//                     height={CELL}
//                     className="fill-amber-100 dark:fill-amber-900/60"
//                 />
//             ))}

//             {lines.map((i) => (
//                 <g key={`line-${i}`}>
//                     <line x1={i * CELL} y1="0" x2={i * CELL} y2="360" stroke="currentColor" strokeWidth={i % 3 === 0 ? 3 : 1} />
//                     <line x1="0" y1={i * CELL} x2="360" y2={i * CELL} stroke="currentColor" strokeWidth={i % 3 === 0 ? 3 : 1} />
//                 </g>
//             ))}

//             {box !== undefined && (
//                 <rect
//                     x={(box % 3) * 3 * CELL}
//                     y={Math.floor(box / 3) * 3 * CELL}
//                     width={3 * CELL}
//                     height={3 * CELL}
//                     fill="none"
//                     strokeWidth="4"
//                     className="stroke-amber-500"
//                 />
//             )}

//             {others.map(([r, c]) => (
//                 <text
//                     key={`other-${r}-${c}`}
//                     x={cx(c)}
//                     y={cy(r)}
//                     textAnchor="middle"
//                     dominantBaseline="central"
//                     className="fill-current text-base opacity-50"
//                 >
//                     {digit}
//                 </text>
//             ))}

//             {eliminated.map(([r, c]) => (
//                 <g key={`out-${r}-${c}`}>
//                     <text
//                         x={cx(c)}
//                         y={cy(r)}
//                         textAnchor="middle"
//                         dominantBaseline="central"
//                         className="fill-rose-600 text-base font-semibold dark:fill-rose-400"
//                     >
//                         {digit}
//                     </text>
//                     <line
//                         x1={cx(c) - 10}
//                         y1={cy(r)}
//                         x2={cx(c) + 10}
//                         y2={cy(r)}
//                         strokeWidth="2"
//                         className="stroke-rose-600 dark:stroke-rose-400"
//                     />
//                 </g>
//             ))}

//             {focus.map(([r, c]) => (
//                 <text
//                     key={`focus-digit-${r}-${c}`}
//                     x={cx(c)}
//                     y={cy(r)}
//                     textAnchor="middle"
//                     dominantBaseline="central"
//                     className="fill-sky-700 text-xl font-bold dark:fill-sky-300"
//                 >
//                     {digit}
//                 </text>
//             ))}
//         </svg>
//     );
// }
