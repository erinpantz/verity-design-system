import type { Meta, StoryObj } from '@storybook/react-vite';
import { Section } from '../../Layout/Section';
import { VerticalStack } from '../../Layout/VerticalStack';
import { ArticleItem, type ArticleItemProps } from './ArticleItem';

// Made-up articles, as the Playground page's “Musings” list would show them
const ARTICLES: ArticleItemProps[] = [
  {
    heading: 'What a design system owes the people who use it',
    href: '#design-system-owes',
    date: '2026-12-10',
    excerpt:
      'A design system is a promise: use these parts, and your work will look right and hold up. I wrote down what I think that promise covers, and where I’ve seen it break.',
  },
  {
    heading: 'Learning to read code as a designer',
    href: '#reading-code',
    date: '2026-11-02',
    excerpt:
      'I’ve never written JavaScript, but I review it every week now. Here’s what I look for first, and the questions that taught me the most.',
  },
  {
    heading: 'Naming things in Figma and in code',
    href: '#naming-things',
    date: '2026-09-18',
    excerpt:
      'When a property has one name in Figma and another in code, every handoff costs a translation. I made the names match, and here’s how.',
  },
];

const meta = {
  title: 'Content blocks/ArticleItem',
  component: ArticleItem,
  args: { ...ARTICLES[0], headingLevel: 3 },
  argTypes: {
    heading: { control: 'text' },
    href: { control: 'text' },
    date: { control: 'text' },
    excerpt: { control: 'text' },
    headingLevel: { control: 'inline-radio', options: [2, 3] },
  },
} satisfies Meta<typeof ArticleItem>;

export default meta;

type Story = StoryObj<typeof meta>;

// As wide as the canvas: a row, at or above article-item/stack-width (800).
// Narrow the window below that to see it stack.
export const Default: Story = {};

// 600 wide (story layout only), below the stack width: the date and excerpt
// sit under the title
export const Stacked: Story = {
  decorators: [
    (Story) => (
      <div style={{ maxInlineSize: 'var(--verity-article-item-text-max-width)' }}>
        <Story />
      </div>
    ),
  ],
};

// A long title wraps within its side of the row, and the whole title is the
// link: its underline follows each line
export const LongTitle: Story = {
  name: 'Long title',
  args: {
    heading: 'What I learned from rebuilding my portfolio as a design system, one component at a time',
  },
};

// The same item in the Red theme. Every story follows the Theme toolbar;
// this one is set to Red so both themes are a click apart.
export const RedTheme: Story = {
  name: 'Red theme',
  globals: { theme: 'red' },
};

// How a page uses it: a list (each item an <li>) in a VerticalStack with no
// gap, under a Section's h2, so each title is an h3. The top borders divide
// the rows.
export const InASection: StoryObj = {
  name: 'In a Section',
  render: () => (
    <Section heading="Musings">
      <VerticalStack as="ul" gap="none">
        {ARTICLES.map((article) => (
          <li key={article.href}>
            <ArticleItem {...article} />
          </li>
        ))}
      </VerticalStack>
    </Section>
  ),
  parameters: { layout: 'fullscreen' },
};
