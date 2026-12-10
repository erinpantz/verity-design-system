// Verity's public entry point: everything a site can import from
// 'verity-design-system'. The styles are a separate file the site imports
// once, 'verity-design-system/styles.css' (see README.md). The library build
// starts from library.ts, which adds the global styles to that file.
//
// Storybook-only code isn't here: VerityDocs, PropsTable, the Foundations
// pages and their helpers, the sample images, stories, and docs pages.

// Actions
export { Button } from './components/Actions/Button';
export type { ButtonProps } from './components/Actions/Button';
export { IconButton } from './components/Actions/IconButton';
export type { IconButtonProps } from './components/Actions/IconButton';
export { Link } from './components/Actions/Link';
export type { LinkProps } from './components/Actions/Link';
export { LinkProvider } from './components/Actions/LinkProvider';
export type { LinkComponent, LinkProviderProps } from './components/Actions/LinkProvider';
export { ThemeToggle } from './components/Actions/ThemeToggle';
export { Tooltip } from './components/Actions/Tooltip';
export type { TooltipProps } from './components/Actions/Tooltip';

// Content blocks
export { ActionCard } from './components/ContentBlocks/ActionCard';
export type { ActionCardProps } from './components/ContentBlocks/ActionCard';
export { ArticleHeader } from './components/ContentBlocks/ArticleHeader';
export type { ArticleHeaderProps } from './components/ContentBlocks/ArticleHeader';
export { ArticleItem } from './components/ContentBlocks/ArticleItem';
export type { ArticleItemProps } from './components/ContentBlocks/ArticleItem';
export { CaseStudyHeader } from './components/ContentBlocks/CaseStudyHeader';
export type { CaseStudyHeaderProps, CaseStudyFact } from './components/ContentBlocks/CaseStudyHeader';
export { CaseStudyHighlights } from './components/ContentBlocks/CaseStudyHighlights';
export type { CaseStudyHighlightsProps } from './components/ContentBlocks/CaseStudyHighlights';
export { ExperienceItem } from './components/ContentBlocks/ExperienceItem';
export type { ExperienceItemProps } from './components/ContentBlocks/ExperienceItem';
export { Hero } from './components/ContentBlocks/Hero';
export type { HeroProps, HeroAction } from './components/ContentBlocks/Hero';
export { MediaText } from './components/ContentBlocks/MediaText';
export type { MediaTextProps } from './components/ContentBlocks/MediaText';
export { PortfolioCard } from './components/ContentBlocks/PortfolioCard';
export type { PortfolioCardProps } from './components/ContentBlocks/PortfolioCard';
export { ProjectCard } from './components/ContentBlocks/ProjectCard';
export type { ProjectCardProps } from './components/ContentBlocks/ProjectCard';
export { ProblemOpportunityBlock } from './components/ContentBlocks/ProblemOpportunityBlock';
export type { ProblemOpportunityBlockProps } from './components/ContentBlocks/ProblemOpportunityBlock';
export { Quote } from './components/ContentBlocks/Quote';
export type { QuoteProps } from './components/ContentBlocks/Quote';
export { StatCard } from './components/ContentBlocks/StatCard';
export type { StatCardProps } from './components/ContentBlocks/StatCard';

// Feedback and status
export { Badge } from './components/FeedbackAndStatus/Badge';
export type { BadgeProps } from './components/FeedbackAndStatus/Badge';
export { Skeleton } from './components/FeedbackAndStatus/Skeleton';
export { PageLoader } from './components/FeedbackAndStatus/PageLoader';
export type { PageLoaderProps, PageLoaderSection } from './components/FeedbackAndStatus/PageLoader';
export type { SkeletonProps } from './components/FeedbackAndStatus/Skeleton';

// Layout
export { Container } from './components/Layout/Container';
export type { ContainerProps } from './components/Layout/Container';
export { Divider } from './components/Layout/Divider';
export { Footer } from './components/Layout/Footer';
export type { FooterProps } from './components/Layout/Footer';
export { Grid } from './components/Layout/Grid';
export type { GridProps } from './components/Layout/Grid';
export { HorizontalStack } from './components/Layout/HorizontalStack';
export type { HorizontalStackProps } from './components/Layout/HorizontalStack';
export { Section } from './components/Layout/Section';
export type { SectionProps } from './components/Layout/Section';
export { Shell } from './components/Layout/Shell';
export type { ShellProps } from './components/Layout/Shell';
export { focusPageStart } from './components/Layout/Shell';
export { VerticalStack } from './components/Layout/VerticalStack';
export type { VerticalStackProps } from './components/Layout/VerticalStack';

// Media
export { Animation } from './components/Media/Animation';
export type { AnimationProps } from './components/Media/Animation';
export { ErinTozourBadge } from './components/Media/ErinTozourBadge';
export type { ErinTozourBadgeProps } from './components/Media/ErinTozourBadge';
export { ErinTozourLogo } from './components/Media/ErinTozourLogo';
export type { ErinTozourLogoProps } from './components/Media/ErinTozourLogo';
export { Gallery } from './components/Media/Gallery';
export type { GalleryProps } from './components/Media/Gallery';
export { Icon } from './components/Media/Icon';
export type { IconProps } from './components/Media/Icon';
export { IconTile } from './components/Media/IconTile';
export type { IconTileProps } from './components/Media/IconTile';
export { Image } from './components/Media/Image';
export type { ImageProps } from './components/Media/Image';
export { LayeredImage } from './components/Media/LayeredImage';
export type { LayeredImageLayer, LayeredImageProps } from './components/Media/LayeredImage';
export { MediaBlock } from './components/Media/MediaBlock';
export type { MediaBlockProps } from './components/Media/MediaBlock';
export { Reel } from './components/Media/Reel';
export type { ReelImage, ReelProps } from './components/Media/Reel';
export { VerityMark } from './components/Media/VerityMark';
export type { VerityMarkProps } from './components/Media/VerityMark';
export { Video } from './components/Media/Video';
export type { VideoProps } from './components/Media/Video';
export { VideoEmbed } from './components/Media/VideoEmbed';
export type { VideoEmbedProps, VideoEmbedProvider } from './components/Media/VideoEmbed';

// Navigation
export { BackLink } from './components/Navigation/BackLink';
export type { BackLinkProps } from './components/Navigation/BackLink';
export { LinkGroup } from './components/Navigation/LinkGroup';
export type { LinkGroupProps } from './components/Navigation/LinkGroup';
export { MainNav } from './components/Navigation/MainNav';
export type { MainNavProps } from './components/Navigation/MainNav';
export { NavCard } from './components/Navigation/NavCard';
export type { NavCardProps } from './components/Navigation/NavCard';
export { NavCardGroup } from './components/Navigation/NavCardGroup';
export type { NavCardGroupProps } from './components/Navigation/NavCardGroup';
export { NavIcon } from './components/Navigation/NavIcon';
export type { NavIconProps, NavIconPose } from './components/Navigation/NavIcon';
export { NavItem } from './components/Navigation/NavItem';
export type { NavItemProps } from './components/Navigation/NavItem';
export { NavOverlay } from './components/Navigation/NavOverlay';
export type { NavOverlayProps } from './components/Navigation/NavOverlay';

// Text
export { Heading } from './components/Text/Heading';
export type { HeadingProps } from './components/Text/Heading';
export { MetaItem } from './components/Text/MetaItem';
export type { MetaItemProps } from './components/Text/MetaItem';
// The content of Hero's intro and ExperienceItem's description
export type { Paragraphs } from './components/Text/Paragraphs/paragraphs';
export { Prose } from './components/Text/Prose';
export type { ProseProps } from './components/Text/Prose';
export { TextBlock } from './components/Text/TextBlock';
export type { TextBlockProps } from './components/Text/TextBlock';
export { UnorderedList, UnorderedListItem } from './components/Text/UnorderedList';
export type { UnorderedListProps, UnorderedListItemProps } from './components/Text/UnorderedList';

// Icons: the names Icon and IconButton accept
export type { IconName } from './icons/icons.generated';

// Breakpoints, for behavior that changes with the screen width. For how things
// look, use the media queries in 'verity-design-system/breakpoints.module.css'.
export { BREAKPOINTS } from './styles/breakpoints.generated';

// Themes: the current theme, switching it, and the <head> script that applies
// the saved theme before the first paint
export { useTheme, setTheme, themeScript, type Theme } from './styles/theme';
