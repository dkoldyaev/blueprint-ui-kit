import { Button, Input, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormField } from './FormField';
import layoutStyles from '../../stories/StoryLayout.module.css';

const LABEL_ACTION_MAP = {
  none: undefined,
  ResetDefaultBtn: (
    <Button variant="ghost" size="sm">
      Reset to default
    </Button>
  ),
} as const;

const meta: Meta<typeof FormField> = {
  title: 'Components/FormField',
  component: FormField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Form field wrapper molecule `FormField` combining `<Label>`, a child input control (`<Input>`, `<Textarea>`, `<Select>`), helper text `hint`, and validation message `error`. Automatically generates a unique `id` (`useId`) and binds `aria-describedby` and `aria-invalid` via the `children(a11yProps)` render-prop.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    label: 'BOARD COLUMN TITLE',
    required: true,
    disabled: false,
    hint: 'Displayed in the stage header on the workspace board.',
    error: '',
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'Field caption forwarded to the `<Label>` atom.',
    },
    required: {
      control: 'boolean',
      description: 'Marks the field as required (`*` in `<Label>`).',
    },
    disabled: {
      control: 'boolean',
      description: 'Forwards `disabled` to `<Label>` and into the child control `a11yProps`.',
    },
    hint: {
      control: 'text',
      description: 'Helper hint displayed below the input (hidden when `error` is present).',
    },
    error: {
      control: 'text',
      description:
        'Validation error message (`role="alert"`, `danger` tone). When non-empty, sets `aria-invalid="true"` on the child control.',
    },
    labelAction: {
      control: 'select',
      options: Object.keys(LABEL_ACTION_MAP),
      mapping: LABEL_ACTION_MAP,
      description: 'Optional action element rendered on the right side of the `label` row.',
    },
    htmlFor: {
      control: 'text',
      description: 'Explicit control `id` (auto-generated via `useId` when omitted).',
    },
  },
};

export default meta;
type Story = StoryObj<typeof FormField>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `FormField`. Configure `label`, `required`, `disabled`, `hint`, `error`, and `labelAction` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          FormField — Form field wrapper with automatic ARIA wiring (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Passes id, aria-describedby, and aria-invalid to the child Input via render-prop.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <FormField {...args}>
          {(a11yProps) => (
            <Input
              {...a11yProps}
              invalid={Boolean(args.error)}
              defaultValue="System Architecture Review"
            />
          )}
        </FormField>
      </div>
    </div>
  ),
};

export const PropLabelAndRequired: Story = {
  name: 'label, required & labelAction (Controls: label, required, labelAction)',
  args: {
    label: 'SERVICE API TOKEN',
    required: true,
    labelAction: (
      <Button variant="ghost" size="sm">
        Verify token
      </Button>
    ),
  },
  parameters: {
    controls: { include: ['label', 'required', 'labelAction'] },
    docs: {
      description: {
        story:
          'The `label` prop sets the field title, `required` appends the `*` indicator, and `labelAction` places an auxiliary action button next to the label. Only `label`, `required`, and `labelAction` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          label, required &amp; labelAction — Controls: [label, required, labelAction]
        </Text>
        <Text variant="caption" tone="secondary">
          Configure the field label and required flag in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <FormField
          label={args.label}
          required={args.required}
          labelAction={args.labelAction}
          hint="Stored encrypted in the server runtime environment."
        >
          {(a11yProps) => <Input {...a11yProps} mono defaultValue="sk-blueprint-..." />}
        </FormField>
      </div>
    </div>
  ),
};

export const PropHintAndError: Story = {
  name: 'hint & error (Controls: hint, error)',
  args: {
    hint: 'Specify minimum and maximum threshold values.',
    error: 'Minimum threshold cannot exceed the maximum threshold.',
  },
  parameters: {
    controls: { include: ['hint', 'error'] },
    docs: {
      description: {
        story:
          'When `error` is empty, `hint` is displayed below the input. As soon as `error` is non-empty, `hint` is replaced by a `role="alert"` message in `danger` tone. Only `hint` and `error` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          hint &amp; error — Controls: [hint, error]
        </Text>
        <Text variant="caption" tone="secondary">
          Clear the error field in Controls to observe it fall back to hint:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <FormField label="THRESHOLD RANGE" required hint={args.hint} error={args.error}>
          {(a11yProps) => (
            <Input
              {...a11yProps}
              mono
              invalid={Boolean(args.error)}
              defaultValue="180000 - 120000"
            />
          )}
        </FormField>
      </div>
    </div>
  ),
};
