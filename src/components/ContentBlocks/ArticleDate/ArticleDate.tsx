import styles from './ArticleDate.module.css';

const FORMAT = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  // The date is a calendar day, not a moment: formatting it in UTC, the time
  // zone it's parsed in, keeps the day from shifting with the reader's zone
  timeZone: 'UTC',
});

/**
 * Formats a YYYY-MM-DD date for reading, like “Dec 10, 2026”. Returns
 * undefined when it isn't a real date in that form.
 */
function formatArticleDate(date: string): string | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return undefined;
  const parsed = new Date(`${date}T00:00:00Z`);
  // A day that doesn't exist, like 2026-02-30, rolls over: catch that too
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return undefined;
  return FORMAT.format(parsed);
}

export interface ArticleDateProps {
  /** The article's date, as YYYY-MM-DD */
  date: string;
}

// An article's date, as ArticleItem and ArticleHeader show it: a <time>
// whose dateTime is the date as given, so machines read it exactly, and
// whose text is the date for reading. In meta/default, color/content/subtle.
// A date that isn't YYYY-MM-DD shows as given, without dateTime, rather
// than breaking the page. Not exported from the library.
export function ArticleDate({ date }: ArticleDateProps) {
  const formatted = formatArticleDate(date);
  return (
    <time className={styles.date} dateTime={formatted ? date : undefined}>
      {formatted ?? date}
    </time>
  );
}
