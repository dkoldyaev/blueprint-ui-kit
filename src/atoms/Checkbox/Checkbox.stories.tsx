import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './Checkbox';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../Text';

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Atomic boolean toggle `Checkbox` (`<input type="checkbox">`) aligned to the 32px Blueprint Grid. When `label` is provided, it automatically wraps the control in an accessible `<label>` and renders the text via `<Text>`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    label: 'Enable automated background synchronization',
    defaultChecked: true,
    disabled: false,
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'Text label rendered next to the checkbox inside the wrapping `<label>`.',
    },
    checked: {
      control: 'boolean',
      description: 'Controlled checked state (`true` / `false`).',
    },
    defaultChecked: {
      control: 'boolean',
      description: 'Initial checked state in uncontrolled mode.',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables checkbox interaction and mutes the label.',
    },
    className: {
      control: 'text',
      description: 'Additional CSS class applied to the `<input type="checkbox">` element.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `Checkbox` with all controls (`label`, `checked`, `defaultChecked`, `disabled`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Checkbox — Atomic boolean selection control (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Click the checkbox or use the Controls panel to inspect its states.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <Checkbox {...args} />
        </div>
      </div>
    </div>
  ),
};

export const PropLabel: Story = {
  name: 'label (Control: label)',
  args: {
    label: 'Enable real-time telemetry stream',
  },
  parameters: {
    controls: {
      include: ['label'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `label` prop. Only the `label` control is exposed in the Controls panel.',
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
          Edit or clear the label text in Controls:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Checkbox label={args.label} defaultChecked />
      </div>
    </div>
  ),
};

export const PropChecked: Story = {
  name: 'checked (Control: checked)',
  args: {
    checked: true,
  },
  parameters: {
    controls: {
      include: ['checked'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the controlled `checked` prop with a single `checked` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          checked (Control: checked)
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle checked ({String(args.checked)}) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Checkbox
          checked={args.checked}
          label={`Controlled checkbox (checked=${String(args.checked)})`}
          onChange={() => undefined}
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
          Toggle disabled ({String(args.disabled)}) across checked and unchecked checkboxes:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Checkbox disabled={args.disabled} defaultChecked label="Checked checkbox" />
        <Checkbox disabled={args.disabled} defaultChecked={false} label="Unchecked checkbox" />
      </div>
    </div>
  ),
};
