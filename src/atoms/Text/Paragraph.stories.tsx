import type { Meta, StoryObj } from '@storybook/react-vite';
import { Paragraph, Text } from './Text';
import layoutStyles from '../../stories/StoryLayout.module.css';

const ALL_SPACINGS = ['none', 'sm', 'md', 'lg'] as const;
const ALL_SIZES = ['sm', 'md'] as const;
const ALL_TONES = [
  'neutral',
  'primary',
  'secondary',
  'muted',
  'accent',
  'success',
  'warning',
  'danger',
  'info',
] as const;
const ALL_WEIGHTS = ['regular', 'medium', 'semibold', 'bold'] as const;

const meta: Meta<typeof Paragraph> = {
  title: 'Components/Text/Paragraph',
  component: Paragraph,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Atomic paragraph component (`<p>`) tuned for readable multi-line descriptions, executive summaries, and technical documentation on the Blueprint Grid.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    spacing: 'md',
    size: 'md',
    tone: 'primary',
    weight: 'regular',
    children:
      'Body paragraph in the Blueprint Design System. Uses a predictable vertical rhythm, tokenized bottom spacing, and semantic color tones.',
  },
  argTypes: {
    spacing: {
      control: 'inline-radio',
      options: ALL_SPACINGS,
      description: 'Bottom margin (`margin-bottom`) applied after the paragraph.',
    },
    size: {
      control: 'inline-radio',
      options: ALL_SIZES,
      description: 'Paragraph font size preset (`sm` — compact, `md` — standard).',
    },
    tone: {
      control: 'select',
      options: ALL_TONES,
      description: 'Semantic color tone of the paragraph text.',
    },
    weight: {
      control: 'inline-radio',
      options: ALL_WEIGHTS,
      description: 'Font weight preset (`font-weight`).',
    },
    children: {
      control: 'text',
      description: 'Paragraph text content.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Paragraph>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `Paragraph` with all controls (`spacing`, `size`, `tone`, `weight`, `children`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Paragraph — Body text paragraph (&lt;p&gt;)
        </Text>
        <Text variant="caption" tone="secondary">
          Semantic &lt;p&gt; element with configurable bottom spacing, tone, and font weight.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Paragraph {...args} />
      </div>
    </div>
  ),
};

export const PropSpacing: Story = {
  name: 'spacing (Controls: spacing, children)',
  args: {
    spacing: 'md',
    children: 'First paragraph with configurable bottom spacing before the following element.',
  },
  parameters: {
    controls: {
      include: ['spacing', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `spacing` prop (`none`, `sm`, `md`, `lg`). Only `spacing` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          spacing (Controls: spacing, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch spacing (&quot;{args.spacing}&quot;) to adjust the vertical gap between the first
          and second paragraph:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <Paragraph spacing={args.spacing}>{args.children}</Paragraph>
          <Paragraph spacing="none" tone="secondary">
            Reference second paragraph (marks the bottom boundary of the first paragraph margin).
          </Paragraph>
        </div>
      </div>
    </div>
  ),
};

export const PropSizeAll: Story = {
  name: 'size — All Sizes (Control: children)',
  args: {
    children: 'Sample paragraph text comparing compact (sm) and standard (md) body copy sizes.',
  },
  parameters: {
    controls: {
      include: ['children'],
    },
    docs: {
      description: {
        story:
          'Displays all `size` options (`sm`, `md`) simultaneously with a single `children` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          size — All Sizes (Control: children)
        </Text>
        <Text variant="caption" tone="secondary">
          Edit the children control to compare sm and md paragraph sizes:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        {ALL_SIZES.map((sz) => (
          <div key={sz} className={layoutStyles.box}>
            <Text variant="mono" size="2xs" tone="accent">
              size=&quot;{sz}&quot;
            </Text>
            <Paragraph size={sz} spacing="none">
              {args.children}
            </Paragraph>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const PropSizeSingle: Story = {
  name: 'size — Interactive (Controls: size, children)',
  args: {
    size: 'sm',
    children: 'Interactive paragraph with configurable font size.',
  },
  parameters: {
    controls: {
      include: ['size', 'children'],
    },
    docs: {
      description: {
        story: 'Single paragraph with two controls: `size` and `children`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          size — Single Paragraph (Controls: size, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch size (&quot;{args.size}&quot;) and edit children text:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <Paragraph size={args.size} spacing="none">
            {args.children}
          </Paragraph>
        </div>
      </div>
    </div>
  ),
};

export const PropTone: Story = {
  name: 'tone (Controls: tone, children)',
  args: {
    tone: 'secondary',
    children: 'Paragraph rendered with the selected semantic color tone.',
  },
  parameters: {
    controls: {
      include: ['tone', 'children'],
    },
    docs: {
      description: {
        story: 'Demonstrates the `tone` prop. Only `tone` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone (Controls: tone, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Select semantic tone (&quot;{args.tone}&quot;) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <Paragraph tone={args.tone} spacing="none">
            {args.children}
          </Paragraph>
        </div>
      </div>
    </div>
  ),
};

export const PropWeight: Story = {
  name: 'weight (Controls: weight, children)',
  args: {
    weight: 'semibold',
    children: 'Lead paragraph with elevated font weight.',
  },
  parameters: {
    controls: {
      include: ['weight', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `weight` prop. Only `weight` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          weight (Controls: weight, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch weight (&quot;{args.weight}&quot;) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <Paragraph weight={args.weight} spacing="none">
            {args.children}
          </Paragraph>
        </div>
      </div>
    </div>
  ),
};
