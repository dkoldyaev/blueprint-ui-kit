import { describe, expect, it } from 'vitest';
import { Flex, FlexItem } from '../Flex';
import { render, screen } from '@testing-library/react';

describe('Flex & FlexItem atoms', () => {
  it('renders a flex container with direction, gap, gapX, gapY, wrap, align, and justify classes', () => {
    render(
      <Flex
        data-testid="flex-box"
        direction="column"
        wrap
        align="center"
        justify="between"
        gap="md"
        gapX="lg"
        gapY="sm"
        fullWidth
        fullHeight
      >
        <span>Child A</span>
        <span>Child B</span>
      </Flex>,
    );

    const box = screen.getByTestId('flex-box');
    expect(box.tagName).toBe('DIV');
    expect(box.className).toMatch(/flex/);
    expect(box.className).toMatch(/direction-column/);
    expect(box.className).toMatch(/wrap-wrap/);
    expect(box.className).toMatch(/align-center/);
    expect(box.className).toMatch(/justify-between/);
    expect(box.className).toMatch(/gap-md/);
    expect(box.className).toMatch(/gapX-lg/);
    expect(box.className).toMatch(/gapY-sm/);
    expect(box.className).toMatch(/fullWidth/);
    expect(box.className).toMatch(/fullHeight/);
  });

  it('supports inline-flex, boolean wrap={false}, fractional gap tokens, and polymorphic as tag', () => {
    render(
      <Flex as="section" inline wrap={false} gap="1.5" data-testid="inline-flex">
        Content
      </Flex>,
    );

    const el = screen.getByTestId('inline-flex');
    expect(el.tagName).toBe('SECTION');
    expect(el.className).toMatch(/inline/);
    expect(el.className).toMatch(/wrap-nowrap/);
    expect(el.className).toMatch(/gap-1-5/);
  });

  it('renders FlexItem (and Flex.Item) with flex, grow, shrink, basis, alignSelf, order, and minWidthZero', () => {
    render(
      <Flex data-testid="parent-flex">
        <FlexItem
          data-testid="item-1"
          flex="1"
          grow={2}
          shrink={0}
          basis="grid-4"
          alignSelf="end"
          order="last"
          minWidthZero
        >
          Item 1
        </FlexItem>
        <Flex.Item data-testid="item-2" grow shrink={false} order={1}>
          Item 2
        </Flex.Item>
      </Flex>,
    );

    const item1 = screen.getByTestId('item-1');
    expect(item1.className).toMatch(/flexItem/);
    expect(item1.className).toMatch(/flex-1/);
    expect(item1.className).toMatch(/grow-2/);
    expect(item1.className).toMatch(/shrink-0/);
    expect(item1.className).toMatch(/basis-grid-4/);
    expect(item1.className).toMatch(/alignSelf-end/);
    expect(item1.className).toMatch(/order-last/);
    expect(item1.className).toMatch(/minWidthZero/);

    const item2 = screen.getByTestId('item-2');
    expect(item2.className).toMatch(/grow-1/);
    expect(item2.className).toMatch(/shrink-0/);
    expect(item2.className).toMatch(/order-1/);
  });
});
