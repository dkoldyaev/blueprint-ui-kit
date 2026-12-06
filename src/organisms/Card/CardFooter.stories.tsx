import { Button, Icon, StatusDot, Text } from '../../atoms';
import { Card, CardFooter } from './Card';
import { ChevronLeft, ChevronRight, History, RotateCcw, X } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ButtonGroup } from '../../molecules';
import layoutStyles from '../../stories/StoryLayout.module.css';

const META_SLOT_MAP = {
  DateAndHistory: (
    <div className={layoutStyles.row}>
      <Text variant="caption" tone="muted">
        Nov 14
      </Text>
      <Text
        variant="caption"
        tone="muted"
        startIcon={<Icon icon={History} size="2xs" />}
        endIcon={<StatusDot tone="info" size="xs" />}
      >
        3
      </Text>
    </div>
  ),
  ArchivedDate: (
    <Text variant="caption" tone="muted">
      Nov 1 (Archived)
    </Text>
  ),
} as const;

const ACTIONS_SLOT_MAP = {
  StageArrowsGroup: (
    <ButtonGroup>
      <Button variant="ghost" size="icon" aria-label="Move left">
        <Icon icon={ChevronLeft} size="sm" />
      </Button>
      <Button variant="ghost" size="icon" tone="danger" aria-label="Dismiss">
        <Icon icon={X} size="sm" />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Move right">
        <Icon icon={ChevronRight} size="sm" />
      </Button>
    </ButtonGroup>
  ),
  RestoreButton: (
    <Button variant="secondary" size="sm" startIcon={<Icon icon={RotateCcw} size="xs" />}>
      Restore
    </Button>
  ),
} as const;

const meta: Meta<typeof CardFooter> = {
  title: 'Components/Card/CardFooter',
  component: CardFooter,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Bottom row subcomponent `CardFooter` (`Card.Footer`) with a fixed 32px height (1 Blueprint grid unit). Divided into a left `metaSlot` (dates, history counter) and a right `actionsSlot` (quick action buttons with automatic `stopPropagation`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    metaSlot: META_SLOT_MAP.DateAndHistory,
    actionsSlot: ACTIONS_SLOT_MAP.StageArrowsGroup,
  },
  argTypes: {
    metaSlot: {
      control: 'select',
      options: Object.keys(META_SLOT_MAP),
      mapping: META_SLOT_MAP,
      description: 'Left slot for dates, history counters, and status indicators.',
    },
    actionsSlot: {
      control: 'select',
      options: Object.keys(ACTIONS_SLOT_MAP),
      mapping: ACTIONS_SLOT_MAP,
      description: 'Right slot for quick action buttons or a `<ButtonGroup>`.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof CardFooter>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `CardFooter`. Switch `metaSlot` and `actionsSlot` presets in the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          CardFooter — Bottom 32px metadata and actions bar
        </Text>
        <Text variant="caption" tone="secondary">
          Clicks on buttons inside actionsSlot are isolated via stopPropagation.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <Card tone="success">
            <CardFooter {...args} />
          </Card>
        </div>
      </div>
    </div>
  ),
};

export const MetaSlot: Story = {
  name: 'metaSlot (Control: metaSlot)',
  args: {
    metaSlot: META_SLOT_MAP.DateAndHistory,
  },
  parameters: {
    controls: { include: ['metaSlot'] },
    docs: {
      description: {
        story:
          '`metaSlot` places the creation date, history icon, and activity indicator on the left side of the footer. Only the `metaSlot` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          metaSlot — Controls: [metaSlot]
        </Text>
        <Text variant="caption" tone="secondary">
          Select a metaSlot preset in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <Card tone="info">
            <CardFooter metaSlot={args.metaSlot} />
          </Card>
        </div>
      </div>
    </div>
  ),
};

export const ActionsSlot: Story = {
  name: 'actionsSlot (Control: actionsSlot)',
  args: {
    actionsSlot: ACTIONS_SLOT_MAP.RestoreButton,
  },
  parameters: {
    controls: { include: ['actionsSlot'] },
    docs: {
      description: {
        story:
          '`actionsSlot` renders card action controls on the right side of the footer (such as stage navigation arrows or a restore action). Only the `actionsSlot` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          actionsSlot — Controls: [actionsSlot]
        </Text>
        <Text variant="caption" tone="secondary">
          Switch actionsSlot between the arrow button group and restore button in the Controls
          panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <Card tone="danger">
            <CardFooter metaSlot={META_SLOT_MAP.ArchivedDate} actionsSlot={args.actionsSlot} />
          </Card>
        </div>
      </div>
    </div>
  ),
};
