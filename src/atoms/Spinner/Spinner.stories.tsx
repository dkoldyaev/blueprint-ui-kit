import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Spinner } from './Spinner';
import { Text } from '../Text';

const ALL_SIZES = ['xs', 'sm', 'md', 'lg'] as const;

const meta: Meta<typeof Spinner> = {
  title: 'Components/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Atomic loading indicator `Spinner` with built-in screen reader support (`role="status"`, `aria-live="polite"`, and visually hidden `label` text).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    size: 'md',
    label: 'Loading data...',
  },
  argTypes: {
    size: {
      control: 'inline-radio',
      options: ALL_SIZES,
      description: 'Spinner dimension preset (`xs`, `sm`, `md`, `lg`).',
    },
    label: {
      control: 'text',
      description: 'Visually hidden accessible status announcement for screen readers.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Spinner>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story: 'Base interactive demonstration of `Spinner` with all controls (`size`, `label`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Spinner — Asynchronous loading indicator (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Accessible spinner supporting aria-live=&quot;polite&quot; across four size presets.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Spinner {...args} />
          <Text variant="mono" size="xs" tone="secondary">
            {args.label}
          </Text>
        </div>
      </div>
    </div>
  ),
};

export const PropSizeAll: Story = {
  name: 'size — All Sizes xs–lg (Control: label)',
  args: {
    label: 'Loading...',
  },
  parameters: {
    controls: {
      include: ['label'],
    },
    docs: {
      description: {
        story: 'Visual comparison of all 4 `size` presets (`xs`, `sm`, `md`, `lg`) side by side.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          size — All Sizes (xs, sm, md, lg)
        </Text>
        <Text variant="caption" tone="secondary">
          Showcase of all loading spinner dimensions:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          {ALL_SIZES.map((sz) => (
            <div key={sz} className={layoutStyles.box}>
              <Text variant="mono" size="2xs" tone="muted">
                size=&quot;{sz}&quot;
              </Text>
              <Spinner size={sz} label={`${args.label} (${sz})`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropSizeSingle: Story = {
  name: 'size — Interactive (Control: size)',
  args: {
    size: 'lg',
  },
  parameters: {
    controls: {
      include: ['size'],
    },
    docs: {
      description: {
        story:
          'Single spinner with a single `size` control (`xs`, `sm`, `md`, `lg`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          size — Single Spinner (Control: size)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch size (&quot;{args.size}&quot;) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Spinner size={args.size} />
        </div>
      </div>
    </div>
  ),
};

export const PropLabel: Story = {
  name: 'label (Control: label)',
  args: {
    label: 'Synchronizing background task stream...',
  },
  parameters: {
    controls: {
      include: ['label'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the accessible `label` prop for screen readers with a single `label` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          label (Control: label)
        </Text>
        <Text variant="caption" tone="secondary">
          Screen reader status announcement (.srOnly): &quot;{args.label}&quot;
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Spinner size="md" label={args.label} />
        </div>
      </div>
    </div>
  ),
};
