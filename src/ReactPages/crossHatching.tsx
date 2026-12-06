import Layout from '@/components/Layout';
import { ThemeProvider } from '@/components/ThemeContext';
import OutlinedCard, { Breadcrumb, LabelBadge } from '@/components/SmallUiWidgets';
import { techniqueTemplate as template } from '@/data/crossHatchingData';
import ShareBoxes from '@/components/ShareBoxes';

const crossHatchingData: template = {
    technique: "Cross-Hatching",
    badge: "Beginner technique",
    intro: "Use the rows and columns crossing a 3×3 box to eliminate impossible positions and find where a missing digit must go.",
    sections: {
        whatIs: {
            title: "What is Cross-Hatching Technique?",
            briefDepict: "Cross-hatching is a focused scanning method: choose one digit, then check how its placements in neighboring rows, columns, and boxes restrict the cells in a target 3×3 box.",
            detailedDescipt: [
                "Instead of testing every empty cell, use the grid's existing" +
                "numbers to cross out cells that cannot hold the digit.If only one" +
                "cell remains, that placement is forced.",
            ],

        },
        howToApply: {
            title: "How to Apply the Technique?",
            briefDepict: "Work with one missing digit in one box at a time.",
            steps: [
                "Choose a 3×3 box and a digit that is missing from it.",
                "Scan the rows and columns that pass through the box. Existing copies of the digit rule out cells in those same lines.",
                "Cross out every ruled-out cell in the box. If just one cell remains, enter the digit there.",
                "Update the affected row, column, and box, then scan again for the next useful placement."
            ]
        },
        workedExample: {
            title: "Worked Example",
            briefDepict: "See how cross-hatching works in practice.",
            detailedDescipt: [
                "Suppose you are looking for a 5 in the center box. A 5 already placed in a neighboring box blocks the cells that share its row, and another 5 blocks cells in its column. After checking all three rows and columns crossing the center box, only one square is left available for 5. Place it there, then update its row, column, and box.",
                "The exact square depends on the puzzle; the key is that every elimination comes from a 5 already present in the same row or column."
            ]

        },
        commonMistakes: {
            title: "Common Mistakes to Avoid",
            briefDepict: "Make sure to check all rows and columns that cross the target box.",
            detailedDescript: "Check these points before confirming a placement:",
            items: [
                "Do not place a digit when more than one candidate square remains in the box.",
                "Check both rows and columns crossing the box; using only one direction can miss valid eliminations.",
                'After placing a digit, re-scan affected units because the new number may create another single.'
            ]
        }
    }
};

interface SimpleCrossHatchOptions {
    targetDigit: number;
    blockedRow: 0 | 1 | 2;
    blockedCol: 0 | 1 | 2;
    solvedCell: { row: 0 | 1 | 2; col: 0 | 1 | 2 };
    givens: Array<{ row: 0 | 1 | 2; col: 0 | 1 | 2; value: number }>;
    caption?: string;
}

export function renderCrossHatchFigure(options: SimpleCrossHatchOptions): string {
    const { targetDigit, blockedRow, blockedCol, solvedCell, givens, caption } = options;
    const cell = 56;
    const box = cell * 3;
    const pad = 24;
    const total = box + pad * 2;

    const rowBandY = blockedRow * cell;
    const colBandX = blockedCol * cell;
    const rowLineY = rowBandY + cell / 2;
    const colLineX = colBandX + cell / 2;

    const givensSVG = givens
        .map(
            (g) =>
                `<text x="${g.col * cell + cell / 2}" y="${g.row * cell + cell / 2}" dy="0.35em" text-anchor="middle" font-size="20" fill="#475569">${g.value}</text>`
        )
        .join('\n    ');

    const figureCaption =
        caption ??
        `Cross-hatching isolates the digit ${targetDigit} by eliminating row ${blockedRow + 1} and column ${blockedCol + 1}.`;

    return `<figure style="display: inline-block; margin: 0; text-align: center; font-family: system-ui, sans-serif;">
  <svg xmlns="http://w3.org" viewBox="0 0 ${total} ${total}" width="${total}" height="${total}" role="img" aria-label="Sudoku cross-hatching diagram for digit ${targetDigit}">
    <rect width="100%" height="100%" rx="8" fill="#ffffff" />
    <g transform="translate(${pad}, ${pad})">
      <!-- Eliminated Row & Column Bands -->
      <rect x="0" y="${rowBandY}" width="${box}" height="${cell}" fill="#ef4444" fill-opacity="0.18" />
      <rect x="${colBandX}" y="0" width="${cell}" height="${box}" fill="#ef4444" fill-opacity="0.18" />

      <!-- Solved Target Cell -->
      <rect x="${solvedCell.col * cell}" y="${solvedCell.row * cell}" width="${cell}" height="${cell}" fill="#22c55e" fill-opacity="0.25" />

      <!-- 3x3 Grid -->
      <rect x="0" y="0" width="${box}" height="${box}" fill="none" stroke="#1e293b" stroke-width="2.5" />
      <path d="M ${cell} 0 V ${box} M ${cell * 2} 0 V ${box} M 0 ${cell} H ${box} M 0 ${cell * 2} H ${box}" stroke="#94a3b8" stroke-width="1.25" />

      <!-- Incoming Cross-Hatching Sightlines -->
      <line x1="-16" y1="${rowLineY}" x2="${box}" y2="${rowLineY}" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,4" />
      <line x1="${colLineX}" y1="-16" x2="${colLineX}" y2="${box}" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,4" />

      <!-- Existing Givens -->
      ${givensSVG}

      <!-- Isolated Target Digit -->
      <text x="${solvedCell.col * cell + cell / 2}" y="${solvedCell.row * cell + cell / 2}" dy="0.35em" text-anchor="middle" font-size="22" font-weight="700" fill="#15803d">${targetDigit}</text>
    </g>
  </svg>
  <figcaption style="margin-top: 8px; font-size: 14px; color: #475569; max-width: ${total}px;">
    ${figureCaption}
  </figcaption>
</figure>`;
}
export default function CrossHatching() {
    // Example Usage:
    const htmlFigure = renderCrossHatchFigure({
        targetDigit: 7,
        blockedRow: 0,
        blockedCol: 1,
        solvedCell: { row: 2, col: 2 },
        givens: [
            { row: 1, col: 0, value: 4 },
            { row: 1, col: 2, value: 8 },
            { row: 2, col: 0, value: 1 },
        ],
    });
    return (
        <ThemeProvider>
            <Layout>
                <main
                    className="sudoku-app" style={{
                        width: '100%', padding: '4rem 2rem 6rem', maxWidth: '900px',
                        textAlign: 'left', flex: '1 0 auto'
                    }}
                >
                    <div className="mb-6 w-full text-left">
                        <Breadcrumb
                            items={[
                                { label: 'Home', href: '/' },
                                { label: 'Sudoku Tips', href: '/sudokuTips#beginner' },
                                { label: 'Cross-hatching' },
                            ]}
                        />
                        <LabelBadge
                            icon="✨"
                            title="Beginner technique"
                        />
                    </div>

                    <header className=" text-center">

                        <h1 className="mb-6 text-3xl font-bold dark:text-white">
                            {crossHatchingData.technique}
                        </h1>
                        <p className="mx-auto max-w-[650px] leading-[1.6] text-ink-muted">
                            {crossHatchingData.intro}
                        </p>
                        {/* Diagram */}
                        <figure className="items-center mx-auto mb-10 w-full w-full">
                            <svg
                                viewBox="0 0 720 295"
                                className="h-auto w-full text-gray-700 dark:text-gray-200"
                                role="img">
                                <foreignObject width="100%" height="100%">
                                    <div dangerouslySetInnerHTML={{ __html: htmlFigure }} />
                                </foreignObject>
                            </svg>
                        </figure>
                    </header>

                    <div className="space-y-4">
                        {/* What is cross-hatching? */}
                        <h2 className=" text-xl font-semibold">
                            {crossHatchingData.sections.whatIs.title}
                        </h2>
                        <p className="text-md leading-relaxed">
                            {crossHatchingData.sections.whatIs.briefDepict}
                        </p>
                        <OutlinedCard
                            icon="📚"
                            bgColor="bg-orange-50"
                            hasMaxWidth={false}
                        >
                            <p>
                                {crossHatchingData.sections.whatIs.detailedDescipt?.join(' ')}
                            </p>
                        </OutlinedCard>

                        <h2 className=" text-xl font-semibold pt-4">
                            {crossHatchingData.sections.howToApply.title}
                        </h2>
                        <p>
                            {crossHatchingData.sections.howToApply.briefDepict}
                        </p>
                        <OutlinedCard
                            icon="📖"
                            bgColor="bg-orange-50"
                            hasMaxWidth={false}
                        >

                            <ol className="list-decimal space-y-2 pl-4 text-md leading-relaxed">

                                <li> {crossHatchingData.sections.howToApply.steps[0]}</li>
                                <li>
                                    {crossHatchingData.sections.howToApply.steps[1]}
                                </li>
                                <li>
                                    {crossHatchingData.sections.howToApply.steps[2]}
                                </li>
                                <li>
                                    {crossHatchingData.sections.howToApply.steps[3]}
                                </li>
                            </ol>
                        </OutlinedCard>

                        <h2 className=" text-xl font-semibold pt-4">
                            {crossHatchingData.sections.workedExample.title}
                        </h2>
                        <p>
                            {crossHatchingData.sections.workedExample.briefDepict}
                        </p>
                        <OutlinedCard
                            icon="👷‍♀️"
                            bgColor="bg-orange-50"
                        >

                            <p>
                                {crossHatchingData.sections.workedExample.detailedDescipt[0]}
                            </p>
                            {crossHatchingData.sections.workedExample.detailedDescipt[1]}

                        </OutlinedCard>

                        {/* Common Mistakes to Avoid*/}
                        <h2 className=" text-xl font-semibold pt-4">
                            {crossHatchingData.sections.commonMistakes.title}
                        </h2>
                        <p>
                            {crossHatchingData.sections.commonMistakes.briefDepict}
                            <br />
                            {crossHatchingData.sections.commonMistakes.detailedDescript}
                        </p>
                        <OutlinedCard
                            icon="💁"
                            bgColor="bg-orange-50"
                        >
                            <ul className="list-disc space-y-2 pl-4 text-sm leading-relaxed">
                                <li>
                                    {crossHatchingData.sections.commonMistakes.items[0]}

                                </li>
                                <li>
                                    {crossHatchingData.sections.commonMistakes.items[1]}
                                </li>
                                <li>
                                    {crossHatchingData.sections.commonMistakes.items[2]}
                                </li>
                            </ul>
                        </OutlinedCard>
                        <div className="mt-6 flex text-center">
                            <ShareBoxes />
                        </div>
                        <div className="max-w-[200px] justify-center mt-[2rem] mx-auto">
                            <a href="/" className="new-game-btn"
                                style={{
                                    textDecoration: 'none',
                                    display: 'inline-block',
                                    padding: '10px 20px',
                                    fontSize: '14px',
                                    lineHeight: '1.4',
                                }}>
                                Practice this Technique
                            </a>
                        </div>
                    </div>
                </main >
            </Layout >
        </ThemeProvider >
    );
}