import { Flex, type FlexAlign, type FlexGap, type FlexWrap } from '../../atoms';
import React, { forwardRef } from 'react';
import { cn } from '../../utils';
import styles from './TokenList.module.css';

export interface TokenListProps extends React.HTMLAttributes<HTMLElement> {
  readonly gap?: FlexGap;
  readonly gapX?: FlexGap;
  readonly gapY?: FlexGap;
  readonly wrap?: FlexWrap;
  readonly align?: FlexAlign;
  readonly fullWidth?: boolean;
  readonly children: React.ReactNode;
  readonly className?: string;
}

/**
 * TokenList molecule.
 * Flex-based container for rendering a collection of Badges, tags, or chips with consistent Blueprint gap spacing.
 */
export const TokenList = forwardRef<HTMLElement, TokenListProps>(function TokenList(
  {
    gap = '1.5',
    gapX,
    gapY,
    wrap = true,
    align = 'center',
    fullWidth = true,
    children,
    className,
    ...rest
  },
  ref,
) {
  return (
    <Flex
      ref={ref}
      wrap={wrap}
      align={align}
      gap={gap}
      gapX={gapX}
      gapY={gapY}
      fullWidth={fullWidth}
      className={cn(styles.tokenList, className)}
      {...rest}
    >
      {children}
    </Flex>
  );
});
