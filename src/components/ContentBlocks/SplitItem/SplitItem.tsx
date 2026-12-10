import type { ReactNode } from 'react';
import styles from './SplitItem.module.css';

export interface SplitItemProps {
  /**
   * Whose Tier 3 tokens set the layout: the stack width and the text
   * column's max width. Named after the component that uses it.
   */
  tokens: 'experience-item' | 'article-item';
  /** The lead part, on the left in a row: the component's Heading */
  lead: ReactNode;
  /** The text column, on the right in a row: its parts, spacing/xs apart */
  children: ReactNode;
}

// What ExperienceItem and ArticleItem share: a top border, padding/lg above
// and below, and a layout that follows the item's own width (stacked below
// its stack width, a row at or above it). Not exported from the library.
// The root is a <div>, so a page puts each item in an <li>.
export function SplitItem({ tokens, lead, children }: SplitItemProps) {
  return (
    <div className={`${styles.splitItem} ${styles[tokens]}`}>
      <div className={styles.layout}>
        <div className={styles.lead}>{lead}</div>
        <div className={styles.text}>{children}</div>
      </div>
    </div>
  );
}
