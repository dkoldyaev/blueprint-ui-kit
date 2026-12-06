import { Button, Icon, Text } from '../../atoms';
import { ChevronLeft, ChevronRight, Download, Share2, Trash2, X } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ButtonGroup } from './ButtonGroup';
import layoutStyles from '../../stories/StoryLayout.module.css';

const meta: Meta<typeof ButtonGroup> = {
  title: 'Components/ButtonGroup',
  component: ButtonGroup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Molecule `ButtonGroup` joins multiple `<Button>` elements into a unified control cluster on the 32px Blueprint Grid. In `attached` mode, adjacent buttons collapse shared 1px borders without double outlines; in `detached` mode, tokenized spacing is preserved between buttons.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    variant: 'attached',
    fullWidth: false,
    role: 'group',
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['attached', 'detached'],
      description:
        'Button joining mode: `attached` (seamless group with collapsed 1px inner borders) or `detached` (spaced buttons).',
    },
    fullWidth: {
      control: 'boolean',
      description:
        'Expands the group to 100% container width and distributes child button widths equally.',
    },
    role: {
      control: 'text',
      description: 'ARIA role of the button group container (defaults to `"group"`).',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ButtonGroup>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `ButtonGroup`. Switch `variant` (`attached` / `detached`) and `fullWidth` in the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          ButtonGroup — Grouped action buttons (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Used in card footers, toolbars, and segmented view switchers.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <ButtonGroup {...args}>
            <Button variant="secondary" size="sm" startIcon={<Icon icon={Share2} size="xs" />}>
              Share
            </Button>
            <Button variant="secondary" size="sm" startIcon={<Icon icon={Download} size="xs" />}>
              Export
            </Button>
            <Button
              variant="secondary"
              size="sm"
              tone="danger"
              startIcon={<Icon icon={Trash2} size="xs" />}
            >
              Delete
            </Button>
          </ButtonGroup>
        </div>
      </div>
    </div>
  ),
};

export const PropVariant: Story = {
  name: 'variant (Control: variant)',
  args: {
    variant: 'attached',
  },
  parameters: {
    controls: { include: ['variant'] },
    docs: {
      description: {
        story:
          'The `variant` prop switches visual button joining: `attached` merges adjacent borders, while `detached` separates buttons with a tokenized gap. Only `variant` is exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          variant (&quot;attached&quot; | &quot;detached&quot;) — Controls: [variant]
        </Text>
        <Text variant="caption" tone="secondary">
          Switch variant in Controls for the top cluster and compare both modes below:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <ButtonGroup variant={args.variant}>
            <Button variant="ghost" size="icon" aria-label="Move left">
              <Icon icon={ChevronLeft} size="sm" />
            </Button>
            <Button variant="ghost" size="icon" tone="danger" aria-label="Archive">
              <Icon icon={X} size="sm" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Move right">
              <Icon icon={ChevronRight} size="sm" />
            </Button>
          </ButtonGroup>
        </div>
        <div className={layoutStyles.row}>
          <ButtonGroup variant="attached">
            <Button variant="secondary" size="sm">
              Attached 1
            </Button>
            <Button variant="secondary" size="sm">
              Attached 2
            </Button>
          </ButtonGroup>
          <ButtonGroup variant="detached">
            <Button variant="secondary" size="sm">
              Detached 1
            </Button>
            <Button variant="secondary" size="sm">
              Detached 2
            </Button>
          </ButtonGroup>
        </div>
      </div>
    </div>
  ),
};

export const PropFullWidth: Story = {
  name: 'fullWidth (Control: fullWidth)',
  args: {
    fullWidth: true,
  },
  parameters: {
    controls: { include: ['fullWidth'] },
    docs: {
      description: {
        story:
          'The `fullWidth` prop stretches the group across the full parent width and distributes child buttons evenly. Only `fullWidth` is exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          fullWidth (boolean) — Controls: [fullWidth]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle fullWidth in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ButtonGroup variant="attached" fullWidth={args.fullWidth}>
          <Button variant="secondary" size="sm">
            Day
          </Button>
          <Button variant="primary" size="sm">
            Week
          </Button>
          <Button variant="secondary" size="sm">
            Month
          </Button>
        </ButtonGroup>
      </div>
    </div>
  ),
};
