import { cn } from '../../utils';
import { Flex } from '../../atoms';
import React from 'react';
import styles from './Table.module.css';

export type TableFooterJustify = 'start' | 'center' | 'end' | 'between';

export interface TableFooterProps extends React.HTMLAttributes<HTMLElement> {
  readonly justify?: TableFooterJustify;
  readonly children: React.ReactNode;
  readonly className?: string;
}

/**
 * Bottom action or summary footer for flex Table.
 */
export function TableFooter({
  justify = 'between',
  children,
  className,
  ...restProps
}: TableFooterProps): React.ReactElement {
  return (
    <Flex
      role="contentinfo"
      align="center"
      justify={justify}
      className={cn(styles.footer, styles[`footerJustify${capitalize(justify)}`], className)}
      {...restProps}
    >
      {children}
    </Flex>
  );
}

function capitalize(value: string): string {
  if (value.length === 0) {
    return value;
  }
  return value.charAt(0).toUpperCase() + value.slice(1);
}
