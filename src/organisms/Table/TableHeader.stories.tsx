import { Badge, Button, Icon, StatusDot, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { MoreVertical, Plus } from 'lucide-react';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { TableHeader } from './TableHeader';

const ACTIONS_MAP = {
  none: undefined,
  MoreButton: (
    <Button variant="ghost" size="icon-sm" aria-label="More actions">
      <Icon icon={MoreVertical} size="sm" />
    </Button>
  ),
  AddButton: (
    <Button variant="ghost" size="icon-sm" aria-label="Add item">
      <Icon icon={Plus} size="sm" />
    </Button>
  ),
} as const;

const meta: Meta<typeof TableHeader> = {
  title: 'Components/Table/TableHeader',
  component: TableHeader,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Column or table header subcomponent `TableHeader` (`Table.Header`, `role="columnheader"`) aligned to the 32px Blueprint grid. Accepts `children` (left group: index `[ 01 ]`, `<StatusDot>`, stage title, `<Badge variant="counter">` counter), a right-aligned `actions` slot (menu icon buttons), and a height `size` option (`sm` or `md`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    size: 'sm',
    actions: ACTIONS_MAP.MoreButton,
  },
  argTypes: {
    size: {
      control: 'inline-radio',
      options: ['sm', 'md'],
      description:
        'Height and internal scale of the header (`sm` — compact 32px, `md` — expanded).',
    },
    actions: {
      control: 'select',
      options: Object.keys(ACTIONS_MAP),
      mapping: ACTIONS_MAP,
      description: 'Right slot for menu or add-item icon buttons.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof TableHeader>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `TableHeader`. Configure `size` and `actions` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          TableHeader — Board column or row table header
        </Text>
        <Text variant="caption" tone="secondary">
          Separates the left heading group (children) from the right action group (actions).
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <TableHeader {...args}>
            <Text as="span" variant="mono" weight="semibold" tone="accent">
              [ 01 ]
            </Text>
            <StatusDot tone="primary" size="md" />
            <Text as="span" variant="mono-label" weight="semibold" tone="primary" truncate>
              Backlog
            </Text>
            <Badge variant="counter" size="xs" tone="neutral">
              4
            </Badge>
          </TableHeader>
        </div>
      </div>
    </div>
  ),
};

export const Size: Story = {
  name: 'size (Control: size)',
  args: {
    size: 'md',
  },
  parameters: {
    controls: { include: ['size'] },
    docs: {
      description: {
        story:
          '`size` switches the header height between `sm` and `md`. Only the `size` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          size (&quot;sm&quot; | &quot;md&quot;) — Controls: [size]
        </Text>
        <Text variant="caption" tone="secondary">
          Switch size in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <TableHeader size={args.size} actions={ACTIONS_MAP.AddButton}>
            <Text as="span" variant="mono" weight="semibold" tone="accent">
              STAGE 03
            </Text>
            <StatusDot tone="success" size="md" />
            <Text as="span" variant="mono-label" weight="semibold" tone="primary" truncate>
              Quality Verification
            </Text>
            <Badge variant="counter" size="xs" tone="neutral">
              12
            </Badge>
          </TableHeader>
        </div>
      </div>
    </div>
  ),
};

export const Actions: Story = {
  name: 'actions (Control: actions)',
  args: {
    actions: ACTIONS_MAP.MoreButton,
  },
  parameters: {
    controls: { include: ['actions'] },
    docs: {
      description: {
        story:
          '`actions` adds interactive icon controls to the right side of the header. Only the `actions` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          actions — Controls: [actions]
        </Text>
        <Text variant="caption" tone="secondary">
          Switch actions in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <TableHeader size="sm" actions={args.actions}>
            <StatusDot tone="primary" size="md" />
            <Text as="span" variant="mono-label" weight="semibold" tone="primary" truncate>
              Backlog
            </Text>
          </TableHeader>
        </div>
      </div>
    </div>
  ),
};
