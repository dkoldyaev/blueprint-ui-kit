import { Briefcase, Inbox, Plus, RefreshCw, Search } from 'lucide-react';
import { Button, Icon, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { EmptyState } from './EmptyState';
import layoutStyles from '../../stories/StoryLayout.module.css';

const ICON_MAP = {
  none: undefined,
  Briefcase: <Icon icon={Briefcase} size="lg" tone="accent" />,
  Inbox: <Icon icon={Inbox} size="lg" tone="muted" />,
  Search: <Icon icon={Search} size="lg" tone="info" />,
} as const;

const ACTION_MAP = {
  none: undefined,
  CreateRecordButton: (
    <Button variant="primary" size="sm" startIcon={<Icon icon={Plus} size="xs" />}>
      Create Record
    </Button>
  ),
  RefreshButton: (
    <Button variant="secondary" size="sm" startIcon={<Icon icon={RefreshCw} size="xs" />}>
      Refresh List
    </Button>
  ),
} as const;

const meta: Meta<typeof EmptyState> = {
  title: 'Components/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Empty state placeholder molecule `EmptyState` for tables without records, empty board columns, and task queues. Automatically quantizes height to multiples of the 32px Blueprint Grid (`data-min-grids="4"`, `useBlueprintGrid`) and composes `<Text variant="mono-label">`, `<Text variant="caption">`, and optional `icon` / `action` slots.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    icon: <Icon icon={Briefcase} size="lg" tone="accent" />,
    title: 'NO ACTIVE TASKS IN QUEUE',
    description: 'All background processing tasks have completed successfully.',
    action: (
      <Button variant="primary" size="sm" startIcon={<Icon icon={Plus} size="xs" />}>
        Create New Task
      </Button>
    ),
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Primary monospace heading of the empty state (`<h3>`).',
    },
    description: {
      control: 'text',
      description: 'Secondary explanatory text below the heading.',
    },
    icon: {
      control: 'select',
      options: Object.keys(ICON_MAP),
      mapping: ICON_MAP,
      description: 'Leading icon rendered above the title (`<Icon />`).',
    },
    action: {
      control: 'select',
      options: Object.keys(ACTION_MAP),
      mapping: ACTION_MAP,
      description: 'Slot for a call-to-action `<Button />` at the bottom of the block.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof EmptyState>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `EmptyState`. Configure `title`, `description`, `icon`, and `action` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          EmptyState — Placeholder for empty lists or columns (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Minimum height of 4 grid cells (128px) with centered alignment.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <EmptyState {...args} />
      </div>
    </div>
  ),
};

export const PropTitleAndDescription: Story = {
  name: 'title & description (Controls: title, description)',
  args: {
    title: 'STAGE IS EMPTY',
    description: 'Drag an item card into this column to update its status.',
  },
  parameters: {
    controls: { include: ['title', 'description'] },
    docs: {
      description: {
        story:
          'The required `title` prop sets the block heading, while `description` adds secondary explanatory copy. Only `title` and `description` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          title &amp; description — Controls: [title, description]
        </Text>
        <Text variant="caption" tone="secondary">
          Edit title and description in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <EmptyState title={args.title} description={args.description} />
      </div>
    </div>
  ),
};

export const PropIconAndAction: Story = {
  name: 'icon & action (Controls: icon, action)',
  args: {
    icon: <Icon icon={Search} size="lg" tone="info" />,
    action: (
      <Button variant="secondary" size="sm" startIcon={<Icon icon={RefreshCw} size="xs" />}>
        Reset Filters
      </Button>
    ),
  },
  parameters: {
    controls: { include: ['icon', 'action'] },
    docs: {
      description: {
        story:
          'The `icon` prop adds a visual marker at the top, while `action` renders a CTA button to recover from the empty state. Only `icon` and `action` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          icon &amp; action — Controls: [icon, action]
        </Text>
        <Text variant="caption" tone="secondary">
          Select icon and action presets in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <EmptyState
          title="NO MATCHING RECORDS FOUND"
          description="Try clearing the search query or active tag filters."
          icon={args.icon}
          action={args.action}
        />
      </div>
    </div>
  ),
};
