import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useEffect, useState } from 'react';
import { Select, type SelectOption, type SelectProps } from './Select';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../../atoms';

const STATUS_OPTIONS: readonly SelectOption[] = [
  { value: 'backlog', label: 'Backlog' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'review', label: 'In Review' },
  { value: 'completed', label: 'Completed' },
  { value: 'archived', label: 'Archived (disabled)', disabled: true },
];

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'An accessible dropdown `Select` component built on `@radix-ui/react-select` and the `<OverlayProvider>` portal container. Supports a standard form mode (`variant="default"`) and a compact toolbar filter mode (`variant="filter"`), validation error state (`invalid`), and empty values (`""`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    value: 'review',
    options: STATUS_OPTIONS,
    placeholder: 'Select workflow status...',
    variant: 'default',
    disabled: false,
    invalid: false,
    ariaLabel: 'Workflow status',
  },
  argTypes: {
    value: {
      control: 'select',
      options: ['backlog', 'in_progress', 'review', 'completed', ''],
      description: 'Currently selected option value (`value`).',
    },
    options: {
      control: 'object',
      description: 'Array of `SelectOption` items (`value`, `label`, `disabled`).',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text displayed when no value is selected.',
    },
    variant: {
      control: 'inline-radio',
      options: ['default', 'filter'],
      description:
        'Visual trigger style (`default` — form input, `filter` — compact select for `FilterBar`).',
    },
    disabled: {
      control: 'boolean',
      description: 'Prevents opening the dropdown menu.',
    },
    invalid: {
      control: 'boolean',
      description:
        'Displays a validation error outline (`--ui-danger`) and sets `aria-invalid="true"`.',
    },
    ariaLabel: {
      control: 'text',
      description: 'Accessible `aria-label` for the trigger button.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Select>;

function ControlledSelectDemo(args: SelectProps): React.ReactElement {
  const [selectedValue, setSelectedValue] = useState(args.value);

  useEffect(() => {
    setSelectedValue(args.value);
  }, [args.value]);

  return (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Select — Dropdown menu built on Radix Select + OverlayProvider
        </Text>
        <Text variant="caption" tone="secondary">
          Click the trigger to open the portal dropdown menu. Current value:{' '}
          <code>{selectedValue || '(empty)'}</code>
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <Select {...args} value={selectedValue} onValueChange={setSelectedValue} />
        </div>
      </div>
    </div>
  );
}

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `Select`. Configure `value`, `variant`, `placeholder`, `invalid`, and `disabled` via the Controls panel.',
      },
    },
  },
  render: (args) => <ControlledSelectDemo {...args} />,
};

export const Variant: Story = {
  name: 'variant (Control: variant)',
  args: {
    variant: 'filter',
  },
  parameters: {
    controls: { include: ['variant'] },
    docs: {
      description: {
        story:
          '`variant` switches the trigger appearance between a full-width form control (`default`) and a compact toolbar filter (`filter`) that highlights when a non-empty value is active. Only the `variant` control is active.',
      },
    },
  },
  render: (args) => (
    <ControlledSelectDemo
      variant={args.variant}
      value="review"
      options={STATUS_OPTIONS}
      onValueChange={() => undefined}
    />
  ),
};

export const OptionsAndPlaceholder: Story = {
  name: 'options & placeholder (Controls: options, placeholder)',
  args: {
    placeholder: 'Select currency...',
    options: [
      { value: 'EUR', label: '€ (EUR) — Euro' },
      { value: 'USD', label: '$ (USD) — US Dollar' },
      { value: 'GBP', label: '£ (GBP) — British Pound' },
    ],
  },
  parameters: {
    controls: { include: ['options', 'placeholder'] },
    docs: {
      description: {
        story:
          'When `value` is empty, the trigger displays the `placeholder` string and renders the items from `options` when opened. Active controls: `options` and `placeholder`.',
      },
    },
  },
  render: (args) => (
    <ControlledSelectDemo
      value=""
      placeholder={args.placeholder}
      options={args.options}
      onValueChange={() => undefined}
    />
  ),
};

export const InvalidAndDisabled: Story = {
  name: 'invalid & disabled (Controls: invalid, disabled)',
  args: {
    invalid: true,
    disabled: false,
  },
  parameters: {
    controls: { include: ['invalid', 'disabled'] },
    docs: {
      description: {
        story:
          '`invalid` highlights the trigger with the `--ui-danger` error border, while `disabled` prevents opening the menu. Active controls: `invalid` and `disabled`.',
      },
    },
  },
  render: (args) => (
    <ControlledSelectDemo
      value="backlog"
      options={STATUS_OPTIONS}
      invalid={args.invalid}
      disabled={args.disabled}
      onValueChange={() => undefined}
    />
  ),
};
