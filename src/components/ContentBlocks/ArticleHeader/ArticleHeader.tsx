import { Heading } from '../../Text/Heading';
import { ArticleDate } from '../ArticleDate/ArticleDate';
import styles from './ArticleHeader.module.css';

export interface ArticleHeaderProps {
  /** The article’s title. It’s the page’s <h1>. */
  heading: string;
  /** When it was published, as YYYY-MM-DD, for example “2026-12-10”. Shown as “Dec 10, 2026”. */
  date: string;
}

// The top of an article's page: the title, the page's only <h1>, then the
// date, the same <time> as ArticleItem's (ArticleDate). It's the page's
// <header>, like CaseStudyHeader, at most the content column wide.
export function ArticleHeader({ heading, date }: ArticleHeaderProps) {
  return (
    <header className={styles.articleHeader}>
      <Heading level={1}>{heading}</Heading>
      <ArticleDate date={date} />
    </header>
  );
}
