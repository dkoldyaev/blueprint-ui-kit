import React, { forwardRef } from 'react';
import { cn } from '../../utils';
import styles from './Flex.module.css';

export type FlexItemElement =
  | 'div'
  | 'span'
  | 'section'
  | 'article'
  | 'aside'
  | 'header'
  | 'footer'
  | 'main'
  | 'nav'
  | 'li';

export type FlexShorthand = '1' | 'auto' | 'initial' | 'none';

export type FlexGrowValue = boolean | 0 | 1 | 2 | 3;

export type FlexShrinkValue = boolean | 0 | 1;

export type FlexBasisValue =
  | 'auto'
  | '0'
  | 'full'
  | 'half'
  | 'third'
  | 'quarter'
  | 'grid-1'
  | 'grid-2'
  | 'grid-3'
  | 'grid-4'
  | 'grid-6'
  | 'grid-8'
  | 'grid-10'
  | 'grid-12';

export type FlexAlignSelf = 'auto' | 'start' | 'center' | 'end' | 'stretch' | 'baseline';

export type FlexOrderValue = 'first' | 'last' | 'none' | 0 | 1 | 2 | 3 | 4 | 5;

export interface FlexItemProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * HTML element tag to render.
   * @default 'div'
   */
  readonly as?: FlexItemElement;
  /**
   * CSS `flex` shorthand preset:
   * - `'1'` -> `flex: 1 1 0%`
   * - `'auto'` -> `flex: 1 1 auto`
   * - `'initial'` -> `flex: 0 1 auto`
   * - `'none'` -> `flex: 0 0 auto`
   */
  readonly flex?: FlexShorthand;
  /**
   * CSS `flex-grow` factor (`boolean` or `0 | 1 | 2 | 3`).
   */
  readonly grow?: FlexGrowValue;
  /**
   * CSS `flex-shrink` factor (`boolean` or `0 | 1`).
   */
  readonly shrink?: FlexShrinkValue;
  /**
   * CSS `flex-basis` preset (percentage or 32px Blueprint grid unit multiple).
   */
  readonly basis?: FlexBasisValue;
  /**
   * CSS `align-self` override for this flex item along the cross axis.
   */
  readonly alignSelf?: FlexAlignSelf;
  /**
   * CSS `order` position within the flex container.
   */
  readonly order?: FlexOrderValue;
  /**
   * Sets `min-width: 0` so truncated text inside a flex item does not overflow.
   * @default false
   */
  readonly minWidthZero?: boolean;
  /**
   * Sets `min-height: 0` so scrollable children inside a column flex item constrain properly.
   * @default false
   */
  readonly minHeightZero?: boolean;
  /**
   * Stretches the item to `width: 100%`.
   * @default false
   */
  readonly fullWidth?: boolean;
  /**
   * Stretches the item to `height: 100%`.
   * @default false
   */
  readonly fullHeight?: boolean;
  readonly className?: string;
  readonly children?: React.ReactNode;
}

function resolveGrowClass(grow: FlexGrowValue | undefined): string | undefined {
  if (grow === undefined) {
    return undefined;
  }
  if (typeof grow === 'boolean') {
    return grow ? styles['grow-1'] : styles['grow-0'];
  }
  return styles[`grow-${grow}`];
}

function resolveShrinkClass(shrink: FlexShrinkValue | undefined): string | undefined {
  if (shrink === undefined) {
    return undefined;
  }
  if (typeof shrink === 'boolean') {
    return shrink ? styles['shrink-1'] : styles['shrink-0'];
  }
  return styles[`shrink-${shrink}`];
}

/**
 * FlexItem atom (`Flex.Item`).
 * Tokenized flex child wrapper controlling `flex`, `flex-grow`, `flex-shrink`,
 * `flex-basis` (including 32px Blueprint grid multiples), `align-self`, `order`,
 * and overflow boundary resets (`minWidthZero`, `minHeightZero`).
 */
export const FlexItem = forwardRef<HTMLElement, FlexItemProps>(function FlexItem(
  {
    as: Component = 'div',
    flex,
    grow,
    shrink,
    basis,
    alignSelf,
    order,
    minWidthZero = false,
    minHeightZero = false,
    fullWidth = false,
    fullHeight = false,
    className,
    children,
    ...rest
  },
  ref,
) {
  return (
    <Component
      ref={ref as React.Ref<never>}
      className={cn(
        styles.flexItem,
        flex !== undefined && styles[`flex-${flex}`],
        resolveGrowClass(grow),
        resolveShrinkClass(shrink),
        basis !== undefined && styles[`basis-${basis}`],
        alignSelf !== undefined && styles[`alignSelf-${alignSelf}`],
        order !== undefined && styles[`order-${String(order)}`],
        minWidthZero && styles.minWidthZero,
        minHeightZero && styles.minHeightZero,
        fullWidth && styles.fullWidth,
        fullHeight && styles.fullHeight,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
});
