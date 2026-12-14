import Layout from '@/components/Layout';
import { ThemeProvider } from '@/components/ThemeContext';
import TechniquePage from '@/components/TechniqueTemplate';
import { DigitMap } from '@/components/SmallUiWidgets';

export default function Skyscraper() {
    return (
        <ThemeProvider>
            <Layout>
                <main className="sudoku-app" style={{ width: '100%', padding: '4rem 2rem 6rem', maxWidth: '900px', textAlign: 'left', flex: '1 0 auto' }}>
                    <TechniquePage
                        title={'Skyscraper'}
                        badgeTitle={'Advanced Technique'}
                        badgeIcon={'🏙️'}
                        hero={{
                            diagram: (
                                <DigitMap
                                    idPrefix="skyscraper-columns-map"
                                    digit={4}
                                    title="A column-based Skyscraper for the digit 4"
                                    desc="A Sudoku grid showing only the cells where 4 is a candidate. In columns 3 and 7, the 4 fits in exactly two cells each. The two cells in row 8 form the base, and the cells in row 2 of column 3 and row 3 of column 7 form the roof. The 4 is struck out of the cell in row 3, column 1 and the cell in row 2, column 8."
                                    bands={[
                                        { axis: 'col', index: 3 },
                                        { axis: 'col', index: 7 },
                                    ]}
                                    focus={[[2, 3], [8, 3], [3, 7], [8, 7]]}
                                    links={[
                                        { from: [2, 3], to: [8, 3], kind: 'strong' },
                                        { from: [3, 7], to: [8, 7], kind: 'strong' },
                                        { from: [8, 3], to: [8, 7], kind: 'weak' },
                                    ]}
                                    eliminated={[[3, 1], [2, 8]]}
                                    others={[[1, 5], [4, 1], [5, 5], [6, 9], [9, 2]]}
                                />
                            ),
                            caption: "Each number marks a cell where 4 is still a candidate. The two shaded columns are strong links, the dashed line joins the base, and the top two cells are the roof. The 4 is struck out of the cells that see both roof cells."
                        }}
                        intro={"A Skyscraper connects two parallel lines in which a digit has only two candidates each. Two of their ends line up in a common row or column, so the digit must land in at least one of the other two ends, the roof. No cell that sees both roof cells can hold it."}
                        breadcrumbs={[
                            { label: 'Home', href: '/' },
                            { label: 'Sudoku Tips', href: '/sudokuTips/#advanced' },
                            { label: 'Skyscraper' },
                        ]}
                        sections={{
                            whatIs: {
                                title: 'What Is a Skyscraper in Sudoku?',
                                paragraphs: [
                                    "A Skyscraper uses one digit and four cells. Two parallel lines (two columns or two rows) each contain the digit as a candidate in exactly two cells. This is called a strong link: one of those two cells must hold the digit.",
                                    "One cell from each line sits in the same row (for two columns) or the same column (for two rows). These two cells are the base of the skyscraper. Because they see each other, they cannot both hold the digit. The other two cells, the roof, do not line up with each other.",
                                    "The logic: suppose neither roof cell held the digit. Then both strong links would force it into the base cells, and those two cells see each other, which is impossible. So at least one roof cell holds the digit, and any cell that sees both roof cells cannot.",
                                    "A Skyscraper comes in two orientations:",
                                ],
                                list: [
                                    "Column-based: two columns with exactly two candidates each, and the base cells in the same row.",
                                    "Row-based: two rows with exactly two candidates each, and the base cells in the same column.",
                                    "Compared with an X-Wing, only one end of each strong link lines up. That is why the eliminations come from cells that see both roof cells, not from whole columns or rows.",
                                ],
                            },
                            howToApply: {
                                title: 'How to Find a Skyscraper',
                                description: "Skyscrapers need complete pencil marks. They are easiest to find by looking for digits that appear only twice in a row or column.",
                                steps: [
                                    "Pick a digit and mark every cell where it is still a candidate. Update the marks after each placement.",
                                    "Find the rows (or columns) where the digit has exactly two candidates. Each one is a strong link.",
                                    "Look for two parallel strong links where one candidate from each sits in the same column (for rows) or the same row (for columns). Those two cells are the base, and the other two cells are the roof.",
                                    "Check that the roof cells do not line up. If they also share a row or column, you have an X-Wing instead.",
                                    "List the cells that see both roof cells, through a row, a column, or a box. Pay attention to where the roofs’ boxes and lines cross.",
                                    "Remove the digit from those cells. The four skyscraper cells keep their candidates.",
                                    "Look for new results. The eliminations often leave a single you can place.",
                                ]
                            },
                            workedExample: {
                                title: 'Worked Examples',
                                paragraphs: [
                                    "Example 1: a column-based Skyscraper (the diagram at the top of this page). The digit is 4. In column 3, the 4 fits only in rows 2 and 8. In column 7, it fits only in rows 3 and 8. The two cells in row 8 are the base: they see each other, so they cannot both be 4. At least one roof cell must be 4: the cell in row 2 of column 3 or the cell in row 3 of column 7. The cell in row 3, column 1 sees one roof through its box and the other through its row. The cell in row 2, column 8 sees one roof through its row and the other through its box. Strike the 4 from both.",
                                    "Example 2: a row-based Skyscraper (the diagram below). Now the digit is 6. In row 3, the 6 fits only in columns 2 and 8. In row 7, it fits only in columns 3 and 8. The two cells in column 8 are the base. The roof is the cell in row 3, column 2 and the cell in row 7, column 3, and at least one of them must be 6. Strike the 6 from the cell in row 1, column 3, which sees one roof through its box and the other through its column, and from the cell in row 8, column 2, which sees one roof through its box and the other through its column.",
                                ],
                                diagram: (
                                    <DigitMap
                                        idPrefix="skyscraper-rows-map"
                                        digit={6}
                                        title="A row-based Skyscraper for the digit 6"
                                        desc="A Sudoku grid showing only the cells where 6 is a candidate. In rows 3 and 7, the 6 fits in exactly two cells each. The two cells in column 8 form the base, and the cells in row 3, column 2 and row 7, column 3 form the roof. The 6 is struck out of the cell in row 1, column 3 and the cell in row 8, column 2."
                                        bands={[
                                            { axis: 'row', index: 3 },
                                            { axis: 'row', index: 7 },
                                        ]}
                                        focus={[[3, 2], [3, 8], [7, 3], [7, 8]]}
                                        links={[
                                            { from: [3, 2], to: [3, 8], kind: 'strong' },
                                            { from: [7, 3], to: [7, 8], kind: 'strong' },
                                            { from: [3, 8], to: [7, 8], kind: 'weak' },
                                        ]}
                                        eliminated={[[1, 3], [8, 2]]}
                                        others={[[5, 1], [1, 4], [5, 5], [9, 6], [2, 9]]}
                                    />
                                ),
                                diagramCaption: "In the two shaded rows, the 6 has only two candidates each. The right-hand pair is the base and the left-hand pair is the roof. The 6 is struck out of the cells that see both roof cells.",
                                note: "A strong link says that one of two cells must hold the digit. A weak link says that two cells cannot both hold it. A Skyscraper is two strong links joined by a weak link between the base cells.",
                                noteIcon: "🏙️"
                            },
                            commonMistakes: {
                                title: 'Common Mistakes to Avoid',
                                description: "Keep these points in mind when you look for a Skyscraper:",
                                items: [
                                    "Using a line with three candidates. Each of the two lines must have exactly two candidates for the digit, or the link is not strong.",
                                    "Mixing up the base and the roof. The base cells must see each other. You remove the digit from cells that see both roof cells, not both base cells.",
                                    "Removing the digit from a cell that sees only one roof cell. A cell must see both.",
                                    "Forgetting the box. Many eliminations come from a cell that sees one roof through its box, so check rows, columns, and boxes.",
                                    "Confusing it with an X-Wing. If the roof cells also line up in the same row or column, the pattern is an X-Wing, which clears whole columns or rows.",
                                    "Working from stale pencil marks. A forgotten candidate can create a false skyscraper or hide a real one, so update the marks first.",
                                ]
                            }
                        }} />
                </main >
            </Layout >
        </ThemeProvider >
    );
}