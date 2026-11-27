import { ColorPicker, FormField } from '../../molecules';
import { Input, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { Form } from './Form';
import layoutStyles from '../../stories/StoryLayout.module.css';

const meta: Meta<typeof Form> = {
  title: 'Components/Form',
  component: Form,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A structured `Form` component (`<form noValidate>`) combining top status/error feedback banners (`<AlertBanner tone="danger" | "success">`), a stack of `<FormField>` inputs, and a bottom action bar with submit (`submitLabel`, `submitVariant`, `isSubmitting`, `submitDisabled`) and cancel (`onCancel`, `cancelLabel`) buttons.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    errorMessage: '',
    successMessage: '',
    submitLabel: 'Save Column',
    cancelLabel: 'Cancel',
    isSubmitting: false,
    submitDisabled: false,
    submitVariant: 'primary',
  },
  argTypes: {
    errorMessage: {
      control: 'text',
      description: 'Form-level error message (renders `<AlertBanner tone="danger">`).',
    },
    successMessage: {
      control: 'text',
      description: 'Form-level success message (renders `<AlertBanner tone="success">`).',
    },
    submitLabel: {
      control: 'text',
      description: 'Label for the `type="submit"` button.',
    },
    cancelLabel: {
      control: 'text',
      description: 'Label for the cancel button (displayed when `onCancel` is provided).',
    },
    isSubmitting: {
      control: 'boolean',
      description: 'Enables the `loading` spinner on the submit button and disables the cancel button.',
    },
    submitDisabled: {
      control: 'boolean',
      description: 'Disables the form submit button (`disabled`).',
    },
    submitVariant: {
      control: 'inline-radio',
      options: ['primary', 'secondary', 'ghost'],
      description: 'Visual variant of the submit button.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Form>;

function InteractiveFormDemo(args: React.ComponentProps<typeof Form>): React.ReactElement {
  const [title, setTitle] = useState('Quality Verification');
  const [color, setColor] = useState('blue');

  return (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Form — Structured form container with feedback banners and action bar
        </Text>
        <Text variant="caption" tone="secondary">
          Configure errorMessage, successMessage, isSubmitting, and submitDisabled via Controls.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Form
          {...args}
          onSubmit={(e) => {
            e.preventDefault();
          }}
          onCancel={() => {
            setTitle('Quality Verification');
            setColor('blue');
          }}
        >
          <FormField label="COLUMN TITLE" required>
            {(a11yProps) => (
              <Input
                {...a11yProps}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            )}
          </FormField>
          <FormField label="ACCENT COLOR">
            <ColorPicker value={color} onChange={setColor} />
          </FormField>
        </Form>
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
          'Interactive demonstration of `Form`. Test all props (`errorMessage`, `successMessage`, `submitLabel`, `cancelLabel`, `isSubmitting`, `submitDisabled`) via the Controls panel.',
      },
    },
  },
  render: (args) => <InteractiveFormDemo {...args} />,
};

export const ErrorAndSuccessMessages: Story = {
  name: 'errorMessage & successMessage (Controls: errorMessage, successMessage)',
  args: {
    errorMessage: 'A column with this system identifier already exists.',
    successMessage: '',
  },
  parameters: {
    controls: { include: ['errorMessage', 'successMessage'] },
    docs: {
      description: {
        story:
          'When `errorMessage` or `successMessage` is non-empty, an `<AlertBanner>` with the corresponding semantic tone is rendered at the top of the form. Active controls: `errorMessage` and `successMessage`.',
      },
    },
  },
  render: (args) => (
    <InteractiveFormDemo
      errorMessage={args.errorMessage}
      successMessage={args.successMessage}
      submitLabel="Retry Save"
    >
      {null}
    </InteractiveFormDemo>
  ),
};

export const IsSubmittingAndSubmitDisabled: Story = {
  name: 'isSubmitting, submitDisabled, submitLabel & cancelLabel (Controls: isSubmitting, submitDisabled, submitLabel, cancelLabel)',
  args: {
    isSubmitting: true,
    submitDisabled: false,
    submitLabel: 'Saving changes...',
    cancelLabel: 'Cancel',
  },
  parameters: {
    controls: { include: ['isSubmitting', 'submitDisabled', 'submitLabel', 'cancelLabel'] },
    docs: {
      description: {
        story:
          '`isSubmitting` activates the loading spinner on the `type="submit"` button and disables the `Cancel` button during an in-flight request. Active controls: `isSubmitting`, `submitDisabled`, `submitLabel`, and `cancelLabel`.',
      },
    },
  },
  render: (args) => (
    <InteractiveFormDemo
      isSubmitting={args.isSubmitting}
      submitDisabled={args.submitDisabled}
      submitLabel={args.submitLabel}
      cancelLabel={args.cancelLabel}
    >
      {null}
    </InteractiveFormDemo>
  ),
};
