import { Icon, StatusDot, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from '../Card';
import { EmptyState } from '../../molecules';
import { Inbox } from 'lucide-react';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { TableBody } from './TableBody';
import { TableCell } from './TableCell';
import { TableCol } from './TableCol';
import { TableHeader } from './TableHeader';

const EMPTY_STATE_MAP = {
  none: undefined,
  EmptyColumnState: (
    <EmptyState
      icon={<Icon icon={Inbox} size="md" tone="muted" />}
      title="Column is empty"
      description="No cards in this stage."
    />
  ),
} as const;

const meta: Meta<typeof TableBody> = {
  title: 'Components/Table/TableBody',
  component: TableBody,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Scrollable vertical body container for a column or table `TableBody` (`Table.Body`). Integrates `useGridScroll()` for automatic vertical scroll snapping on the 32px Blueprint grid (`snapScroll`), supports configurable `padding`, inter-card `gap`, and an `emptyState` slot rendered when there are no child elements.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    scrollable: true,
    snapScroll: true,
    gap: 'sm',
    padding: 'sm',
    emptyState: EMPTY_STATE_MAP.EmptyColumnState,
  },
  argTypes: {
    scrollable: {
      control: 'boolean',
      description: 'Enables vertical scrolling of the container (`overflow-y: auto`).',
    },
    snapScroll: {
      control: 'boolean',
      description:
        'When `scrollable={true}`, smoothly aligns scroll position to multiples of the 32px grid.',
    },
    gap: {
      control: 'inline-radio',
      options: ['none', 'sm', 'md'],
      description: 'Vertical spacing (`gap`) between child `<TableCell>` elements.',
    },
    padding: {
      control: 'inline-radio',
      options: ['none', 'sm', 'md'],
      description: 'Internal padding of the column or table body.',
    },
    emptyState: {
      control: 'select',
      options: Object.keys(EMPTY_STATE_MAP),
      mapping: EMPTY_STATE_MAP,
      description: 'React node (typically `<EmptyState>`) rendered when `children` is empty.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof TableBody>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `TableBody`. Configure `scrollable`, `snapScroll`, `gap`, and `padding` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          TableBody — Column/table body with 32px snap scrolling
        </Text>
        <Text variant="caption" tone="secondary">
          padding=&quot;{args.padding}&quot; | gap=&quot;{args.gap}&quot; | snapScroll=
          {String(args.snapScroll)}
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <TableCol gridUnits={10}>
            <TableHeader>
              <StatusDot tone="primary" size="md" />
              <Text variant="mono-label" weight="semibold">
                Active Cards
              </Text>
            </TableHeader>
            <TableBody {...args}>
              <TableCell padding="none">
                <Card
                  compact
                  interactive
                  tone="success"
                  overline="Platform Ops"
                  title="Edge Gateway Cluster"
                />
              </TableCell>
              <TableCell padding="none">
                <Card
                  compact
                  interactive
                  tone="warning"
                  overline="Core Build"
                  title="Token Validation Pipeline"
                />
              </TableCell>
            </TableBody>
          </TableCol>
        </div>
      </div>
    </div>
  ),
};

export const PaddingAndGap: Story = {
  name: 'padding & gap (Controls: padding, gap)',
  args: {
    padding: 'md',
    gap: 'md',
  },
  parameters: {
    controls: { include: ['padding', 'gap'] },
    docs: {
      description: {
        story:
          '`padding` and `gap` accept `"none" | "sm" | "md"`. Active controls: `padding` and `gap`.',
      },
    },
  },
  render: Base.render,
};

export const EmptyStateSlot: Story = {
  name: 'emptyState (Control: emptyState)',
  args: {
    emptyState: EMPTY_STATE_MAP.EmptyColumnState,
  },
  parameters: {
    controls: { include: ['emptyState'] },
    docs: {
      description: {
        story:
          'When no child elements are passed into `<TableBody>` (`React.Children.count(children) === 0`), the `emptyState` prop content is rendered automatically. Only the `emptyState` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          emptyState (when children is empty) — Controls: [emptyState]
        </Text>
        <Text variant="caption" tone="secondary">
          Select an emptyState preset in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <TableCol gridUnits={10}>
            <TableHeader>
              <StatusDot tone="muted" size="md" />
              <Text variant="mono-label" weight="semibold">
                Empty Column
              </Text>
            </TableHeader>
            <TableBody padding="sm" emptyState={args.emptyState} />
          </TableCol>
        </div>
      </div>
    </div>
  ),
};
