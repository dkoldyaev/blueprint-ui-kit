import { Badge, Button, Icon, StatusDot, Text } from '../../atoms';
import { Inbox, MoreVertical } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Table, TableBody, TableCell, TableCol, TableFooter, TableHeader, TableRow } from './Table';
import { Card } from '../Card';
import { EmptyState } from '../../molecules';
import layoutStyles from '../../stories/StoryLayout.module.css';

const meta: Meta<typeof Table> = {
  title: 'Components/Table/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A flex-oriented tabular layout component `Table` (`role="table"`), aligned to the 32px Blueprint grid. In `layout="columns"` mode, constructs a horizontal board of `<TableCol>` columns with automatic column width quantization (`quantizeColumns`, `minColGridUnits`, `fluidColumns`) and horizontal snap scrolling (`snapScroll` via `useGridScroll`). In `layout="rows"` mode, constructs a vertical record table from `<TableHeader>`, `<TableBody>`, `<TableRow>`, `<TableCell>`, and `<TableFooter>`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    layout: 'columns',
    fluidColumns: false,
    quantizeColumns: false,
    minColGridUnits: 8,
    snapScroll: true,
    fullHeight: false,
    bordered: true,
  },
  argTypes: {
    layout: {
      control: 'inline-radio',
      options: ['columns', 'rows'],
      description:
        'Layout direction: `columns` (horizontal board columns) or `rows` (vertical data rows).',
    },
    fluidColumns: {
      control: 'boolean',
      description:
        'When `layout="columns"`, stretches child `<TableCol>` columns across the available width.',
    },
    quantizeColumns: {
      control: 'boolean',
      description:
        'Automatically calculates equal column widths in whole 32px grid cells (`--bp-col-grid-width`), leaving any remainder for a side rail.',
    },
    minColGridUnits: {
      control: { type: 'number', min: 6, max: 16, step: 1 },
      description:
        'Minimum column width in 32px grid cells when `quantizeColumns={true}` (defaults to `8` = 256px).',
    },
    snapScroll: {
      control: 'boolean',
      description: 'Snaps horizontal scrolling (`layout="columns"`) to the nearest 32px grid step.',
    },
    fullHeight: {
      control: 'boolean',
      description: 'Stretches the table to 100% height of its parent container.',
    },
    bordered: {
      control: 'boolean',
      description: 'Adds a 1px outer structural border around the table.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Table>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `Table`. Switch `layout` (`columns` / `rows`), `fluidColumns`, `quantizeColumns`, `snapScroll`, and `bordered` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Table — Universal flex component for multi-column boards and row tables
        </Text>
        <Text variant="caption" tone="secondary">
          Active mode: layout=&quot;{args.layout}&quot; | bordered={String(args.bordered)}
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        {args.layout === 'rows' ? (
          <Table {...args}>
            <TableHeader size="md">
              <Text as="span" variant="mono" tone="accent">
                ID
              </Text>
              <Text as="span" variant="mono" tone="primary">
                ENTITY TITLE
              </Text>
              <Text as="span" variant="mono" tone="secondary">
                STAGE
              </Text>
            </TableHeader>
            <TableBody padding="none">
              <TableRow interactive bordered>
                <TableCell padding="md">
                  <Text variant="mono">ENT-101</Text>
                </TableCell>
                <TableCell padding="md">
                  <Text variant="body-sm">Core Design Token Compiler</Text>
                </TableCell>
                <TableCell padding="md">
                  <Badge tone="info" size="sm">
                    In Review
                  </Badge>
                </TableCell>
              </TableRow>
              <TableRow interactive bordered>
                <TableCell padding="md">
                  <Text variant="mono">ENT-102</Text>
                </TableCell>
                <TableCell padding="md">
                  <Text variant="body-sm">Regional Edge Gateway Service</Text>
                </TableCell>
                <TableCell padding="md">
                  <Badge tone="success" size="sm">
                    Active
                  </Badge>
                </TableCell>
              </TableRow>
            </TableBody>
            <TableFooter justify="between">
              <Text as="span" variant="caption" tone="secondary">
                Showing 2 active records
              </Text>
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </TableFooter>
          </Table>
        ) : (
          <Table {...args}>
            <TableCol gridUnits={10}>
              <TableHeader
                actions={
                  <Button variant="ghost" size="icon-sm" aria-label="More actions">
                    <Icon icon={MoreVertical} size="sm" />
                  </Button>
                }
              >
                <Text as="span" variant="mono" weight="semibold" tone="accent">
                  [ 01 ]
                </Text>
                <StatusDot tone="primary" size="md" />
                <Text as="span" variant="mono-label" weight="semibold" tone="primary" truncate>
                  Backlog
                </Text>
                <Badge variant="counter" size="xs" tone="neutral">
                  2
                </Badge>
              </TableHeader>
              <TableBody scrollable snapScroll padding="sm" gap="sm">
                <TableCell padding="none">
                  <Card
                    title="Metrics Aggregation Service"
                    subtitle="Observability • eu-west-1"
                    tone="success"
                  />
                </TableCell>
                <TableCell padding="none">
                  <Card
                    title="Realtime Event Router"
                    subtitle="Core Messaging • Multi-AZ"
                    tone="warning"
                  />
                </TableCell>
              </TableBody>
            </TableCol>

            <TableCol gridUnits={10}>
              <TableHeader>
                <Text as="span" variant="mono" weight="semibold" tone="accent">
                  [ 02 ]
                </Text>
                <StatusDot tone="info" size="md" />
                <Text as="span" variant="mono-label" weight="semibold" tone="primary" truncate>
                  Verification
                </Text>
                <Badge variant="counter" size="xs" tone="neutral">
                  0
                </Badge>
              </TableHeader>
              <TableBody
                scrollable
                snapScroll
                padding="sm"
                emptyState={
                  <EmptyState
                    icon={<Icon icon={Inbox} size="md" tone="muted" />}
                    title="Empty stage"
                    description="Drag a card into this column."
                  />
                }
              />
            </TableCol>
          </Table>
        )}
      </div>
    </div>
  ),
};

export const LayoutAndBordered: Story = {
  name: 'layout & bordered (Controls: layout, bordered)',
  args: {
    layout: 'rows',
    bordered: true,
  },
  parameters: {
    controls: { include: ['layout', 'bordered'] },
    docs: {
      description: {
        story:
          '`layout` switches the main flex container orientation: `columns` builds a horizontal row of `<TableCol>` columns, while `rows` builds a vertical stack of `<TableRow>` rows. Active controls: `layout` and `bordered`.',
      },
    },
  },
  render: Base.render,
};

export const QuantizeAndFluidColumns: Story = {
  name: 'quantizeColumns, minColGridUnits & fluidColumns (Controls: quantizeColumns, minColGridUnits, fluidColumns)',
  args: {
    quantizeColumns: true,
    minColGridUnits: 8,
    fluidColumns: false,
  },
  parameters: {
    controls: { include: ['quantizeColumns', 'minColGridUnits', 'fluidColumns'] },
    docs: {
      description: {
        story:
          'When `quantizeColumns={true}`, a `ResizeObserver` computes the available 32px grid cells in the container and distributes them evenly across columns (at least `minColGridUnits`). Active controls: `quantizeColumns`, `minColGridUnits`, and `fluidColumns`.',
      },
    },
  },
  render: Base.render,
};
