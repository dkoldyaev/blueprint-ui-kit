import { Button, Icon, Input, Text } from '../../atoms';
import { ColorPicker, FormField } from '../../molecules';
import { Layers, Settings } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Modal, type ModalProps } from './Modal';
import React, { useState } from 'react';
import layoutStyles from '../../stories/StoryLayout.module.css';

const ICON_MAP = {
  none: undefined,
  Layers: <Icon icon={Layers} size="md" tone="accent" />,
  Settings: <Icon icon={Settings} size="md" tone="accent" />,
} as const;

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'An accessible dialog `Modal` component built on `@radix-ui/react-dialog` and the `<OverlayProvider>` portal, strictly aligned to the 32px Blueprint grid (`useBlueprintGrid`). Supports both a shorthand prop mode (`title`, `description`, `icon`, `footer`) and compound composition via `<Modal.Header>`, `<Modal.Body>`, and `<Modal.Footer>`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    isOpen: false,
    title: 'Create Board Column',
    description: 'Configure a new workflow column on the 32px Blueprint grid.',
    icon: ICON_MAP.Layers,
    size: 'md',
    closeLabel: 'Close modal',
    hideCloseButton: false,
  },
  argTypes: {
    isOpen: {
      control: 'boolean',
      description: 'Controls the open/closed state of the modal dialog.',
    },
    title: {
      control: 'text',
      description:
        'Modal heading (activates shorthand mode with automatic `ModalHeader` and `ModalBody`).',
    },
    description: {
      control: 'text',
      description: 'Secondary description below the modal heading (`DialogPrimitive.Description`).',
    },
    icon: {
      control: 'select',
      options: Object.keys(ICON_MAP),
      mapping: ICON_MAP,
      description: 'Leading icon displayed to the left of the modal heading.',
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg', 'xl', '2xl', 'custom'],
      description: 'Preset width size of the modal (`sm`, `md`, `lg`, `xl`, `2xl`, `custom`).',
    },
    width: {
      control: 'text',
      description: 'Explicit width override in pixels or CSS units (e.g. `"640px"`).',
    },
    closeLabel: {
      control: 'text',
      description: 'Accessible `aria-label` for the close button.',
    },
    hideCloseButton: {
      control: 'boolean',
      description: 'Hides the close button (`X`) in the modal header.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

function InteractiveModalDemo(args: ModalProps): React.ReactElement {
  const [open, setOpen] = useState(args.isOpen);
  const [color, setColor] = useState('blue');

  React.useEffect(() => {
    setOpen(args.isOpen);
  }, [args.isOpen]);

  return (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Modal — Dialog modal window (size=&quot;{args.size}&quot;)
        </Text>
        <Text variant="caption" tone="secondary">
          Click the button below to open the 32px grid-aligned modal window.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Button variant="primary" onClick={() => setOpen(true)}>
            Open Modal ({args.size})
          </Button>
        </div>
        <Modal
          {...args}
          isOpen={open}
          onClose={() => setOpen(false)}
          footer={
            <>
              <Button variant="secondary" size="sm" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={() => setOpen(false)}>
                Create Column
              </Button>
            </>
          }
        >
          <FormField label="COLUMN TITLE" required>
            {(a11yProps) => <Input {...a11yProps} defaultValue="Architecture Review" />}
          </FormField>
          <FormField label="ACCENT COLOR">
            <ColorPicker value={color} onChange={setColor} />
          </FormField>
        </Modal>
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
          'Interactive demonstration of `Modal`. Open the dialog with the button and configure `size`, `width`, `title`, `description`, `icon`, and `hideCloseButton` via the Controls panel.',
      },
    },
  },
  render: (args) => <InteractiveModalDemo {...args} />,
};

export const SizeAndWidth: Story = {
  name: 'size & width (Controls: size, width)',
  args: {
    size: 'lg',
    width: undefined,
  },
  parameters: {
    controls: { include: ['size', 'width'] },
    docs: {
      description: {
        story:
          '`size` selects a standard width preset (`sm`, `md`, `lg`, `xl`, `2xl`), while `width` allows specifying an exact custom width (e.g. `"768px"`). Active controls: `size` and `width`.',
      },
    },
  },
  render: (args) => (
    <InteractiveModalDemo
      isOpen={false}
      onClose={() => undefined}
      size={args.size}
      width={args.width}
      title={`Configuration Inspector (size="${args.size}")`}
      description="Configure system parameters inside the modal dialog."
    >
      {null}
    </InteractiveModalDemo>
  ),
};

export const TitleDescriptionAndIcon: Story = {
  name: 'title, description, icon & hideCloseButton (Controls: title, description, icon, hideCloseButton)',
  args: {
    title: 'System Configuration',
    description: 'Verify synchronization parameters before applying changes.',
    icon: ICON_MAP.Settings,
    hideCloseButton: false,
  },
  parameters: {
    controls: { include: ['title', 'description', 'icon', 'hideCloseButton'] },
    docs: {
      description: {
        story:
          '`title`, `description`, `icon`, and `hideCloseButton` are automatically forwarded to the internal `<ModalHeader>` in shorthand mode. Active controls: `title`, `description`, `icon`, and `hideCloseButton`.',
      },
    },
  },
  render: (args) => (
    <InteractiveModalDemo
      isOpen={false}
      onClose={() => undefined}
      size="md"
      title={args.title}
      description={args.description}
      icon={args.icon}
      hideCloseButton={args.hideCloseButton}
    >
      {null}
    </InteractiveModalDemo>
  ),
};
