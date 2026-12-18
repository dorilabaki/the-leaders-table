import { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Editorial Policy',
  description: "How The Leader's Table researches, writes, dates and corrects its leadership articles.",
  alternates: { canonical: '/editorial-policy/' },
};

const sections = [
  {
    heading: 'Who writes this site',
    body: [
      `${siteConfig.name} is run by the team behind the LinkedIn page of the same name, which shares leadership ideas with more than 160,000 followers. Articles on this site are published by our editorial team.`,
    ],
  },
  {
    heading: 'Where our information comes from',
    body: [
      'Most articles start from a single piece of primary research: a peer-reviewed paper, a working paper (for example from NBER or Harvard Business School), or a published survey from an organisation such as Gallup or DDI. We name the source, link to it, and list it at the end of the article.',
      'We report the numbers the authors report, and we say what a study can and cannot show: how many people it covered, whether it was one company or many, and whether it was a randomised experiment or a survey. Where a figure has been widely misquoted, we say so and give the figure from the original source.',
    ],
  },
  {
    heading: 'How articles are written and checked',
    body: [
      'We use AI tools to help research and draft articles. Every article is checked against the sources it cites before it is published, and published articles are reviewed again in a regular quality pass for errors, outdated figures and broken links.',
      'Our articles are general information about leadership and management. They are not professional legal, HR or medical advice for your situation.',
    ],
  },
  {
    heading: 'Dates and updates',
    body: [
      'Each article shows the date it was first published. When we change an article in a way that affects what it tells you, such as a corrected figure or a newer version of a survey, we add an Updated date. Small wording and formatting fixes do not change the date.',
    ],
  },
  {
    heading: 'Corrections',
    body: [
      `If you find a mistake or a figure that does not match its source, email us at ${siteConfig.email} with the page address. We check every report, fix confirmed errors and update the article's date.`,
    ],
  },
];

export default function EditorialPolicyPage() {
  return (
    <section className="section-padding bg-white">
      <div className="container-narrow">
        <h1 className="font-heading text-4xl font-bold text-navy-900 mb-4">Editorial policy</h1>
        <p className="text-xl text-navy-600 mb-10">
          How we research, write, date and correct the articles on {siteConfig.name}.
        </p>
        <div className="space-y-10">
          {sections.map((section) => (
            <div key={section.heading}>
              <h2 className="font-heading text-2xl font-bold text-navy-900 mb-3">{section.heading}</h2>
              <div className="space-y-4 text-navy-600 leading-relaxed">
                {section.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-12 text-navy-600">
          Questions about this policy? <Link href="/contact/" className="text-accent-600 underline underline-offset-2">Contact us</Link>.
        </p>
      </div>
    </section>
  );
}
