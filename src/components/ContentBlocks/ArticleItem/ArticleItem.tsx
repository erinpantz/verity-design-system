import { Link } from '../../Actions/Link';
import { Heading } from '../../Text/Heading';
import { ParagraphGroup } from '../../Text/Paragraphs/ParagraphGroup';
import { ArticleDate } from '../ArticleDate/ArticleDate';
import { SplitItem } from '../SplitItem/SplitItem';
import styles from './ArticleItem.module.css';

export interface ArticleItemProps {
  /** The article’s title. It’s the link to the article, so it’s the link’s name. */
  heading: string;
  /** The article’s address. Goes through LinkProvider, so the site’s router handles it, in the same tab. */
  href: string;
  /** When it was published, as YYYY-MM-DD, for example “2026-12-10”. Shown as “Dec 10, 2026”. */
  date: string;
  /** One paragraph about the article. The site writes and cuts it; ArticleItem shows all of it. */
  excerpt: string;
  /** The title’s level in the page’s outline: 3 under a Section’s heading, 2 without one */
  headingLevel?: 2 | 3;
}

// One article in a list: the title, a Heading with a Link to the article,
// then its date and an excerpt. Its layout is SplitItem, shared with
// ExperienceItem: its own width decides it, a row at or above
// article-item/stack-width, stacked below it. Only the title is a link, so
// the link's name is just the title. The root is a <div>, so a page puts
// each one in an <li> of a list (a VerticalStack as="ul" gap="none").
export function ArticleItem({ heading, href, date, excerpt, headingLevel = 3 }: ArticleItemProps) {
  return (
    <SplitItem
      tokens="article-item"
      lead={
        <Heading level={headingLevel}>
          <Link href={href}>{heading}</Link>
        </Heading>
      }
    >
      <ArticleDate date={date} />
      <ParagraphGroup content={excerpt} textStyle="body-lg" className={styles.excerpt} />
    </SplitItem>
  );
}
