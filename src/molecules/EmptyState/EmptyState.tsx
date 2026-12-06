import { Flex, Text } from '../../atoms';
import { cn } from '../../utils';
import React from 'react';
import styles from './EmptyState.module.css';
import { useBlueprintGrid } from '../../hooks';

export type EmptyStateSize = 'default' | 'compact';

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  readonly icon?: React.ReactNode;
  readonly title: React.ReactNode;
  readonly description?: React.ReactNode;
  readonly action?: React.ReactNode;
  /**
   * `default` — centered block, at least 4 grid cells tall (empty tables, columns, queues).
   * `compact` — single inline row, 1 grid cell tall (empty sections inside a report or card).
   */
  readonly size?: EmptyStateSize;
}

/**
 * EmptyState molecule for zero-data tables, board columns, queues and empty report sections.
 * Automatically snaps height and width to multiples of the 32px Blueprint grid.
 */
export function EmptyState({
  icon,
  title,
  description,
  action,
  size = 'default',
  className,
  ...rest
}: EmptyStateProps): React.ReactElement {
  const emptyRef = useBlueprintGrid<HTMLDivElement>([title, description, size]);
  const compact = size === 'compact';

  return (
    <Flex
      ref={emptyRef}
      direction={compact ? 'row' : 'column'}
      align="center"
      justify={compact ? 'start' : 'center'}
      gap="sm"
      fullWidth
      data-bp-snap=""
      data-min-grids={compact ? '1' : '4'}
      data-size={size}
      className={cn(styles.emptyState, compact && styles.compact, className)}
      {...rest}
    >
      {icon !== undefined && (
        <div aria-hidden="true" className={styles.icon}>
          {icon}
        </div>
      )}
      <Text
        as={compact ? 'p' : 'h3'}
        variant={compact ? 'body-sm' : 'mono-label'}
        tone={compact ? 'secondary' : 'primary'}
        className={styles.title}
      >
        {title}
      </Text>
      {description !== undefined && (
        <Text as="p" variant="caption" tone="secondary" className={styles.description}>
          {description}
        </Text>
      )}
      {action !== undefined && (
        <Flex align="center" gap="sm" className={styles.actions}>
          {action}
        </Flex>
      )}
    </Flex>
  );
}
