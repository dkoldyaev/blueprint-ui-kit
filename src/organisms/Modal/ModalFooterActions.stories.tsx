import { Button, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ModalFooter, ModalFooterActions } from './ModalFooter';
import layoutStyles from '../../stories/StoryLayout.module.css';

const meta: Meta<typeof ModalFooterActions> = {
  title: 'Components/Modal/ModalFooterActions',
  component: ModalFooterActions,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Wrapper subcomponent `ModalFooterActions` (`Modal.Footer.Actions`) for grouping primary action buttons (e.g. "Cancel" + "Save") inside `<ModalFooter justify="between">`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional CSS class for the button group container.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ModalFooterActions>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `ModalFooterActions`. Groups action buttons with tokenized spacing inside `ModalFooter`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          ModalFooterActions — Confirm/Cancel action button group inside ModalFooter
        </Text>
        <Text variant="caption" tone="secondary">
          Separates the right-aligned primary button pair from a left-aligned destructive button in
          ModalFooter.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ModalFooter justify="between">
          <Button variant="ghost" size="sm" tone="danger">
            Delete
          </Button>
          <ModalFooterActions {...args}>
            <Button variant="secondary" size="sm">
              Cancel
            </Button>
            <Button variant="primary" size="sm">
              Save
            </Button>
          </ModalFooterActions>
        </ModalFooter>
      </div>
    </div>
  ),
};

export const ClassNameAndChildren: Story = {
  name: 'className & children (Control: className)',
  args: {
    className: '',
  },
  parameters: {
    controls: { include: ['className'] },
    docs: {
      description: {
        story:
          '`children` accepts a set of `<Button>` elements aligned in a row. Only the `className` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          children &amp; className — Controls: [className]
        </Text>
        <Text variant="caption" tone="secondary">
          Grouping three buttons inside ModalFooterActions:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ModalFooter justify="end">
          <ModalFooterActions className={args.className}>
            <Button variant="ghost" size="sm">
              Reset
            </Button>
            <Button variant="secondary" size="sm">
              Save Draft
            </Button>
            <Button variant="primary" size="sm">
              Publish
            </Button>
          </ModalFooterActions>
        </ModalFooter>
      </div>
    </div>
  ),
};
