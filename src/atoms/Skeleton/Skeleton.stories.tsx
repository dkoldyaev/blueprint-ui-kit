import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Skeleton } from './Skeleton';
import { Text } from '../Text';

const ALL_VARIANTS = ['text', 'rect', 'circle', 'chip'] as const;
const ALL_WIDTHS = ['25', '50', '60', '75', '85', '100', 'full'] as const;
const ALL_HEIGHTS = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Atomic loading placeholder `Skeleton` snapped to the 32px Blueprint Grid. Supports `text`, `rect`, `circle`, and `chip` shapes, tokenized percentage widths (`width`), vertical heights (`height`), and shimmer animation (`animated`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    variant: 'text',
    width: '75',
    height: 'md',
    animated: true,
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ALL_VARIANTS,
      description: 'Geometric shape of the skeleton (`text`, `rect`, `circle`, `chip`).',
    },
    width: {
      control: 'select',
      options: ALL_WIDTHS,
      description: 'Percentage width relative to the parent container (`25%`..`100%`).',
    },
    height: {
      control: 'inline-radio',
      options: ALL_HEIGHTS,
      description: 'Height preset (`xs`, `sm`, `md`, `lg`, `xl`).',
    },
    animated: {
      control: 'boolean',
      description: 'Enables or disables the shimmer loading animation.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `Skeleton` with all controls (`variant`, `width`, `height`, `animated`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Skeleton — Animated content loading placeholder (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Renders an aria-hidden=&quot;true&quot; placeholder to prevent Cumulative Layout Shift
          (CLS) while asynchronous data loads.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Skeleton {...args} />
      </div>
    </div>
  ),
};

export const PropVariantAll: Story = {
  name: 'variant — All Shapes (Controls: width, height)',
  args: {
    width: '50',
    height: 'md',
  },
  parameters: {
    controls: {
      include: ['width', 'height'],
    },
    docs: {
      description: {
        story:
          'Displays all 4 `variant` shapes (`text`, `rect`, `circle`, `chip`) simultaneously. Only `width` and `height` are exposed in Controls so you can compare how all shapes respond to dimensions.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          variant — All Shapes (Controls: width, height)
        </Text>
        <Text variant="caption" tone="secondary">
          Adjust width and height in Controls to see how all 4 shapes respond:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.stackSm}>
          {ALL_VARIANTS.map((v) => (
            <div key={v} className={layoutStyles.box}>
              <Text variant="mono" size="xs" tone="secondary">
                variant=&quot;{v}&quot; (width=&quot;{args.width}&quot;, height=&quot;{args.height}
                &quot;)
              </Text>
              <Skeleton variant={v} width={args.width} height={args.height} animated />
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropVariantSingle: Story = {
  name: 'variant — Interactive (Control: variant)',
  args: {
    variant: 'chip',
  },
  parameters: {
    controls: {
      include: ['variant'],
    },
    docs: {
      description: {
        story: 'Interactive single skeleton block with only the `variant` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          variant — Single Block (Control: variant)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch variant (&quot;text&quot; | &quot;rect&quot; | &quot;circle&quot; |
          &quot;chip&quot;) in Controls:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Skeleton variant={args.variant} width="50" height="lg" animated />
      </div>
    </div>
  ),
};

export const PropDimensionsAcrossVariants: Story = {
  name: 'width & height — Across All Variants (Controls: width, height)',
  args: {
    width: '75',
    height: 'lg',
  },
  parameters: {
    controls: {
      include: ['width', 'height'],
    },
    docs: {
      description: {
        story:
          'Renders all `variant` shapes (`text`, `rect`, `circle`, `chip`) simultaneously with only two controls (`width` and `height`) regulating their dimensions.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          width &amp; height (Controls: width, height)
        </Text>
        <Text variant="caption" tone="secondary">
          Two controls (width and height) regulate dimensions across all shape variants
          simultaneously:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.stackSm}>
          {ALL_VARIANTS.map((v) => (
            <div key={v} className={layoutStyles.stackSm}>
              <Text variant="mono" size="2xs" tone="muted">
                &lt;Skeleton variant=&quot;{v}&quot; width=&quot;{args.width}&quot; height=&quot;
                {args.height}&quot; /&gt;
              </Text>
              <Skeleton variant={v} width={args.width} height={args.height} animated />
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropWidthScale: Story = {
  name: 'width — Percentage Scale (Control: width)',
  args: {
    width: '60',
  },
  parameters: {
    controls: {
      include: ['width'],
    },
    docs: {
      description: {
        story:
          'Interactive demonstration of `width` with a single `width` control (`25`, `50`, `60`, `75`, `85`, `100`, `full`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          width (Control: width)
        </Text>
        <Text variant="caption" tone="secondary">
          Change width in Controls for the top specimen and compare with the full width scale below:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <Text variant="mono" size="xs" tone="accent">
            Active: width=&quot;{args.width}&quot;
          </Text>
          <Skeleton variant="text" width={args.width} height="md" />
        </div>
        <div className={layoutStyles.stackSm}>
          {ALL_WIDTHS.map((w) => (
            <Skeleton key={w} variant="text" width={w} height="xs" />
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropHeightScale: Story = {
  name: 'height — Vertical Scale xs–xl (Control: height)',
  args: {
    height: 'lg',
  },
  parameters: {
    controls: {
      include: ['height'],
    },
    docs: {
      description: {
        story:
          'Interactive demonstration of `height` with a single `height` control (`xs`, `sm`, `md`, `lg`, `xl`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          height (Control: height)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch height in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <Text variant="mono" size="xs" tone="accent">
            Active: height=&quot;{args.height}&quot;
          </Text>
          <Skeleton variant="rect" width="75" height={args.height} />
        </div>
        <div className={layoutStyles.stackSm}>
          {ALL_HEIGHTS.map((h) => (
            <Skeleton key={h} variant="rect" width="50" height={h} />
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropAnimated: Story = {
  name: 'animated (Control: animated)',
  args: {
    animated: true,
  },
  parameters: {
    controls: {
      include: ['animated'],
    },
    docs: {
      description: {
        story: 'Demonstrates the `animated` prop with a single boolean `animated` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          animated (Control: animated)
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle animated ({String(args.animated)}) in Controls:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Skeleton variant="rect" width="75" height="lg" animated={args.animated} />
      </div>
    </div>
  ),
};
