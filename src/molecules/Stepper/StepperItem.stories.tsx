import { Button, Icon, Input, Text } from '../../atoms';
import { Edit3, MessageSquare, Trash2 } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { StepperItem } from './StepperItem';

const ACTIONS_MAP = {
  none: undefined,
  EditAndDeleteBtns: (
    <div className={layoutStyles.row}>
      <Button variant="ghost" size="icon-xs" aria-label="Edit note">
        <Icon icon={Edit3} size="2xs" />
      </Button>
      <Button variant="ghost" size="icon-xs" tone="danger" aria-label="Delete note">
        <Icon icon={Trash2} size="2xs" />
      </Button>
    </div>
  ),
  AddCommentBtn: (
    <Button variant="ghost" size="icon-xs" aria-label="Add note">
      <Icon icon={MessageSquare} size="2xs" />
    </Button>
  ),
} as const;

const CONTENT_SLOT_MAP = {
  none: undefined,
  NoteEditor: (
    <div className={layoutStyles.row}>
      <Input
        size="sm"
        defaultValue="Verified zero-downtime migration across all nodes"
        aria-label="Note input"
      />
      <Button size="sm" variant="primary">
        Save
      </Button>
    </div>
  ),
} as const;

const meta: Meta<typeof StepperItem> = {
  title: 'Components/Stepper/StepperItem',
  component: StepperItem,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Individual timeline step subcomponent `StepperItem` (`Stepper.Item`). Renders a `<StatusDot>` indicator, vertical connector line (`!isLast`), transition badges (`fromLabel` -> `label`), step duration (`duration`), timestamp (`timestamp`), description (`description`), plus `actions` and `contentSlot` slots (e.g. for an inline note editor).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    id: 'step-item-demo',
    fromLabel: 'Queued',
    label: 'Production Active',
    timestamp: 'Nov 14, 15:00',
    duration: '4d',
    description: 'Completed automated rollout verification across all availability zones.',
    tone: 'success',
    active: true,
    isLast: false,
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'Target stage name (rendered inside a `<Badge>`).',
    },
    fromLabel: {
      control: 'text',
      description: 'Source stage name rendered before the `ArrowRight` icon.',
    },
    timestamp: {
      control: 'text',
      description: 'Event date and time (`<Text as="time" variant="mono">`).',
    },
    duration: {
      control: 'text',
      description: 'Duration spent in the stage (`<Badge variant="counter">`).',
    },
    description: {
      control: 'text',
      description: 'Note or description displayed below the step header.',
    },
    tone: {
      control: 'select',
      options: [
        'neutral',
        'primary',
        'secondary',
        'muted',
        'accent',
        'success',
        'warning',
        'danger',
        'info',
      ],
      description: 'Semantic color tone of the `StatusDot` and `label` badge.',
    },
    active: {
      control: 'boolean',
      description:
        'Marks the step as currently active (enables `StatusDot` pulse and `solid` fill).',
    },
    isLast: {
      control: 'boolean',
      description: 'When `true`, hides the bottom timeline connector line.',
    },
    actions: {
      control: 'select',
      options: Object.keys(ACTIONS_MAP),
      mapping: ACTIONS_MAP,
      description:
        'Action buttons slot (e.g. edit/delete note) on the right side of the step header.',
    },
    contentSlot: {
      control: 'select',
      options: Object.keys(CONTENT_SLOT_MAP),
      mapping: CONTENT_SLOT_MAP,
      description: 'Interactive slot below the step description (e.g. inline note editor form).',
    },
  },
};

export default meta;
type Story = StoryObj<typeof StepperItem>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `StepperItem`. Configure `fromLabel`, `label`, `duration`, `timestamp`, `description`, `tone`, `active`, `isLast`, `actions`, and `contentSlot` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          StepperItem — Individual vertical timeline entry
        </Text>
        <Text variant="caption" tone="secondary">
          Composes StatusDot, Badge, Icon(ArrowRight), Text, and interactive slots.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ol>
          <StepperItem {...args} />
        </ol>
      </div>
    </div>
  ),
};

export const FromLabelAndLabel: Story = {
  name: 'fromLabel, label, duration & timestamp (Controls: fromLabel, label, duration, timestamp)',
  args: {
    fromLabel: 'Staging Verified',
    label: 'Canary Release',
    duration: '2d',
    timestamp: 'Nov 14, 15:00',
  },
  parameters: {
    controls: { include: ['fromLabel', 'label', 'duration', 'timestamp'] },
    docs: {
      description: {
        story:
          'When `fromLabel` is provided, an outline badge for the previous state and an `ArrowRight` icon render before the primary `label` badge. Active controls: `fromLabel`, `label`, `duration`, and `timestamp`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          fromLabel, label, duration &amp; timestamp — Controls: [fromLabel, label, duration,
          timestamp]
        </Text>
        <Text variant="caption" tone="secondary">
          Clear fromLabel in the Controls panel to preview a single badge without a transition
          arrow:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ol>
          <StepperItem
            id="from-label-demo"
            fromLabel={args.fromLabel}
            label={args.label}
            duration={args.duration}
            timestamp={args.timestamp}
            tone="info"
          />
        </ol>
      </div>
    </div>
  ),
};

export const ActiveToneAndIsLast: Story = {
  name: 'active, tone & isLast (Controls: active, tone, isLast)',
  args: {
    tone: 'success',
    active: true,
    isLast: true,
  },
  parameters: {
    controls: { include: ['active', 'tone', 'isLast'] },
    docs: {
      description: {
        story:
          '`active` enables the `StatusDot` pulse animation, `tone` sets the semantic color, and `isLast={true}` hides the vertical connector line below the dot. Active controls: `active`, `tone`, and `isLast`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          active, tone &amp; isLast — Controls: [active, tone, isLast]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle active, tone, and isLast in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ol>
          <StepperItem
            id="active-tone-demo"
            label="Completed"
            tone={args.tone}
            active={args.active}
            isLast={args.isLast}
            description="Indicator state and vertical connector track line."
          />
        </ol>
      </div>
    </div>
  ),
};

export const ActionsAndContentSlot: Story = {
  name: 'actions & contentSlot (Controls: actions, contentSlot)',
  args: {
    actions: ACTIONS_MAP.EditAndDeleteBtns,
    contentSlot: CONTENT_SLOT_MAP.NoteEditor,
  },
  parameters: {
    controls: { include: ['actions', 'contentSlot'] },
    docs: {
      description: {
        story:
          '`actions` places icon buttons to the right of the step timestamp, while `contentSlot` renders an arbitrary interactive form (such as an inline note editor) below the step. Active controls: `actions` and `contentSlot`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          actions &amp; contentSlot — Controls: [actions, contentSlot]
        </Text>
        <Text variant="caption" tone="secondary">
          Switch actions and contentSlot presets in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ol>
          <StepperItem
            id="actions-slot-demo"
            label="Architecture Review"
            timestamp="Nov 15, 18:00"
            actions={args.actions}
            contentSlot={args.contentSlot}
          />
        </ol>
      </div>
    </div>
  ),
};
