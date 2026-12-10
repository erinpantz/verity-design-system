import type { Meta, StoryObj } from '@storybook/react-vite';
import { Container } from '../../Layout/Container';
import { Prose } from '../../Text/Prose';
import { ArticleHeader } from './ArticleHeader';

const meta = {
  title: 'Content blocks/ArticleHeader',
  component: ArticleHeader,
  args: {
    heading: 'Learning to read code as a designer',
    date: '2026-12-10',
  },
  argTypes: {
    heading: { control: 'text' },
    date: { control: 'text' },
  },
} satisfies Meta<typeof ArticleHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// A long title wraps, and stays within the content column (880)
export const LongTitle: Story = {
  name: 'Long title',
  args: {
    heading: 'What I learned from rebuilding my portfolio as a design system, one component at a time',
  },
};

// The same header in the Red theme. Every story follows the Theme toolbar;
// this one is set to Red so both themes are a click apart.
export const RedTheme: Story = {
  name: 'Red theme',
  globals: { theme: 'red' },
};

// The top of an article's page: an ArticleHeader in a Container, then the
// article in Prose, with Main's gap between them
export const InContext: StoryObj = {
  name: 'In context',
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--verity-main-spacing-section-gap)' }}>
      <Container>
        <ArticleHeader heading="Learning to read code as a designer" date="2026-12-10" />
      </Container>
      <Container>
        <Prose>
          <p>
            I’ve never written JavaScript, but I review it every week now. I don’t read it line by line. I read it
            the way I’d read a design: what’s it for, what does it reuse, and where would it break?
          </p>
          <h2>Start with the names</h2>
          <p>
            A good name tells you what a thing does before you read it. When a name surprises me, that’s where I
            ask my first question.
          </p>
        </Prose>
      </Container>
    </div>
  ),
};
