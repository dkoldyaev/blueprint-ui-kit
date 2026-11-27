import { DollarSign, Globe, Lock, Search, Sparkles } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from '../Icon';
import { Input } from './Input';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../Text';

const ALL_SIZES = ['sm', 'md', 'lg'] as const;

const ADORNMENT_MAP = {
  none: undefined,
  Search: <Icon icon={Search} size="sm" tone="muted" />,
  Globe: <Icon icon={Globe} size="sm" tone="accent" />,
  DollarSign: <Icon icon={DollarSign} size="sm" tone="success" />,
  Lock: <Icon icon={Lock} size="sm" tone="warning" />,
  Sparkles: <Icon icon={Sparkles} size="sm" tone="accent" />,
} as const;

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Atomic single-line text input `Input` aligned to the 32px Blueprint Grid. Supports `sm`, `md`, and `lg` height presets, monospace mode (`mono`) for URLs, tokens, and numeric values, validation error state (`invalid`, `aria-invalid="true"`), and leading/trailing adornment slots (`startAdornment`, `endAdornment`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    size: 'md',
    invalid: false,
    mono: false,
    disabled: false,
    placeholder: 'Enter stage title (e.g., System Architecture)...',
    defaultValue: 'Core Platform Service',
    'aria-label': 'Entity title input',
  },
  argTypes: {
    size: {
      control: 'inline-radio',
      options: ALL_SIZES,
      description: 'Vertical grid size preset (`sm` = 24px, `md` = 32px, `lg` = 40px).',
    },
    invalid: {
      control: 'boolean',
      description: 'Applies validation error border (`--ui-danger`) and `aria-invalid="true"`.',
    },
    mono: {
      control: 'boolean',
      description: 'Switches input typography to `JetBrains Mono` (`--ui-font-mono`).',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables text editing.',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text displayed when the input is empty.',
    },
    defaultValue: {
      control: 'text',
      description: 'Initial uncontrolled text value.',
    },
    startAdornment: {
      control: 'select',
      options: Object.keys(ADORNMENT_MAP),
      mapping: ADORNMENT_MAP,
      description: 'Leading icon or element rendered inside the left side of the input.',
    },
    endAdornment: {
      control: 'select',
      options: Object.keys(ADORNMENT_MAP),
      mapping: ADORNMENT_MAP,
      description: 'Trailing icon or element rendered inside the right side of the input.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `Input` with all controls (`size`, `mono`, `invalid`, `disabled`, `placeholder`, `defaultValue`, `startAdornment`, `endAdornment`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Input — Single-line text input field (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Foundational 32px grid form control with icon adornments and validation states.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Input {...args} />
      </div>
    </div>
  ),
};

export const PropSizeAll: Story = {
  name: 'size — All Sizes (Control: placeholder)',
  args: {
    placeholder: 'Type text to compare sm / md / lg heights...',
  },
  parameters: {
    controls: {
      include: ['placeholder'],
    },
    docs: {
      description: {
        story:
          'Displays all `size` options (`sm`, `md`, `lg`) simultaneously with a single `placeholder` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          size — All Sizes (Control: placeholder)
        </Text>
        <Text variant="caption" tone="secondary">
          Comparison of sm (24px), md (32px), and lg (40px) input heights:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.stackSm}>
          {ALL_SIZES.map((sz) => (
            <Input
              key={sz}
              size={sz}
              placeholder={`${sz.toUpperCase()}: ${args.placeholder}`}
              aria-label={`Input ${sz}`}
            />
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropSizeSingle: Story = {
  name: 'size — Interactive (Controls: size, placeholder)',
  args: {
    size: 'md',
    placeholder: 'Configurable input size...',
  },
  parameters: {
    controls: {
      include: ['size', 'placeholder'],
    },
    docs: {
      description: {
        story: 'Single input field with two controls: `size` and `placeholder`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          size — Single Input (Controls: size, placeholder)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch size (&quot;{args.size}&quot;) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Input size={args.size} placeholder={args.placeholder} aria-label="Sized input" />
      </div>
    </div>
  ),
};

export const PropMono: Story = {
  name: 'mono (Control: mono)',
  args: {
    mono: true,
  },
  parameters: {
    controls: {
      include: ['mono'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `mono` prop with a single `mono` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          mono (Control: mono)
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle mono ({String(args.mono)}) to switch between JetBrains Mono and Inter:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Input
          mono={args.mono}
          defaultValue="https://api.blueprint.dev/v2/clusters/eu-west-1"
          aria-label="Mono input"
        />
      </div>
    </div>
  ),
};

export const PropInvalid: Story = {
  name: 'invalid (Control: invalid)',
  args: {
    invalid: true,
  },
  parameters: {
    controls: {
      include: ['invalid'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `invalid` prop with a single `invalid` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          invalid (Control: invalid)
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle invalid ({String(args.invalid)}) to inspect the error border state:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Input
          invalid={args.invalid}
          defaultValue="Invalid endpoint URL format"
          aria-label="Invalid input"
        />
      </div>
    </div>
  ),
};

export const PropStartAndEndAdornments: Story = {
  name: 'startAdornment & endAdornment (Controls: startAdornment, endAdornment)',
  args: {
    startAdornment: <Icon icon={Search} size="sm" tone="muted" />,
    endAdornment: <Icon icon={Sparkles} size="sm" tone="accent" />,
  },
  parameters: {
    controls: {
      include: ['startAdornment', 'endAdornment'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `startAdornment` and `endAdornment` slots. Only these two controls are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          startAdornment &amp; endAdornment (Controls: startAdornment, endAdornment)
        </Text>
        <Text variant="caption" tone="secondary">
          Select icons for the leading and trailing input slots:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Input
          mono
          startAdornment={args.startAdornment}
          endAdornment={args.endAdornment}
          defaultValue="React 19 Design Systems"
          aria-label="Adornment input"
        />
      </div>
    </div>
  ),
};

export const PropDisabled: Story = {
  name: 'disabled (Control: disabled)',
  args: {
    disabled: true,
  },
  parameters: {
    controls: {
      include: ['disabled'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `disabled` prop with a single `disabled` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          disabled (Control: disabled)
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle disabled ({String(args.disabled)}) in Controls:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Input
          disabled={args.disabled}
          defaultValue="System identifier (read-only)"
          aria-label="Disabled input"
        />
      </div>
    </div>
  ),
};
