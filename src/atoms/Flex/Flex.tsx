import {
  type FlexAlignSelf,
  type FlexBasisValue,
  type FlexGrowValue,
  FlexItem,
  type FlexItemElement,
  type FlexItemProps,
  type FlexOrderValue,
  type FlexShorthand,
  type FlexShrinkValue,
} from './FlexItem';
import React, { forwardRef } from 'react';
import { cn } from '../../utils';
import styles from './Flex.module.css';

export type FlexElement =
  | 'div'
  | 'span'
  | 'section'
  | 'article'
  | 'aside'
  | 'header'
  | 'footer'
  | 'main'
  | 'nav'
  | 'ul'
  | 'ol'
  | 'li'
  | 'form';

export type FlexDirection = 'row' | 'row-reverse' | 'column' | 'column-reverse';

export type FlexWrap = boolean | 'nowrap' | 'wrap' | 'wrap-reverse';

export type FlexAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';

export type FlexJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';

export type FlexAlignContent =
  | 'start'
  | 'center'
  | 'end'
  | 'between'
  | 'around'
  | 'evenly'
  | 'stretch';

export type FlexGap =
  | 'none'
  | '2xs'
  | 'xs'
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl'
  | '2xl'
  | 'grid'
  | '0'
  | '0.5'
  | '1'
  | '1.5'
  | '2'
  | '2.5'
  | '3'
  | '3.5'
  | '4'
  | '5'
  | '6'
  | '8'
  | '10'
  | '12'
  | '16';

export interface FlexProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * HTML tag to render for the flex container.
   * @default 'div'
   */
  readonly as?: FlexElement;
  /**
   * When `true`, renders `display: inline-flex` instead of `display: flex`.
   * @default false
   */
  readonly inline?: boolean;
  /**
   * Main axis direction (`flex-direction`).
   * @default 'row'
   */
  readonly direction?: FlexDirection;
  /**
   * Line wrapping control (`flex-wrap`). Accepts `boolean` (`true` -> `'wrap'`, `false` -> `'nowrap'`)
   * or explicit `'nowrap' | 'wrap' | 'wrap-reverse'`.
   * @default 'nowrap'
   */
  readonly wrap?: FlexWrap;
  /**
   * Cross-axis alignment (`align-items`).
   */
  readonly align?: FlexAlign;
  /**
   * Main-axis distribution (`justify-content`).
   */
  readonly justify?: FlexJustify;
  /**
   * Multi-line cross-axis distribution (`align-content`).
   */
  readonly alignContent?: FlexAlignContent;
  /**
   * Tokenized gap along both axes (`gap`).
   */
  readonly gap?: FlexGap;
  /**
   * Tokenized horizontal column gap (`column-gap`). Overrides horizontal `gap` when specified.
   */
  readonly gapX?: FlexGap;
  /**
   * Tokenized vertical row gap (`row-gap`). Overrides vertical `gap` when specified.
   */
  readonly gapY?: FlexGap;
  /**
   * Shorthand `flex` property when this Flex container is also a flex child.
   */
  readonly flex?: FlexShorthand;
  /**
   * Expands the flex container to `width: 100%`.
   * @default false
   */
  readonly fullWidth?: boolean;
  /**
   * Expands the flex container to `height: 100%`.
   * @default false
   */
  readonly fullHeight?: boolean;
  /**
   * Sets `min-width: 0` so nested text truncation works inside parent flex layouts.
   * @default false
   */
  readonly minWidthZero?: boolean;
  /**
   * Sets `min-height: 0` so nested scroll containers constrain properly.
   * @default false
   */
  readonly minHeightZero?: boolean;
  readonly className?: string;
  readonly children?: React.ReactNode;
}

function normalizeGapKey(gapValue: FlexGap): string {
  return gapValue.replace('.', '-');
}

function resolveWrapClass(wrapValue: FlexWrap | undefined): string | undefined {
  if (wrapValue === undefined) {
    return undefined;
  }
  if (typeof wrapValue === 'boolean') {
    return wrapValue ? styles['wrap-wrap'] : styles['wrap-nowrap'];
  }
  return styles[`wrap-${wrapValue}`];
}

/**
 * Flex atom (`display: flex` / `display: inline-flex`).
 * Universal tokenized Flexbox container supporting `direction`, `wrap` (boolean or keyword),
 * `align`, `justify`, `alignContent`, `gap`, `gapX`, `gapY`, `flex`, and dimension helpers.
 */
const FlexBase = forwardRef<HTMLElement, FlexProps>(function Flex(
  {
    as: Component = 'div',
    inline = false,
    direction = 'row',
    wrap,
    align,
    justify,
    alignContent,
    gap,
    gapX,
    gapY,
    flex,
    fullWidth = false,
    fullHeight = false,
    minWidthZero = false,
    minHeightZero = false,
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
        styles.flex,
        inline && styles.inline,
        styles[`direction-${direction}`],
        resolveWrapClass(wrap),
        align !== undefined && styles[`align-${align}`],
        justify !== undefined && styles[`justify-${justify}`],
        alignContent !== undefined && styles[`alignContent-${alignContent}`],
        gap !== undefined && styles[`gap-${normalizeGapKey(gap)}`],
        gapX !== undefined && styles[`gapX-${normalizeGapKey(gapX)}`],
        gapY !== undefined && styles[`gapY-${normalizeGapKey(gapY)}`],
        flex !== undefined && styles[`flex-${flex}`],
        fullWidth && styles.fullWidth,
        fullHeight && styles.fullHeight,
        minWidthZero && styles.minWidthZero,
        minHeightZero && styles.minHeightZero,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
});

export const Flex = Object.assign(FlexBase, {
  Item: FlexItem,
});

export {
  FlexItem,
  type FlexItemProps,
  type FlexItemElement,
  type FlexShorthand,
  type FlexGrowValue,
  type FlexShrinkValue,
  type FlexBasisValue,
  type FlexAlignSelf,
  type FlexOrderValue,
};
