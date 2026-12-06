import { Badge, Text } from '../../atoms';
import { Flex, FlexItem } from './Flex';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';

const meta: Meta<typeof FlexItem> = {
  title: 'Components/Flex/FlexItem',
  component: FlexItem,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A tokenized flex child wrapper atom `FlexItem` (also available as `<Flex.Item>`). Controls child flex sizing and placement inside a `<Flex>` container: `flex` shorthand (`"1" | "auto" | "initial" | "none"`), `grow` (`flex-grow`), `shrink` (`flex-shrink`), `basis` (`flex-basis` percentages or 32px Blueprint grid unit multiples `"grid-1"`..`"grid-12"`), `alignSelf` (`align-self`), `order`, and overflow resets (`minWidthZero`, `minHeightZero`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    as: 'div',
    flex: '1',
    grow: undefined,
    shrink: undefined,
    basis: undefined,
    alignSelf: 'auto',
    order: 'none',
    minWidthZero: false,
    minHeightZero: false,
  },
  argTypes: {
    as: {
      control: 'select',
      options: [
        'div',
        'span',
        'section',
        'article',
        'aside',
        'header',
        'footer',
        'main',
        'nav',
        'li',
      ],
      description: 'HTML element tag rendered for the flex item.',
    },
    flex: {
      control: 'select',
      options: [undefined, '1', 'auto', 'initial', 'none'],
      description:
        'CSS `flex` shorthand preset (`"1"` -> `1 1 0%`, `"auto"` -> `1 1 auto`, `"initial"` -> `0 1 auto`, `"none"` -> `0 0 auto`).',
    },
    grow: {
      control: 'select',
      options: [undefined, true, false, 0, 1, 2, 3],
      description: 'CSS `flex-grow` factor.',
    },
    shrink: {
      control: 'select',
      options: [undefined, true, false, 0, 1],
      description: 'CSS `flex-shrink` factor.',
    },
    basis: {
      control: 'select',
      options: [
        undefined,
        'auto',
        '0',
        'full',
        'half',
        'third',
        'quarter',
        'grid-1',
        'grid-2',
        'grid-3',
        'grid-4',
        'grid-6',
        'grid-8',
        'grid-10',
        'grid-12',
      ],
      description:
        'CSS `flex-basis` preset (percentage or 32px Blueprint grid unit multiple `calc(var(--ui-grid-cell) * N)`).',
    },
    alignSelf: {
      control: 'select',
      options: ['auto', 'start', 'center', 'end', 'stretch', 'baseline'],
      description: 'Cross-axis alignment override (`align-self`) for this individual item.',
    },
    order: {
      control: 'select',
      options: ['none', 'first', 'last', 0, 1, 2, 3, 4, 5],
      description: 'Visual order (`order`) within the parent `<Flex>` container.',
    },
    minWidthZero: {
      control: 'boolean',
      description: 'Sets `min-width: 0` so truncated text inside the flex item does not overflow.',
    },
    minHeightZero: {
      control: 'boolean',
      description: 'Sets `min-height: 0` for scrollable children inside column flex items.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof FlexItem>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `FlexItem` inside a `<Flex>` row. Adjust `flex`, `grow`, `shrink`, `basis`, `alignSelf`, and `order` for the middle highlighted item via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          FlexItem — Configurable child element inside a Flex container
        </Text>
        <Text variant="caption" tone="secondary">
          The middle item (Item #2) is controlled by the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Flex gap="sm" align="start" fullWidth className={layoutStyles.box}>
          <FlexItem className={layoutStyles.box}>
            <Badge tone="neutral">Item #1 (Static)</Badge>
          </FlexItem>
          <FlexItem {...args} className={layoutStyles.box}>
            <Badge tone="accent">
              Item #2 (Interactive FlexItem: flex={String(args.flex ?? 'unset')}, basis=
              {String(args.basis ?? 'unset')})
            </Badge>
          </FlexItem>
          <FlexItem className={layoutStyles.box}>
            <Badge tone="neutral">Item #3 (Static)</Badge>
          </FlexItem>
        </Flex>
      </div>
    </div>
  ),
};

export const FlexAndGrow: Story = {
  name: 'flex, grow & shrink (Controls: flex, grow, shrink)',
  args: {
    flex: '1',
    grow: undefined,
    shrink: undefined,
  },
  parameters: {
    controls: { include: ['flex', 'grow', 'shrink'] },
    docs: {
      description: {
        story:
          '`flex`, `grow`, and `shrink` control how the flex item expands or contracts relative to sibling items. Active controls: `flex`, `grow`, and `shrink`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          flex, grow &amp; shrink — Controls: [flex, grow, shrink]
        </Text>
        <Text variant="caption" tone="secondary">
          Modify flex, grow, and shrink on the first item below:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Flex gap="sm" fullWidth>
          <FlexItem
            flex={args.flex}
            grow={args.grow}
            shrink={args.shrink}
            className={layoutStyles.box}
          >
            <Badge tone="accent">
              Configurable Item (flex={String(args.flex)}, grow={String(args.grow)})
            </Badge>
          </FlexItem>
          <FlexItem flex="none" className={layoutStyles.box}>
            <Badge tone="info">Fixed Sibling (flex=&quot;none&quot;)</Badge>
          </FlexItem>
        </Flex>
      </div>
    </div>
  ),
};

export const Basis: Story = {
  name: 'basis — Grid & Percentage Presets (Control: basis)',
  args: {
    basis: 'grid-6',
  },
  parameters: {
    controls: { include: ['basis'] },
    docs: {
      description: {
        story:
          '`basis` sets `flex-basis` to standard percentages (`full`, `half`, `third`, `quarter`) or 32px Blueprint grid multiples (`grid-1` = 32px up to `grid-12` = 384px). Only the `basis` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          basis (Percentage &amp; 32px Grid Multiples) — Controls: [basis]
        </Text>
        <Text variant="caption" tone="secondary">
          Select basis in the Controls panel (e.g. grid-4 = 128px, grid-6 = 192px, half = 50%):
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Flex gap="sm" fullWidth>
          <FlexItem basis={args.basis} shrink={0} className={layoutStyles.box}>
            <Badge tone="accent">basis=&quot;{args.basis}&quot;</Badge>
          </FlexItem>
          <FlexItem flex="1" className={layoutStyles.box}>
            <Badge tone="neutral">Remaining Space (flex=&quot;1&quot;)</Badge>
          </FlexItem>
        </Flex>
      </div>
    </div>
  ),
};

export const AlignSelfAndOrder: Story = {
  name: 'alignSelf & order (Controls: alignSelf, order)',
  args: {
    alignSelf: 'end',
    order: 'last',
  },
  parameters: {
    controls: { include: ['alignSelf', 'order'] },
    docs: {
      description: {
        story:
          '`alignSelf` overrides cross-axis alignment for a single item, while `order` (`"first"`, `"last"`, `0..5`) changes its visual position without altering DOM order. Active controls: `alignSelf` and `order`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          alignSelf &amp; order — Controls: [alignSelf, order]
        </Text>
        <Text variant="caption" tone="secondary">
          Change order (&quot;first&quot;, &quot;last&quot;, 0..5) and alignSelf on Item A:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Flex gap="sm" align="start" fullWidth className={layoutStyles.box}>
          <FlexItem alignSelf={args.alignSelf} order={args.order} className={layoutStyles.box}>
            <Badge tone="success">
              Item A (order=&quot;{String(args.order)}&quot;, alignSelf=&quot;{args.alignSelf}
              &quot;)
            </Badge>
          </FlexItem>
          <FlexItem order={1} className={layoutStyles.box}>
            <div className={layoutStyles.stackSm}>
              <Badge tone="neutral">Item B (order=1)</Badge>
              <Text variant="caption" tone="muted">
                Taller sibling block to demonstrate cross-axis alignSelf
              </Text>
            </div>
          </FlexItem>
          <FlexItem order={2} className={layoutStyles.box}>
            <Badge tone="neutral">Item C (order=2)</Badge>
          </FlexItem>
        </Flex>
      </div>
    </div>
  ),
};

export const MinWidthZero: Story = {
  name: 'minWidthZero — Text Truncation Inside Flex (Control: minWidthZero)',
  args: {
    minWidthZero: true,
  },
  parameters: {
    controls: { include: ['minWidthZero'] },
    docs: {
      description: {
        story:
          'When `minWidthZero={true}`, the flex item sets `min-width: 0`, allowing child `<Text truncate>` elements to truncate with an ellipsis instead of pushing the flex container wider. Only the `minWidthZero` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          minWidthZero (boolean) — Controls: [minWidthZero]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle minWidthZero inside a 320px container with a long single-line string:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <Flex gap="sm" align="center" fullWidth className={layoutStyles.box}>
            <FlexItem flex="1" minWidthZero={args.minWidthZero}>
              <Text truncate variant="mono" size="sm">
                very-long-identifier-that-requires-min-width-zero-to-truncate-cleanly-in-flexbox
              </Text>
            </FlexItem>
            <FlexItem shrink={0}>
              <Badge tone="accent" size="xs">
                Fixed Badge
              </Badge>
            </FlexItem>
          </Flex>
        </div>
      </div>
    </div>
  ),
};
