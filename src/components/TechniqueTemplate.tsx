import type { ReactNode } from 'react';

import OutlinedCard, { Breadcrumb, LabelBadge } from '@/components/SmallUiWidgets';
import ShareBoxes from '@/components/ShareBoxes';
import '../styles.css';

export interface TechniqueBreadcrumbItem {
    label: string;
    href?: string;
}

export interface TechniqueTemplateProps {
    /** Main page heading */
    title: string;

    /** Small category badge above the page heading */
    badgeTitle: string;
    badgeIcon?: string;

    /** Short introduction beneath the main heading */
    intro: ReactNode;

    /** Breadcrumbs displayed above the badge */
    breadcrumbs: TechniqueBreadcrumbItem[];

    /** Optional introductory diagram displayed beneath the page introduction */
    hero?: {
        diagram: ReactNode;
        caption?: ReactNode;
    };

    sections: {
        whatIs: {
            title: string;
            paragraphs: ReactNode[];
            list?: string[];
        };
        howToApply: {
            title: string;
            description?: ReactNode;
            steps: ReactNode[];
        };
        workedExample: {
            title: string;
            paragraphs: ReactNode[];
            diagram?: ReactNode;
            diagramCaption?: ReactNode;
            note?: ReactNode;
            noteIcon?: string;
        };
        commonMistakes: {
            title: string;
            description?: ReactNode;
            items: ReactNode[];
        };
    };

    /** Destination and label for the practice button */
    practiceHref?: string;
    practiceLabel?: string;
}

export default function TechniqueTemplate({
    title,
    badgeTitle,
    badgeIcon = '✨',
    intro,
    breadcrumbs,
    hero,
    sections,
    practiceHref = '/',
    practiceLabel = 'Practice this Technique',
}: TechniqueTemplateProps) {
    return (
        <>
            {/* Breadcrumb and category badge */}
            <div className="w-full text-left">
                <Breadcrumb items={breadcrumbs} />
                <LabelBadge icon={badgeIcon} title={badgeTitle} />
            </div>

            {/* Main page heading and introduction */}
            <header className="mb-6 text-center">
                <h1 className="mb-6 text-3xl font-bold dark:text-white">
                    {title}
                </h1>
                <p className="mx-auto max-w-[650px] leading-[1.6] text-ink-muted">
                    {intro}
                </p>
            </header>

            {/* Optional introductory diagram */}
            {hero && (
                <figure className="mx-auto mb-6 w-full max-w-[720px]">
                    {hero.diagram}
                    {hero.caption != null && (
                        <figcaption className="mt-2 text-center text-sm text-gray-600 dark:text-gray-300">
                            {hero.caption}
                        </figcaption>
                    )}
                </figure>
            )}

            <div className="space-y-4">
                {/* What is this technique? */}
                <section>
                    <h2 className="text-xl font-semibold">
                        {sections.whatIs.title}
                    </h2>
                    {sections.whatIs.paragraphs.map((paragraph, index) => (
                        <p key={index} className="mt-2 text-md leading-relaxed">
                            {paragraph}
                        </p>
                    ))}
                    {
                        sections.whatIs.list && sections.whatIs.list.length > 0 && (
                            <OutlinedCard>
                                <ul className="mt-2 list-disc pl-4 text-md leading-relaxed">
                                    {sections.whatIs.list.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>
                            </OutlinedCard>
                        )
                    }

                </section>

                {/* How to apply the technique */}
                <section>
                    <h2 className="pt-2 text-xl font-semibold">
                        {sections.howToApply.title}
                    </h2>
                    {sections.howToApply.description != null && (
                        <p className="mt-2 mb-3 text-md leading-relaxed">
                            {sections.howToApply.description}
                        </p>
                    )}
                    <OutlinedCard icon="📖" bgColor="bg-orange-50">
                        <ol className="list-decimal space-y-2 pl-4 text-md">
                            {sections.howToApply.steps.map((step, index) => (
                                <li key={index}>{step}</li>
                            ))}
                        </ol>
                    </OutlinedCard>
                </section>

                {/* Worked example */}
                <section>
                    <h2 className="pt-4 text-xl font-semibold">
                        {sections.workedExample.title}
                    </h2>
                    {sections.workedExample.paragraphs.map((paragraph, index) => (
                        <p key={index} className="mt-2 text-md leading-relaxed">
                            {paragraph}
                        </p>
                    ))}

                    {sections.workedExample.diagram && (
                        <figure className="mx-auto mb-6 mt-4 w-full max-w-[720px]">
                            {sections.workedExample.diagram}
                            {sections.workedExample.diagramCaption != null && (
                                <figcaption className="mt-3 text-center text-sm text-gray-600 dark:text-gray-300">
                                    {sections.workedExample.diagramCaption}
                                </figcaption>
                            )}
                        </figure>
                    )}

                    {sections.workedExample.note != null && (
                        <OutlinedCard
                            icon={sections.workedExample.noteIcon ?? '👷‍♀️'}
                            bgColor="bg-orange-50"
                        >
                            <p className="text-md leading-relaxed">
                                {sections.workedExample.note}
                            </p>
                        </OutlinedCard>
                    )}
                </section>

                {/* Common mistakes */}
                <section>
                    <h2 className="pt-4 text-xl font-semibold">
                        {sections.commonMistakes.title}
                    </h2>
                    {sections.commonMistakes.description != null && (
                        <p className="mt-2 mb-3 text-md leading-relaxed">
                            {sections.commonMistakes.description}
                        </p>
                    )}
                    <OutlinedCard icon="💁" bgColor="bg-orange-50">
                        <ul className="list-disc space-y-2 pl-4 text-md leading-relaxed">
                            {sections.commonMistakes.items.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </OutlinedCard>
                </section>

                {/* Share and practice */}
                <div className="mt-6 flex text-center">
                    <ShareBoxes />
                </div>
                <div className="max-w-[200px] justify-center mt-[2rem] mx-auto">
                    <a href={practiceHref} className="new-game-btn"
                        style={{
                            textDecoration: 'none',
                            display: 'inline-block',
                            padding: '10px 20px',
                            fontSize: '14px',
                            lineHeight: '1.4',
                        }}>
                        {practiceLabel}
                    </a>
                </div>
            </div>
        </>
    );
}
