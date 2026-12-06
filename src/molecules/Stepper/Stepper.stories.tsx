import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Stepper } from './Stepper';
import { Text } from '../../atoms';

const SAMPLE_STEPS = [
  {
    id: 'step-1',
    label: 'Created via Webhook',
    timestamp: 'Nov 10, 09:15',
    tone: 'neutral' as const,
    description: 'Record initialized automatically by the background ingestion worker.',
  },
  {
    id: 'step-2',
    fromLabel: 'Created',
    label: 'Schema Validated',
    duration: '12m',
    timestamp: 'Nov 10, 09:27',
    tone: 'info' as const,
    description: 'Generated artifact revision v2 with 98% schema compliance.',
  },
  {
    id: 'step-3',
    fromLabel: 'Schema Validated',
    label: 'Queued for Deployment',
    duration: '2h',
    timestamp: 'Nov 10, 11:30',
    tone: 'accent' as const,
  },
  {
    id: 'step-4',
    fromLabel: 'Queued for Deployment',
    label: 'Production Active',
    duration: '4d',
    timestamp: 'Nov 14, 15:00',
    tone: 'success' as const,
    active: true,
    description: 'Rollout verified across all regional edge clusters.',
  },
];

const meta: Meta<typeof Stepper> = {
  title: 'Components/Stepper/Stepper',
  component: Stepper,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A vertical timeline `Stepper` component for displaying state transition histories. Composes child `<StepperItem>` elements, an optional collapse toggle for earlier entries (`maxCollapsedItems`), and an `<EmptyState>` fallback when `items` is empty.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    items: SAMPLE_STEPS,
    maxCollapsedItems: undefined,
    collapseLabel: 'Collapse earlier steps',
    emptyTitle: 'No transition history',
    emptyDescription: 'State transitions will appear here once the item status changes.',
  },
  argTypes: {
    items: {
      control: 'object',
      description: 'Array of timeline step entries (`StepperItemData[]`).',
    },
    maxCollapsedItems: {
      control: { type: 'number', min: 1, max: 10, step: 1 },
      description:
        'When the number of steps exceeds this threshold, earlier steps are collapsed behind an expand button.',
    },
    collapseLabel: {
      control: 'text',
      description: 'Label for the button that re-collapses expanded history steps.',
    },
    emptyTitle: {
      control: 'text',
      description: '`<EmptyState>` title rendered when `items.length === 0`.',
    },
    emptyDescription: {
      control: 'text',
      description: '`<EmptyState>` description rendered when `items.length === 0`.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Stepper>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `Stepper`. Configure `items`, `maxCollapsedItems`, `collapseLabel`, `emptyTitle`, and `emptyDescription` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Stepper — Vertical state transition timeline
        </Text>
        <Text variant="caption" tone="secondary">
          Displays chronological status transitions with StatusDot, Badge, duration, and timestamps.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Stepper {...args} />
      </div>
    </div>
  ),
};

export const MaxCollapsedItemsAndCollapseLabel: Story = {
  name: 'maxCollapsedItems & collapseLabel (Controls: maxCollapsedItems, collapseLabel)',
  args: {
    maxCollapsedItems: 2,
    collapseLabel: 'Hide earlier transitions',
  },
  parameters: {
    controls: { include: ['maxCollapsedItems', 'collapseLabel'] },
    docs: {
      description: {
        story:
          '`maxCollapsedItems` limits the number of immediately visible recent steps and adds an expand button above the list for earlier records. Active controls: `maxCollapsedItems` and `collapseLabel`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          maxCollapsedItems &amp; collapseLabel — Controls: [maxCollapsedItems, collapseLabel]
        </Text>
        <Text variant="caption" tone="secondary">
          Click the button above the list to reveal the 2 collapsed earlier steps:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Stepper
          items={SAMPLE_STEPS}
          maxCollapsedItems={args.maxCollapsedItems}
          collapseLabel={args.collapseLabel}
        />
      </div>
    </div>
  ),
};

export const EmptyTitleAndEmptyDescription: Story = {
  name: 'emptyTitle & emptyDescription (Controls: emptyTitle, emptyDescription)',
  args: {
    emptyTitle: 'NO TRANSITION RECORDS',
    emptyDescription: 'History will be recorded automatically after the first status update.',
  },
  parameters: {
    controls: { include: ['emptyTitle', 'emptyDescription'] },
    docs: {
      description: {
        story:
          'When `items` is empty, `Stepper` automatically renders an `<EmptyState>` with `emptyTitle` and `emptyDescription`. Active controls: `emptyTitle` and `emptyDescription`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          emptyTitle &amp; emptyDescription (when items=[]) — Controls: [emptyTitle,
          emptyDescription]
        </Text>
        <Text variant="caption" tone="secondary">
          Customize the empty state title and description in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Stepper items={[]} emptyTitle={args.emptyTitle} emptyDescription={args.emptyDescription} />
      </div>
    </div>
  ),
};
