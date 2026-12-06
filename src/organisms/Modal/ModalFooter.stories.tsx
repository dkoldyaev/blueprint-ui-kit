import { Button, Icon, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Trash2, XCircle } from 'lucide-react';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { ModalFooter } from './ModalFooter';

const meta: Meta<typeof ModalFooter> = {
  title: 'Components/Modal/ModalFooter',
  component: ModalFooter,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Bottom action bar subcomponent `ModalFooter` (`Modal.Footer`), height-quantized to the 32px Blueprint grid (`data-min-grids="2"`). Supports horizontal distribution modes via `justify` (`start`, `center`, `end`, `between`) and action button grouping via `<ModalFooter.Actions>`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    justify: 'between',
  },
  argTypes: {
    justify: {
      control: 'inline-radio',
      options: ['start', 'center', 'end', 'between'],
      description:
        'Horizontal alignment of buttons inside the footer (`start`, `center`, `end`, `between`).',
    },
    className: {
      control: 'text',
      description: 'Additional CSS class for the footer container.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ModalFooter>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `ModalFooter`. Switch `justify` (`start`, `center`, `end`, `between`) via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          ModalFooter — Modal dialog bottom action bar
        </Text>
        <Text variant="caption" tone="secondary">
          Minimum height of 2 grid units (64px) with a top structural divider.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ModalFooter {...args}>
          <Button variant="secondary" size="sm" tone="danger">
            <Icon icon={Trash2} size="sm" />
            <span>Delete Record</span>
          </Button>
          <ModalFooter.Actions>
            <Button variant="secondary" size="sm">
              Cancel
            </Button>
            <Button variant="primary" size="sm">
              Save Changes
            </Button>
          </ModalFooter.Actions>
        </ModalFooter>
      </div>
    </div>
  ),
};

export const Justify: Story = {
  name: 'justify (Control: justify)',
  args: {
    justify: 'end',
  },
  parameters: {
    controls: { include: ['justify'] },
    docs: {
      description: {
        story:
          '`justify` controls the button layout: `end` (right-aligned default), `between` (destructive action on the left, primary actions on the right), `start` (left-aligned), and `center` (centered). Only the `justify` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          justify (&quot;start&quot; | &quot;center&quot; | &quot;end&quot; | &quot;between&quot;) —
          Controls: [justify]
        </Text>
        <Text variant="caption" tone="secondary">
          Switch justify in the Controls panel for the top footer or compare with
          justify=&quot;between&quot; below:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ModalFooter justify={args.justify}>
          <ModalFooter.Actions>
            <Button variant="secondary" size="sm">
              Cancel
            </Button>
            <Button variant="primary" size="sm">
              Apply ({args.justify})
            </Button>
          </ModalFooter.Actions>
        </ModalFooter>

        <ModalFooter justify="between">
          <Button variant="secondary" size="sm">
            <Icon icon={XCircle} size="sm" tone="danger" />
            <span>Archive Record (justify=&quot;between&quot;)</span>
          </Button>
          <Button variant="secondary" size="sm">
            Close
          </Button>
        </ModalFooter>
      </div>
    </div>
  ),
};
