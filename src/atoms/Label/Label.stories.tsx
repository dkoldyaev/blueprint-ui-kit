import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from './Label';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../Text';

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

const meta: Meta<typeof Label> = {
  title: 'Components/Label',
  component: Label,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Atomic form field caption `Label` (`<label>`) styled in Blueprint technical monospace typography. Composes `<Text variant="mono-label">` and appends a danger-toned `*` indicator when `required={true}`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    children: 'COLUMN TITLE',
    tone: 'secondary',
    required: false,
    disabled: false,
  },
  argTypes: {
    tone: {
      control: 'select',
      options: ALL_TONES,
      description: 'Semantic color tone of the label text.',
    },
    required: {
      control: 'boolean',
      description: 'Renders a required field asterisk `*` in `danger` tone.',
    },
    disabled: {
      control: 'boolean',
      description: 'Mutes the label when the associated form control is disabled.',
    },
    htmlFor: {
      control: 'text',
      description: 'ID of the associated form control (`for` / `htmlFor`).',
    },
    children: {
      control: 'text',
      description: 'Label text content.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Label>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `Label` with all controls (`children`, `tone`, `required`, `disabled`, `htmlFor`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Label — Form field caption (&lt;label&gt;)
        </Text>
        <Text variant="caption" tone="secondary">
          Used standalone or composed inside &lt;FormField&gt;.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <Label {...args} />
        </div>
      </div>
    </div>
  ),
};

export const PropRequired: Story = {
  name: 'required (Controls: required, children)',
  args: {
    required: true,
    children: 'SERVICE ENDPOINT URL',
  },
  parameters: {
    controls: {
      include: ['required', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `required` prop. Only `required` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          required (Controls: required, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle required ({String(args.required)}) in Controls:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Label required={args.required}>{args.children}</Label>
      </div>
    </div>
  ),
};

export const PropToneAll: Story = {
  name: 'tone — All Tones (Control: children)',
  args: {
    children: 'FIELD_LABEL',
  },
  parameters: {
    controls: {
      include: ['children'],
    },
    docs: {
      description: {
        story:
          'Displays all semantic `tone` values simultaneously with a single `children` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone — All Tones (Control: children)
        </Text>
        <Text variant="caption" tone="secondary">
          Edit the label text in the children control:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          {ALL_TONES.map((t) => (
            <Label key={t} tone={t}>
              {args.children} ({t})
            </Label>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropToneSingle: Story = {
  name: 'tone — Interactive (Controls: tone, children)',
  args: {
    tone: 'accent',
    children: 'ACCENT FIELD LABEL',
  },
  parameters: {
    controls: {
      include: ['tone', 'children'],
    },
    docs: {
      description: {
        story: 'Single label with two controls: `tone` and `children`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone — Single Label (Controls: tone, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Select tone (&quot;{args.tone}&quot;) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Label tone={args.tone}>{args.children}</Label>
      </div>
    </div>
  ),
};

export const PropDisabled: Story = {
  name: 'disabled (Controls: disabled, children)',
  args: {
    disabled: true,
    children: 'LOCKED CONFIGURATION FIELD',
  },
  parameters: {
    controls: {
      include: ['disabled', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `disabled` prop. Only `disabled` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          disabled (Controls: disabled, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle disabled ({String(args.disabled)}) in Controls:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Label disabled={args.disabled}>{args.children}</Label>
      </div>
    </div>
  ),
};
