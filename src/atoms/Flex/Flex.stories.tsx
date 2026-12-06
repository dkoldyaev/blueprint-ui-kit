import { Badge, Button, Text } from '../../atoms';
import { Flex, type FlexGap } from './Flex';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';

const GAP_OPTIONS: readonly FlexGap[] = [
  'none',
  '2xs',
  'xs',
  '1.5',
  'sm',
  '2.5',
  'md',
  '3.5',
  'lg',
  '5',
  'xl',
  '2xl',
  'grid',
  '10',
  '12',
  '16',
];

const meta: Meta<typeof Flex> = {
  title: 'Components/Flex/Flex',
  component: Flex,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A universal tokenized Flexbox container atom `Flex` (`display: flex` or `display: inline-flex`). Provides declarative props for `direction`, `wrap` (boolean `true`/`false` or `' +
          '`"nowrap" | "wrap" | "wrap-reverse"`), `align` (`align-items`), `justify` (`justify-content`), `alignContent` (`align-content`), unified `gap`, independent horizontal `gapX` (`column-gap`) and vertical `gapY` (`row-gap`), `fullWidth`, `fullHeight`, and polymorphic `as` tags.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    as: 'div',
    inline: false,
    direction: 'row',
    wrap: 'wrap',
    align: 'center',
    justify: 'start',
    gap: 'sm',
    fullWidth: true,
    fullHeight: false,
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
        'ul',
        'ol',
        'li',
        'form',
      ],
      description: 'HTML element tag rendered for the flex container.',
    },
    inline: {
      control: 'boolean',
      description:
        'Switches between `display: flex` (`false`) and `display: inline-flex` (`true`).',
    },
    direction: {
      control: 'inline-radio',
      options: ['row', 'row-reverse', 'column', 'column-reverse'],
      description: 'Main axis direction (`flex-direction`).',
    },
    wrap: {
      control: 'select',
      options: [true, false, 'nowrap', 'wrap', 'wrap-reverse'],
      description:
        'Line wrapping mode (`flex-wrap`). Supports boolean (`true` -> `wrap`, `false` -> `nowrap`) or explicit CSS keywords.',
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end', 'stretch', 'baseline'],
      description: 'Cross-axis item alignment (`align-items`).',
    },
    justify: {
      control: 'select',
      options: ['start', 'center', 'end', 'between', 'around', 'evenly'],
      description: 'Main-axis content distribution (`justify-content`).',
    },
    alignContent: {
      control: 'select',
      options: [undefined, 'start', 'center', 'end', 'between', 'around', 'evenly', 'stretch'],
      description: 'Multi-line cross-axis distribution (`align-content`).',
    },
    gap: {
      control: 'select',
      options: [undefined, ...GAP_OPTIONS],
      description: 'Tokenized spacing along both axes (`gap`).',
    },
    gapX: {
      control: 'select',
      options: [undefined, ...GAP_OPTIONS],
      description: 'Tokenized horizontal spacing (`column-gap`). Overrides horizontal `gap`.',
    },
    gapY: {
      control: 'select',
      options: [undefined, ...GAP_OPTIONS],
      description: 'Tokenized vertical spacing (`row-gap`). Overrides vertical `gap`.',
    },
    flex: {
      control: 'select',
      options: [undefined, '1', 'auto', 'initial', 'none'],
      description: 'CSS `flex` shorthand when this container is also a flex child.',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Expands the flex container to `width: 100%`.',
    },
    fullHeight: {
      control: 'boolean',
      description: 'Expands the flex container to `height: 100%`.',
    },
    minWidthZero: {
      control: 'boolean',
      description: 'Sets `min-width: 0` so nested truncated text does not overflow.',
    },
    minHeightZero: {
      control: 'boolean',
      description: 'Sets `min-height: 0` for nested scrollable flex layouts.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Flex>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `Flex`. Configure `direction`, `wrap`, `align`, `justify`, `gap`, `gapX`, `gapY`, `inline`, and `fullWidth` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Flex — Universal tokenized Flexbox container
        </Text>
        <Text variant="caption" tone="secondary">
          direction=&quot;{args.direction}&quot; | wrap=&quot;{String(args.wrap)}&quot; | gap=&quot;
          {args.gap ?? 'none'}&quot; | align=&quot;{args.align}&quot; | justify=&quot;{args.justify}
          &quot;
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <Flex {...args}>
            <Badge tone="accent" size="md">
              Item 01
            </Badge>
            <Badge tone="info" size="md">
              Item 02
            </Badge>
            <Badge tone="success" size="md">
              Item 03
            </Badge>
            <Badge tone="warning" size="md">
              Item 04
            </Badge>
          </Flex>
        </div>
      </div>
    </div>
  ),
};

export const DirectionAll: Story = {
  name: 'direction — All 4 Directions (Control: gap)',
  args: {
    gap: 'sm',
  },
  parameters: {
    controls: { include: ['gap'] },
    docs: {
      description: {
        story:
          'Comparison of all 4 `direction` values (`row`, `row-reverse`, `column`, `column-reverse`). Only the `gap` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          direction (All 4 directions) — Controls: [gap]
        </Text>
        <Text variant="caption" tone="secondary">
          Adjust gap in the Controls panel to preview spacing across all 4 flex directions:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.grid2}>
          {(['row', 'row-reverse', 'column', 'column-reverse'] as const).map((dir) => (
            <div key={dir} className={layoutStyles.box}>
              <Text variant="mono" size="xs" tone="muted">
                direction=&quot;{dir}&quot;
              </Text>
              <Flex direction={dir} gap={args.gap} align="start">
                <Badge tone="primary">1. First</Badge>
                <Badge tone="accent">2. Second</Badge>
                <Badge tone="success">3. Third</Badge>
              </Flex>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const DirectionInteractive: Story = {
  name: 'direction — Interactive (Controls: direction, gap)',
  args: {
    direction: 'row',
    gap: 'md',
  },
  parameters: {
    controls: { include: ['direction', 'gap'] },
    docs: {
      description: {
        story:
          'Interactive single-container preview for `direction` and `gap`. Active controls: `direction` and `gap`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          direction (Interactive) — Controls: [direction, gap]
        </Text>
        <Text variant="caption" tone="secondary">
          Switch direction and gap in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <Flex direction={args.direction} gap={args.gap}>
            <Badge tone="primary">Step 01</Badge>
            <Badge tone="info">Step 02</Badge>
            <Badge tone="success">Step 03</Badge>
          </Flex>
        </div>
      </div>
    </div>
  ),
};

export const GapAndAxisGaps: Story = {
  name: 'gap, gapX & gapY (Controls: gap, gapX, gapY)',
  args: {
    gap: undefined,
    gapX: 'xl',
    gapY: 'xs',
  },
  parameters: {
    controls: { include: ['gap', 'gapX', 'gapY'] },
    docs: {
      description: {
        story:
          '`gap` sets uniform spacing on both axes, while `gapX` (`column-gap`) and `gapY` (`row-gap`) independently control horizontal and vertical spacing in wrapped flex layouts. Active controls: `gap`, `gapX`, and `gapY`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          gap, gapX &amp; gapY — Controls: [gap, gapX, gapY]
        </Text>
        <Text variant="caption" tone="secondary">
          Configure independent horizontal (gapX=&quot;{args.gapX ?? 'unset'}&quot;) and vertical
          (gapY=&quot;{args.gapY ?? 'unset'}&quot;) spacing:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <Flex wrap gap={args.gap} gapX={args.gapX} gapY={args.gapY}>
            {['Alpha', 'Bravo', 'Charlie', 'Delta', 'Echo', 'Foxtrot', 'Golf', 'Hotel'].map(
              (item) => (
                <Badge key={item} variant="chip" size="sm" tone="accent">
                  {item}
                </Badge>
              ),
            )}
          </Flex>
        </div>
      </div>
    </div>
  ),
};

export const Wrap: Story = {
  name: 'wrap (Control: wrap)',
  args: {
    wrap: true,
  },
  parameters: {
    controls: { include: ['wrap'] },
    docs: {
      description: {
        story:
          '`wrap` enables or disables line wrapping (`true` / `"wrap"`, `false` / `"nowrap"`, or `"wrap-reverse"`). Only the `wrap` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          wrap (boolean | &quot;nowrap&quot; | &quot;wrap&quot; | &quot;wrap-reverse&quot;) —
          Controls: [wrap]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle wrap between true, false, and wrap-reverse inside a narrow 320px container:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <Flex wrap={args.wrap} gap="xs">
            {['Token 01', 'Token 02', 'Token 03', 'Token 04', 'Token 05', 'Token 06'].map(
              (label) => (
                <Badge key={label} tone="info" size="sm">
                  {label}
                </Badge>
              ),
            )}
          </Flex>
        </div>
      </div>
    </div>
  ),
};

export const AlignAndJustify: Story = {
  name: 'align & justify (Controls: align, justify)',
  args: {
    align: 'center',
    justify: 'between',
  },
  parameters: {
    controls: { include: ['align', 'justify'] },
    docs: {
      description: {
        story:
          '`align` controls cross-axis alignment (`start`, `center`, `end`, `stretch`, `baseline`), while `justify` controls main-axis distribution (`start`, `center`, `end`, `between`, `around`, `evenly`). Active controls: `align` and `justify`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          align &amp; justify — Controls: [align, justify]
        </Text>
        <Text variant="caption" tone="secondary">
          Switch align and justify in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <Flex align={args.align} justify={args.justify} gap="sm" fullWidth>
            <Button size="sm" variant="secondary">
              Small Control
            </Button>
            <Button size="lg" variant="primary">
              Primary Action
            </Button>
            <Badge tone="success" size="sm">
              Status OK
            </Badge>
          </Flex>
        </div>
      </div>
    </div>
  ),
};

export const InlineAndFullWidth: Story = {
  name: 'inline & fullWidth (Controls: inline, fullWidth)',
  args: {
    inline: true,
    fullWidth: false,
  },
  parameters: {
    controls: { include: ['inline', 'fullWidth'] },
    docs: {
      description: {
        story:
          '`inline` switches the container to `display: inline-flex` so it shrinks to fit its content inline, while `fullWidth` stretches it to `width: 100%`. Active controls: `inline` and `fullWidth`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          inline &amp; fullWidth — Controls: [inline, fullWidth]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle inline and fullWidth in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Flex
          inline={args.inline}
          fullWidth={args.fullWidth}
          align="center"
          justify="between"
          gap="sm"
          className={layoutStyles.box}
        >
          <Badge tone="accent">inline={String(args.inline)}</Badge>
          <Badge tone="info">fullWidth={String(args.fullWidth)}</Badge>
        </Flex>
      </div>
    </div>
  ),
};
