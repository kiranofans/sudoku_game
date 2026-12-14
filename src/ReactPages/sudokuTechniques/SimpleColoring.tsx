import Layout from '@/components/Layout';
import { ThemeProvider } from '@/components/ThemeContext';
import TechniquePage from '@/components/TechniqueTemplate';
import { DigitMap } from '@/components/SmallUiWidgets';

export default function SimpleColoring() {
    return (
        <ThemeProvider>
            <Layout>
                <main className="sudoku-app" style={{ width: '100%', padding: '4rem 2rem 6rem', maxWidth: '900px', textAlign: 'left', flex: '1 0 auto' }}>
                    <TechniquePage
                        title={'Simple Coloring'}
                        badgeTitle={'Advanced Technique'}
                        badgeIcon={'🎨'}
                        hero={{
                            diagram: (
                                <DigitMap
                                    idPrefix="simple-coloring-trap-map"
                                    digit={5}
                                    title="A color trap for the digit 5"
                                    desc="A Sudoku grid showing only the cells where 5 is a candidate. A chain of conjugate pairs alternates between A cells in row 2, column 2 and row 6, column 7, and B cells in row 2, column 7 and row 6, column 3. The cell in row 4, column 2 sees an A cell and a B cell, so the 5 is struck out of it."
                                    focus={[]}
                                    colorA={[[2, 2], [6, 7]]}
                                    colorB={[[2, 7], [6, 3]]}
                                    links={[
                                        { from: [2, 2], to: [2, 7], kind: 'strong' },
                                        { from: [2, 7], to: [6, 7], kind: 'strong' },
                                        { from: [6, 7], to: [6, 3], kind: 'strong' },
                                    ]}
                                    eliminated={[[4, 2]]}
                                    others={[[1, 2], [1, 8], [3, 2], [3, 9], [4, 1], [4, 8], [4, 9], [8, 2], [8, 3], [9, 1], [9, 2], [9, 3]]}
                                />
                            ),
                            caption: "Each number marks a cell where 5 is still a candidate. The amber A cells and green B cells alternate along a chain of conjugate pairs. The cell that sees both colors cannot hold the 5."
                        }}
                        intro={"Simple Coloring follows one digit through a chain of conjugate pairs, which are units where the digit has only two possible cells. Alternating two colors along the chain shows which cells stand or fall together, and it exposes contradictions and cells that cannot hold the digit."}
                        breadcrumbs={[
                            { label: 'Home', href: '/' },
                            { label: 'Sudoku Tips', href: '/sudokuTips/#advanced' },
                            { label: 'Simple Coloring' },
                        ]}
                        sections={{
                            whatIs: {
                                title: 'What Is Simple Coloring in Sudoku?',
                                paragraphs: [
                                    "A conjugate pair, also called a strong link, is a row, column, or box where a digit has exactly two candidates. Exactly one of the two cells holds the digit, so if one cell is true, the other is false.",
                                    "Simple Coloring links these pairs into a chain and colors the cells in turn. Call the colors A and B. The first cell is A, its partner is B, the partner’s own partner in the next pair is A again, and so on. Along the whole chain, either every A cell holds the digit and every B cell does not, or the reverse. You don’t know which yet, but you know that exactly one of the two colors is true.",
                                    "That fact gives you two rules:",
                                ],
                                list: [
                                    "Color wrap (a contradiction): if two cells of the same color see each other, that color cannot be true, because both cells would then hold the digit in the same unit. Remove the digit from every cell of that color. The other color holds the digit.",
                                    "Color trap (a shared elimination): if a cell sees one A cell and one B cell, it cannot hold the digit. Whichever color is true, the cell sees a true cell. Remove the digit from it.",
                                    "Both rules work on one digit at a time, so you color one digit, then move on to the next.",
                                ],
                            },
                            howToApply: {
                                title: 'How to Use Simple Coloring',
                                description: "Simple Coloring needs complete pencil marks. Work with one digit at a time, using colored pencils, a highlighter, or just the letters A and B.",
                                steps: [
                                    "Pick a digit and mark every cell where it is still a candidate. Update the marks after each placement.",
                                    "Find the conjugate pairs: the rows, columns, and boxes where the digit appears in exactly two cells. Skip any unit with three or more candidates.",
                                    "Start with one pair. Color one cell A and its partner B.",
                                    "Follow the chain. For each colored cell, look for another conjugate pair that includes it, and give the new cell the opposite color. Keep going until the chain stops.",
                                    "Check for a color wrap. If two cells of the same color see each other, remove the digit from every cell of that color.",
                                    "Check for a color trap. If an uncolored cell sees both an A cell and a B cell, remove the digit from it.",
                                    "Look for new results. The eliminations often leave a single you can place. Then repeat with other chains and other digits.",
                                ]
                            },
                            workedExample: {
                                title: 'Worked Examples',
                                paragraphs: [
                                    "Example 1: a color trap (the diagram at the top of this page). The digit is 5. Row 2 has the 5 only in columns 2 and 7, so those two cells are a conjugate pair: color the first A and the second B. Column 7 has the 5 only in rows 2 and 6, so the cell in row 6, column 7 is A. Row 6 has it only in columns 3 and 7, so the cell in row 6, column 3 is B. The cell in row 4, column 2 sees an A cell in its column (row 2, column 2) and a B cell in its box (row 6, column 3). Whichever color is true, that cell sees a 5, so strike the 5 from it.",
                                    "Example 2: a color wrap (the diagram below). The digit is 7. Row 2 has the 7 only in columns 2 and 3: color column 2 A and column 3 B. Column 3 has it only in rows 2 and 8, so the cell in row 8, column 3 is A. Row 8 has it only in columns 1 and 3, so the cell in row 8, column 1 is B. Column 1 has it only in rows 3 and 8, so the cell in row 3, column 1 is A. Now the A cells in row 2, column 2 and row 3, column 1 share a box and see each other. They cannot both be 7, so A is false. Strike the 7 from all three A cells. The two B cells must hold the 7.",
                                ],
                                diagram: (
                                    <DigitMap
                                        idPrefix="simple-coloring-wrap-map"
                                        digit={7}
                                        title="A color wrap for the digit 7"
                                        desc="A Sudoku grid showing only the cells where 7 is a candidate. A chain of conjugate pairs alternates between A cells in row 2, column 2, row 8, column 3, and row 3, column 1, and B cells in row 2, column 3 and row 8, column 1. The A cells in row 2, column 2 and row 3, column 1 share a box, so A is false and the 7 is struck out of every A cell."
                                        focus={[]}
                                        colorA={[[2, 2], [8, 3], [3, 1]]}
                                        colorB={[[2, 3], [8, 1]]}
                                        links={[
                                            { from: [2, 2], to: [2, 3], kind: 'strong' },
                                            { from: [2, 3], to: [8, 3], kind: 'strong' },
                                            { from: [8, 3], to: [8, 1], kind: 'strong' },
                                            { from: [8, 1], to: [3, 1], kind: 'strong' },
                                            { from: [2, 2], to: [3, 1], kind: 'conflict' },//Two same-color candidates see each other
                                        ]}
                                        eliminated={[[2, 2], [8, 3], [3, 1]]}
                                        others={[[1, 4], [1, 6], [3, 7], [3, 8], [4, 2], [4, 6], [5, 2], [5, 4], [5, 8], [6, 2], [6, 7]]}
                                    />
                                ),
                                diagramCaption: "The two A cells joined by the red dashed line share a box, so A cannot be true. The 7 is struck from every A cell, and the B cells hold the 7.",
                                note: "The names A and B are only labels. What matters is that neighbors in the chain always have opposite colors, and that you use one digit per chain.",
                                noteIcon: "🎨"
                            },
                            commonMistakes: {
                                title: 'Common Mistakes to Avoid',
                                description: "Keep these points in mind when you use Simple Coloring:",
                                items: [
                                    "Linking cells that are not conjugate pairs. A unit must have exactly two candidates for the digit. If it has three, the link is not strong and the chain breaks.",
                                    "Giving two linked cells the same color. Each link flips the color, so neighbors in a chain always have opposite colors.",
                                    "Mixing up the two rules. In a color wrap, you remove the digit from every cell of one color. In a color trap, you remove it only from the uncolored cell that sees both colors.",
                                    "Clearing a cell that sees only one color. A cell must see both an A cell and a B cell to be eliminated by a color trap.",
                                    "Mixing digits. A chain works for one digit only, so never color cells from different digits in the same chain.",
                                    "Working from stale pencil marks. A forgotten candidate can create a false link or hide a real one, so update the marks first.",
                                ]
                            }
                        }} />
                </main >
            </Layout >
        </ThemeProvider >
    );
}