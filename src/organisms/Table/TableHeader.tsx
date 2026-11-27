import { cn } from '../../utils';
import { Flex } from '../../atoms';
import React from 'react';
import styles from './Table.module.css';

export interface TableHeaderProps extends React.HTMLAttributes<HTMLElement> {
  readonly actions?: React.ReactNode;
  readonly size?: 'sm' | 'md';
  readonly children?: React.ReactNode;
  readonly className?: string;
}

/**
 * Flex table header for columns or table rows on the 32px blueprint grid.
 * Accepts `children` (left side: index, indicator/dot, title, badge, etc.) and `actions` (right side: buttons, menus).
 */
export function TableHeader({
  actions,
  size = 'sm',
  children,
  className,
  ...restProps
}: TableHeaderProps): React.ReactElement {
  return (
    <Flex
      role="columnheader"
      align="center"
      justify="between"
      minWidthZero
      className={cn(
        styles.header,
        size === 'md' ? styles.headerSizeMd : styles.headerSizeSm,
        className,
      )}
      {...restProps}
    >
      <Flex align="center" gap="sm" minWidthZero className={styles.headerTitleGroup}>
        {children}
      </Flex>
      {actions !== undefined && (
        <Flex align="center" gap="xs" className={styles.headerActions}>
          {actions}
        </Flex>
      )}
    </Flex>
  );
}
