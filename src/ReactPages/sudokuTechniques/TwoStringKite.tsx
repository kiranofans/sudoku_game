import Layout from '@/components/Layout';
import { ThemeProvider } from '@/components/ThemeContext';
import TechniquePage from '@/components/TechniqueTemplate';
import { DigitMap } from '@/components/SmallUiWidgets';

export default function TwoStringKite() {
    return (
        <ThemeProvider>
            <Layout>
                <main className="sudoku-app" style={{ width: '100%', padding: '4rem 2rem 6rem', maxWidth: '900px', textAlign: 'left', flex: '1 0 auto' }}>
                    <TechniquePage
                        title={'Two-String Kite'}
                        badgeTitle={'Advanced Technique'}
                        badgeIcon={'🪁'}
                        hero={{
                            diagram: (
                                <DigitMap
                                    idPrefix="two-string-kite-top-map"
                                    digit={8}
                                    title="A Two-String Kite for the digit 8"
                                    desc="A Sudoku grid showing only the cells where 8 is a candidate. Row 2 has the 8 only in columns 1 and 7, and column 3 has it only in rows 3 and 8. The cells in row 2, column 1 and row 3, column 3 share the top-left box. The 8 is struck out of the cell in row 8, column 7, which sees both of the other ends."
                                    box={0}
                                    bands={[
                                        { axis: 'row', index: 2 },
                                        { axis: 'col', index: 3 },
                                    ]}
                                    focus={[[2, 1], [2, 7], [3, 3], [8, 3]]}
                                    links={[
                                        { from: [2, 1], to: [2, 7], kind: 'strong' },
                                        { from: [3, 3], to: [8, 3], kind: 'strong' },
                                        { from: [2, 1], to: [3, 3], kind: 'weak' },
                                    ]}
                                    eliminated={[[8, 7]]}
                                    others={[[1, 5], [4, 9], [5, 2], [6, 6], [9, 8]]}
                                />
                            ),
                            caption: "The shaded row and column are the two strings, each with only two candidates for 8. The two cells in the outlined box are the head and cannot both be 8, so the 8 is struck out of the cell that sees both tails."
                        }}
                        intro={"A Two-String Kite links one row and one column in which a digit has only two candidates each. One end of each string sits in the same box, so the digit must land in at least one of the other two ends. Any cell that sees both of those ends cannot hold it."}
                        breadcrumbs={[
                            { label: 'Home', href: '/' },
                            { label: 'Sudoku Tips', href: '/sudokuTips/#advanced' },
                            { label: 'Two-String Kite' },
                        ]}
                        sections={{
                            whatIs: {
                                title: 'What Is a Two-String Kite in Sudoku?',
                                paragraphs: [
                                    "A Two-String Kite uses one digit, four cells, and two strong links. One row has exactly two candidates for the digit, and one column also has exactly two. Each of these is a “string”: one of its two cells must hold the digit.",
                                    "One end of the row string and one end of the column string sit in the same box. These two cells are the head of the kite. Because they share a box, they cannot both hold the digit. The row and the column cross inside that box, but the crossing cell is not a candidate. The other ends of the two strings are the tails.",
                                    "The logic: suppose neither tail held the digit. Then both strings would force it into the head cells, which share a box. That is impossible, so at least one tail holds the digit. A cell that shares a row with one tail and a column with the other sees both tails, so it cannot hold the digit, and you can remove it.",
                                    "Here is how it compares with related techniques:",
                                ],
                                list: [
                                    "Skyscraper: also two strong links for the same digit, but the linking cells line up in a row or column. In a Two-String Kite, the linking cells share a box.",
                                    "X-Wing: two parallel lines whose ends line up on both sides. A kite uses a row and a column that cross each other.",
                                    "Like both of these, a Two-String Kite works on a single digit, so you check one digit at a time.",
                                ],
                            },
                            howToApply: {
                                title: 'How to Find a Two-String Kite',
                                description: "A Two-String Kite needs complete pencil marks. It is easiest to find by looking for a digit that appears only twice in a row and only twice in a column.",
                                steps: [
                                    "Pick a digit and mark every cell where it is still a candidate. Update the marks after each placement.",
                                    "List the rows with exactly two candidates for the digit, and the columns with exactly two. Each one is a string.",
                                    "Look for a row string and a column string that each have one candidate in the same box. Those two cells are the head. They must be two different cells, in different rows and different columns.",
                                    "Identify the tails: the other end of each string, outside the box.",
                                    "Find the cells that share a row with one tail and a column with the other. There are two. One is where the strings cross, inside the box, and it is not a candidate. The other is the cell to clear.",
                                    "Remove the digit from that cell.",
                                    "Look for new results. The elimination often leaves a single you can place.",
                                ]
                            },
                            workedExample: {
                                title: 'Worked Examples',
                                paragraphs: [
                                    "Example 1: the diagram at the top of this page. The digit is 8. Row 2 has the 8 only in columns 1 and 7, and column 3 has it only in rows 3 and 8. The cells in row 2, column 1 and row 3, column 3 are both in the top-left box, so they cannot both be 8. They are the head. The tails are the cell in row 2, column 7 and the cell in row 8, column 3, and at least one of them must be 8. The cell in row 8, column 7 shares a column with the first tail and a row with the second, so it sees both. Strike the 8 from it.",
                                    "Example 2: the diagram below. The digit is 3. Row 8 has the 3 only in columns 2 and 7, and column 9 has it only in rows 3 and 7. The cells in row 8, column 7 and row 7, column 9 share the bottom-right box, so they are the head. The tails are the cell in row 8, column 2 and the cell in row 3, column 9. The cell in row 3, column 2 shares a column with the first tail and a row with the second. Strike the 3 from it.",
                                ],
                                diagram: (
                                    <DigitMap
                                        idPrefix="two-string-kite-bottom-map"
                                        digit={3}
                                        title="A Two-String Kite for the digit 3"
                                        desc="A Sudoku grid showing only the cells where 3 is a candidate. Row 8 has the 3 only in columns 2 and 7, and column 9 has it only in rows 3 and 7. The cells in row 8, column 7 and row 7, column 9 share the bottom-right box. The 3 is struck out of the cell in row 3, column 2, which sees both of the other ends."
                                        box={8}
                                        bands={[
                                            { axis: 'row', index: 8 },
                                            { axis: 'col', index: 9 },
                                        ]}
                                        focus={[[8, 7], [8, 2], [7, 9], [3, 9]]}
                                        links={[
                                            { from: [8, 7], to: [8, 2], kind: 'strong' },
                                            { from: [7, 9], to: [3, 9], kind: 'strong' },
                                            { from: [8, 7], to: [7, 9], kind: 'weak' },
                                        ]}
                                        eliminated={[[3, 2]]}
                                        others={[[1, 4], [2, 6], [4, 1], [5, 8], [6, 5]]}
                                    />
                                ),
                                diagramCaption: "The 3 has only two candidates in row 8 and in column 9. The two cells in the bottom-right box are the head, and the 3 is struck out of the cell that sees both tails.",
                                note: "Think of a Two-String Kite as two strong links (the strings) joined by a weak link (the two head cells share a box). It follows the same idea as a Skyscraper, but the link between the strings is a box, not a row or column.",
                                noteIcon: "🪁"
                            },
                            commonMistakes: {
                                title: 'Common Mistakes to Avoid',
                                description: "Keep these points in mind when you look for a Two-String Kite:",
                                items: [
                                    "Using a row or column with three candidates. Each string must have exactly two candidates for the digit, or the link is not strong.",
                                    "Using one cell twice. The head cells must be two different cells, one from the row string and one from the column string.",
                                    "Clearing the wrong cell. The cell to clear shares a row with one tail and a column with the other, outside the head’s box. The crossing cell inside the box is not a candidate.",
                                    "Removing the digit from a cell that sees only one tail. A cell must see both tails to be affected.",
                                    "Confusing it with a Skyscraper. A Skyscraper uses two parallel lines whose ends line up. A kite uses a row and a column that meet in a box.",
                                    "Working from stale pencil marks. A forgotten candidate can create a false kite or hide a real one, so update the marks first.",
                                ]
                            }
                        }} />
                </main >
            </Layout >
        </ThemeProvider >
    );
}