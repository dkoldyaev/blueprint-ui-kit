import { Button, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Tooltip } from './Tooltip';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'An accessible `Tooltip` popover built on `@radix-ui/react-tooltip` and the `<OverlayProvider>` portal. Displays a monospace tooltip label (`<Text variant="mono">`) on pointer hover or keyboard focus.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    content: 'Triggers an asynchronous background synchronization job via SSE',
    side: 'top',
    align: 'center',
    delayDuration: 150,
  },
  argTypes: {
    content: {
      control: 'text',
      description: 'Text or content displayed inside the tooltip.',
    },
    side: {
      control: 'inline-radio',
      options: ['top', 'right', 'bottom', 'left'],
      description: 'Preferred side of the trigger where the tooltip appears.',
    },
    align: {
      control: 'inline-radio',
      options: ['start', 'center', 'end'],
      description: 'Alignment of the tooltip along the chosen side.',
    },
    delayDuration: {
      control: { type: 'number', min: 0, max: 1000, step: 50 },
      description: 'Delay in milliseconds before showing the tooltip on pointer hover.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `Tooltip`. Hover over the button and adjust `content`, `side`, `align`, and `delayDuration` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Tooltip — Hover and focus popover hint
        </Text>
        <Text variant="caption" tone="secondary">
          Hover or focus with Tab on the button below:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Tooltip {...args}>
            <Button variant="primary">Hover to preview Tooltip</Button>
          </Tooltip>
        </div>
      </div>
    </div>
  ),
};

export const SideAll: Story = {
  name: 'side — All 4 Sides (Control: content)',
  args: {
    content: 'Sample tooltip text',
  },
  parameters: {
    controls: { include: ['content'] },
    docs: {
      description: {
        story:
          'Comparison of all 4 `side` placements: `top`, `bottom`, `left`, `right`. Only the `content` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          side (All 4 sides) — Controls: [content]
        </Text>
        <Text variant="caption" tone="secondary">
          Hover over the buttons below to compare top, bottom, left, and right placements:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Tooltip content={args.content} side="top" delayDuration={0}>
            <Button variant="secondary" size="sm">
              side=&quot;top&quot;
            </Button>
          </Tooltip>
          <Tooltip content={args.content} side="bottom" delayDuration={0}>
            <Button variant="secondary" size="sm">
              side=&quot;bottom&quot;
            </Button>
          </Tooltip>
          <Tooltip content={args.content} side="left" delayDuration={0}>
            <Button variant="secondary" size="sm">
              side=&quot;left&quot;
            </Button>
          </Tooltip>
          <Tooltip content={args.content} side="right" delayDuration={0}>
            <Button variant="secondary" size="sm">
              side=&quot;right&quot;
            </Button>
          </Tooltip>
        </div>
      </div>
    </div>
  ),
};

export const SideAndAlignInteractive: Story = {
  name: 'side & align — Interactive (Controls: side, align)',
  args: {
    side: 'right',
    align: 'center',
  },
  parameters: {
    controls: { include: ['side', 'align'] },
    docs: {
      description: {
        story:
          '`side` (`top`, `right`, `bottom`, `left`) sets the placement side, while `align` (`start`, `center`, `end`) controls alignment along the trigger edge. Active controls: `side` and `align`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          side &amp; align — Controls: [side, align]
        </Text>
        <Text variant="caption" tone="secondary">
          Change side and align in the Controls panel and hover over the button:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Tooltip
            content={`side="${args.side}", align="${args.align}"`}
            side={args.side}
            align={args.align}
            delayDuration={0}
          >
            <Button variant="primary">
              Interactive ({args.side} / {args.align})
            </Button>
          </Tooltip>
        </div>
      </div>
    </div>
  ),
};

export const ContentAndDelayDuration: Story = {
  name: 'content & delayDuration (Controls: content, delayDuration)',
  args: {
    content: 'Instant tooltip (delayDuration = 0ms)',
    delayDuration: 0,
  },
  parameters: {
    controls: { include: ['content', 'delayDuration'] },
    docs: {
      description: {
        story:
          '`content` defines the tooltip label, while `delayDuration` adjusts the hover delay in milliseconds before opening. Active controls: `content` and `delayDuration`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          content &amp; delayDuration — Controls: [content, delayDuration]
        </Text>
        <Text variant="caption" tone="secondary">
          Edit content and delayDuration in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Tooltip content={args.content} delayDuration={args.delayDuration}>
            <Button variant="secondary">Test delay ({args.delayDuration}ms)</Button>
          </Tooltip>
        </div>
      </div>
    </div>
  ),
};
