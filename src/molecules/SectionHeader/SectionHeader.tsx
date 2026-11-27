import { ChevronDown, ChevronUp } from 'lucide-react';
import { Flex, FlexItem, Icon, Text } from '../../atoms';
import React, { forwardRef } from 'react';
import { cn } from '../../utils';
import type { SemanticTone } from '../../tokens';
import styles from './SectionHeader.module.css';

export type SectionHeaderTone = SemanticTone;

export type SectionHeaderVariant = 'mono' | 'sans';

export interface SectionHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  readonly title: React.ReactNode;
  readonly tone?: SectionHeaderTone;
  /** Primary icon slot displayed before the title */
  readonly icon?: React.ReactNode;
  readonly badge?: React.ReactNode;
  readonly accessory?: React.ReactNode;
  readonly variant?: SectionHeaderVariant;
  readonly as?: 'div' | 'header';
  readonly collapsible?: boolean;
  readonly open?: boolean;
  readonly onToggle?: () => void;
  readonly expandLabel?: string | null;
  readonly collapseLabel?: string | null;
  readonly divider?: boolean;
}

/**
 * SectionHeader molecule.
 * Standardized Blueprint-grid header (height: 32px) composing Icon slot, Text,
 * optional meta badge/counter, action accessory slot, semantic tone coloring,
 * bottom divider line, and optional collapsible toggle.
 */
export const SectionHeader = forwardRef<HTMLElement, SectionHeaderProps>(function SectionHeader(
  {
    title,
    tone = 'neutral',
    icon,
    badge,
    accessory,
    variant = 'mono',
    as = 'div',
    collapsible = false,
    open = false,
    onToggle,
    expandLabel = 'Expand',
    collapseLabel = 'Collapse',
    divider = false,
    className,
    ...rest
  },
  ref,
) {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (collapsible && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onToggle?.();
    }
  };

  return (
    <Flex
      ref={ref}
      as={as}
      align="center"
      justify="between"
      gap="sm"
      fullWidth
      className={cn(
        styles.header,
        tone === 'primary' && styles.tonePrimary,
        tone === 'secondary' && styles.toneSecondary,
        tone === 'success' && styles.toneSuccess,
        tone === 'warning' && styles.toneWarning,
        tone === 'danger' && styles.toneDanger,
        tone === 'accent' && styles.toneAccent,
        tone === 'info' && styles.toneInfo,
        tone === 'muted' && styles.toneMuted,
        divider && styles.headerDivider,
        collapsible && styles.headerCollapsible,
        collapsible && open && styles.headerExpanded,
        className,
      )}
      onClick={collapsible ? onToggle : undefined}
      onKeyDown={collapsible ? handleKeyDown : undefined}
      role={collapsible ? 'button' : undefined}
      tabIndex={collapsible ? 0 : undefined}
      aria-expanded={collapsible ? open : undefined}
      {...rest}
    >
      <Flex inline align="center" gap="sm" minWidthZero className={styles.titleGroup}>
        {icon !== undefined && (
          <Flex as="span" inline align="center" className={styles.icon} aria-hidden="true">
            {icon}
          </Flex>
        )}
        <Text
          as="h4"
          variant={variant === 'sans' ? 'body-sm' : 'mono-label'}
          weight="semibold"
          truncate
          className={cn(styles.title, variant === 'sans' && styles.titleSans)}
        >
          {title}
        </Text>
        {badge !== undefined && (
          <FlexItem as="span" shrink={0} className={styles.badge}>
            {badge}
          </FlexItem>
        )}
      </Flex>

      <Flex inline align="center" gap="sm" className={styles.actionsGroup}>
        {accessory !== undefined && (
          <Flex
            inline
            align="center"
            gap="sm"
            className={styles.accessory}
            onClick={collapsible ? (e) => e.stopPropagation() : undefined}
            onKeyDown={collapsible ? (e) => e.stopPropagation() : undefined}
          >
            {accessory}
          </Flex>
        )}

        {collapsible && (
          <Flex inline align="center" gap="1.5" className={styles.toggleHint}>
            <Text as="span" variant="mono" tone="muted" className={styles.toggleLabel}>
              {open ? collapseLabel : expandLabel}
            </Text>
            <Icon icon={open ? ChevronUp : ChevronDown} size="sm" className={styles.chevron} />
          </Flex>
        )}
      </Flex>
    </Flex>
  );
});
