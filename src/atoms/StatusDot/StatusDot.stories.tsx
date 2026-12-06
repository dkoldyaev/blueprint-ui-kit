import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { StatusDot } from './StatusDot';
import { Text } from '../Text';

const ALL_SIZES = ['xs', 'sm', 'md', 'lg'] as const;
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

const meta: Meta<typeof StatusDot> = {
  title: 'Components/StatusDot',
  component: StatusDot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Atomic dot indicator `StatusDot` for displaying live connection telemetry, board column color markers, `StepperItem` timeline nodes, and activity indicators. Supports semantic color tones (`tone`), sizes (`xs`, `sm`, `md`, `lg`), pulsing animation (`pulse`), and ambient glow (`glow`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    tone: 'success',
    size: 'md',
    pulse: false,
    glow: false,
    label: 'Worker node online',
  },
  argTypes: {
    tone: {
      control: 'select',
      options: ALL_TONES,
      description: 'Semantic color tone of the indicator.',
    },
    size: {
      control: 'inline-radio',
      options: ALL_SIZES,
      description: 'Dot diameter preset (`xs`, `sm`, `md`, `lg`).',
    },
    pulse: {
      control: 'boolean',
      description: 'Enables a pulsing keyframe animation for active processes.',
    },
    glow: {
      control: 'boolean',
      description: 'Adds a semantic neon glow around the dot.',
    },
    label: {
      control: 'text',
      description:
        'Accessible label (`aria-label`). When provided, applies `role="status"` to the element.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof StatusDot>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `StatusDot` with all controls (`tone`, `size`, `pulse`, `glow`, `label`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          StatusDot — Semantic status dot indicator (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Used in column headers, color pickers, timeline steppers, and telemetry bars.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <StatusDot {...args} />
          <Text variant="mono" size="xs" tone="secondary">
            tone=&quot;{args.tone}&quot; | size=&quot;{args.size}&quot;
          </Text>
        </div>
      </div>
    </div>
  ),
};

export const PropToneAll: Story = {
  name: 'tone — All Tones (Controls: pulse, glow)',
  args: {
    pulse: false,
    glow: false,
  },
  parameters: {
    controls: {
      include: ['pulse', 'glow'],
    },
    docs: {
      description: {
        story:
          'Displays all 9 semantic `tone` values simultaneously. Only `pulse` and `glow` are exposed in Controls to preview visual effects across the entire palette.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone — All Semantic Tones (Controls: pulse, glow)
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle pulse or glow in Controls to compare all 9 semantic tones:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          {ALL_TONES.map((t) => (
            <div key={t} className={layoutStyles.box}>
              <Text variant="mono" size="2xs" tone="muted">
                {t}
              </Text>
              <StatusDot tone={t} size="lg" pulse={args.pulse} glow={args.glow} />
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropToneSingle: Story = {
  name: 'tone — Interactive (Control: tone)',
  args: {
    tone: 'accent',
  },
  parameters: {
    controls: {
      include: ['tone'],
    },
    docs: {
      description: {
        story: 'Single indicator dot with a single `tone` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone — Single Dot (Control: tone)
        </Text>
        <Text variant="caption" tone="secondary">
          Select tone (&quot;{args.tone}&quot;) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <StatusDot tone={args.tone} size="lg" />
        </div>
      </div>
    </div>
  ),
};

export const PropSize: Story = {
  name: 'size (Control: size)',
  args: {
    size: 'md',
  },
  parameters: {
    controls: {
      include: ['size'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `size` prop (`xs`, `sm`, `md`, `lg`) with a single `size` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          size (Control: size)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch size (&quot;{args.size}&quot;) for the top dot and compare with the full scale
          below:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <StatusDot size={args.size} tone="accent" />
        </div>
        <div className={layoutStyles.row}>
          {ALL_SIZES.map((sz) => (
            <StatusDot key={sz} size={sz} tone="primary" />
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropPulseAndGlow: Story = {
  name: 'pulse & glow (Controls: pulse, glow)',
  args: {
    pulse: true,
    glow: true,
  },
  parameters: {
    controls: {
      include: ['pulse', 'glow'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `pulse` and `glow` visual effects with only those two controls enabled.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          pulse &amp; glow (Controls: pulse, glow)
        </Text>
        <Text variant="caption" tone="secondary">
          pulse={String(args.pulse)} | glow={String(args.glow)}:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <StatusDot tone="success" size="lg" pulse={args.pulse} glow={args.glow} />
          <StatusDot tone="info" size="lg" pulse={args.pulse} glow={args.glow} />
          <StatusDot tone="danger" size="lg" pulse={args.pulse} glow={args.glow} />
        </div>
      </div>
    </div>
  ),
};
