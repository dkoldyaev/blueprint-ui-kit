import { Flex, Text } from '../../atoms';
import { cn } from '../../utils';
import React from 'react';
import styles from './EmptyState.module.css';
import { useBlueprintGrid } from '../../hooks';

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  readonly icon?: React.ReactNode;
  readonly title: React.ReactNode;
  readonly description?: React.ReactNode;
  readonly action?: React.ReactNode;
}

/**
 * EmptyState molecule for zero-data tables, board columns, and queues.
 * Automatically snaps height and width to multiples of the 32px Blueprint grid.
 */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
  ...rest
}: EmptyStateProps): React.ReactElement {
  const emptyRef = useBlueprintGrid<HTMLDivElement>([title, description]);

  return (
    <Flex
      ref={emptyRef}
      direction="column"
      align="center"
      justify="center"
      gap="sm"
      fullWidth
      data-bp-snap=""
      data-min-grids="4"
      className={cn(styles.emptyState, className)}
      {...rest}
    >
      {icon !== undefined && <div aria-hidden="true">{icon}</div>}
      <Text as="h3" variant="mono-label" tone="primary">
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
