import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../Text';
import { Textarea } from './Textarea';

const meta: Meta<typeof Textarea> = {
  title: 'Components/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Atomic multi-line text input `Textarea` (`<textarea>`) aligned to the 32px Blueprint Grid. Designed for editing long-form descriptions, notes, timeline comments, and structured payloads. Supports monospace mode (`mono`) and validation error styling (`invalid`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    invalid: false,
    mono: false,
    disabled: false,
    rows: 4,
    placeholder: 'Enter detailed specification or configuration notes...',
    defaultValue:
      'Architecture and maintenance of an enterprise design system built with React 19, TypeScript, and Storybook 10.',
    'aria-label': 'Description textarea',
  },
  argTypes: {
    invalid: {
      control: 'boolean',
      description: 'Applies validation error border (`--ui-danger`) and `aria-invalid="true"`.',
    },
    mono: {
      control: 'boolean',
      description: 'Switches font family to `JetBrains Mono` (ideal for code, JSON, and logs).',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables text input and editing.',
    },
    rows: {
      control: { type: 'number', min: 2, max: 12, step: 1 },
      description: 'Number of visible text rows (`rows`).',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text displayed when empty.',
    },
    defaultValue: {
      control: 'text',
      description: 'Initial text content of the textarea.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `Textarea` with all controls (`mono`, `invalid`, `disabled`, `rows`, `placeholder`, `defaultValue`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Textarea — Multi-line text input control (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Used for long-form notes, comments, documentation blocks, and structured payloads.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Textarea {...args} />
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
        <Textarea
          mono={args.mono}
          defaultValue="CONFIG_PAYLOAD: Verify React 19, TypeScript, Design Tokens, and 32px Blueprint Grid compliance."
          aria-label="Mono textarea"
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
          Toggle invalid ({String(args.invalid)}) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Textarea
          invalid={args.invalid}
          defaultValue="Validation error: content must be at least 50 characters long."
          aria-label="Invalid textarea"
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
          Toggle disabled ({String(args.disabled)}) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Textarea
          disabled={args.disabled}
          defaultValue="Archived record content locked for editing."
          aria-label="Disabled textarea"
        />
      </div>
    </div>
  ),
};

export const PropRows: Story = {
  name: 'rows (Control: rows)',
  args: {
    rows: 6,
  },
  parameters: {
    controls: {
      include: ['rows'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `rows` prop (visible line count) with a single `rows` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          rows (Control: rows)
        </Text>
        <Text variant="caption" tone="secondary">
          Adjust the number of visible rows ({args.rows}) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Textarea
          rows={args.rows}
          defaultValue="Multi-line textarea with configurable visible row height."
          aria-label="Rows textarea"
        />
      </div>
    </div>
  ),
};
