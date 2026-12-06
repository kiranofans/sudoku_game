/**
 * Reusable content model for Sudoku technique guide pages.
 * Copy the `countingTechnique` object when creating another technique page
 * and replace its text while keeping the same structure.
 */

export interface crossHatchingData {
    /** Main page heading, e.g. the technique name. */
    technique: string;

    /** Small category badge above the heading. */
    badge: string;

    /** Introductory text below the main page heading. */
    intro: string;

    sections: {
        /** What is {technique}? */
        whatIs: {
            title: string;
            briefDepict?: string;
            detailedDescipt?: string[];
        };

        /** How to Apply the Technique */
        howToApply: {
            title: string;
            briefDepict?: string;
            detailedDescipt?: string[];
            steps: string[];
        };

        /** Worked Example */
        workedExample: {
            title: string;
            briefDepict?: string;
            detailedDescipt: string[];
            diagramCaption?: string;
            note?: string;
        };

        /** Common Mistakes to Avoid */
        commonMistakes: {
            title: string;
            briefDepict?: string;
            detailedDescript: string;
            items: string[];
        };
    };
}