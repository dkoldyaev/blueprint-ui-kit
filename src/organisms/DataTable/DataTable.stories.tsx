import { Badge, Button, Text } from '../../atoms';
import { DataTable, type DataTableColumn } from './DataTable';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';

interface QueueRow {
  readonly id: string;
  readonly taskTitle: string;
  readonly service: string;
  readonly status: 'processing' | 'queued' | 'failed';
  readonly attempts: number;
}

const SAMPLE_ROWS: readonly QueueRow[] = [
  {
    id: 'TASK-101',
    taskTitle: 'Design Token Bundle Compilation',
    service: 'Core Build',
    status: 'processing',
    attempts: 1,
  },
  {
    id: 'TASK-102',
    taskTitle: 'Regional Edge Cache Invalidation',
    service: 'CDN Gateway',
    status: 'queued',
    attempts: 0,
  },
  {
    id: 'TASK-103',
    taskTitle: 'Webhook Payload Schema Validation',
    service: 'Ingestion API',
    status: 'failed',
    attempts: 3,
  },
];

const COLUMNS: readonly DataTableColumn<QueueRow>[] = [
  {
    id: 'id',
    header: 'Task ID',
    accessor: 'id',
    sortable: true,
    gridUnits: 4,
    cell: (row) => <Text variant="mono">{row.id}</Text>,
  },
  {
    id: 'taskTitle',
    header: 'Task Name',
    accessor: 'taskTitle',
    sortable: true,
    gridUnits: 8,
  },
  {
    id: 'service',
    header: 'Service',
    accessor: 'service',
    sortable: true,
    gridUnits: 4,
  },
  {
    id: 'status',
    header: 'Status',
    sortable: true,
    gridUnits: 4,
    sortValue: (row) => row.status,
    cell: (row) => (
      <Badge
        size="sm"
        tone={
          row.status === 'processing' ? 'accent' : row.status === 'queued' ? 'warning' : 'danger'
        }
      >
        {row.status}
      </Badge>
    ),
  },
];

const meta: Meta<typeof DataTable<QueueRow>> = {
  title: 'Components/DataTable/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A strongly typed `DataTable<T>` component aligned to the 32px Blueprint grid. Supports declarative column definitions (`columns` with `gridUnits` widths), column sorting via `<SortButton>`, a loading state (`loading` -> `<DataTableLoading>`), an empty state fallback (`<EmptyState>`), and interactive rows (`onRowClick`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    columns: COLUMNS,
    data: SAMPLE_ROWS,
    getRowId: (row: QueueRow) => row.id,
    loading: false,
    loadingLabel: 'Synchronizing background task queue...',
    emptyTitle: 'Task queue is empty',
    emptyDescription: 'All scheduled background operations have completed.',
    caption: 'Active background worker tasks',
  },
  argTypes: {
    columns: {
      control: 'object',
      description:
        'Array of `DataTableColumn<T>[]` column definitions (`id`, `header`, `accessor`, `cell`, `sortable`, `gridUnits`).',
    },
    data: {
      control: 'object',
      description: 'Array of data rows `T[]`.',
    },
    loading: {
      control: 'boolean',
      description: 'When `true`, renders `<DataTableLoading>` with a spinner instead of the table.',
    },
    loadingLabel: {
      control: 'text',
      description: 'Loading status message passed to `<DataTableLoading>`.',
    },
    emptyTitle: {
      control: 'text',
      description: '`<EmptyState>` heading displayed when `data` is empty.',
    },
    emptyDescription: {
      control: 'text',
      description: '`<EmptyState>` description displayed when `data` is empty.',
    },
    caption: {
      control: 'text',
      description: 'Semantic `<caption>` element for the table.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof DataTable<QueueRow>>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `DataTable`. Click column headers to sort rows or adjust `loading`, `loadingLabel`, and `caption` in the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          DataTable — Typed data table with sorting and 32px grid-aligned columns
        </Text>
        <Text variant="caption" tone="secondary">
          Click the Task ID, Task Name, Service, or Status column headers to sort rows.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <DataTable {...args} />
      </div>
    </div>
  ),
};

export const ColumnsAndData: Story = {
  name: 'columns & data (Controls: data, caption)',
  args: {
    columns: COLUMNS,
    data: SAMPLE_ROWS,
  },
  parameters: {
    controls: { include: ['data', 'caption'] },
    docs: {
      description: {
        story:
          '`columns` defines headers, widths in 32px grid cells (`gridUnits`), custom cell renderers (`cell`), and sort flags (`sortable`), while `data` provides the table rows. Active controls: `data` and `caption`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          columns &amp; data — Controls: [data, caption]
        </Text>
        <Text variant="caption" tone="secondary">
          Table with 4 columns quantized to the grid via useDataTableColumns:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <DataTable
          columns={COLUMNS}
          data={args.data}
          caption={args.caption}
          getRowId={(row: QueueRow) => row.id}
        />
      </div>
    </div>
  ),
};

export const LoadingAndLoadingLabel: Story = {
  name: 'loading & loadingLabel (Controls: loading, loadingLabel)',
  args: {
    loading: true,
    loadingLabel: 'Fetching task queue from event stream...',
  },
  parameters: {
    controls: { include: ['loading', 'loadingLabel'] },
    docs: {
      description: {
        story:
          'When `loading={true}`, the component delegates rendering to `<DataTableLoading label={loadingLabel} />`. Active controls: `loading` and `loadingLabel`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          loading &amp; loadingLabel — Controls: [loading, loadingLabel]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle loading and edit loadingLabel in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <DataTable
          columns={COLUMNS}
          data={SAMPLE_ROWS}
          getRowId={(row: QueueRow) => row.id}
          loading={args.loading}
          loadingLabel={args.loadingLabel}
        />
      </div>
    </div>
  ),
};

export const EmptyStateFallbacks: Story = {
  name: 'emptyTitle & emptyDescription (Controls: emptyTitle, emptyDescription)',
  args: {
    emptyTitle: 'TASK QUEUE IS EMPTY',
    emptyDescription: 'Enqueue a new background operation to monitor execution status.',
  },
  parameters: {
    controls: { include: ['emptyTitle', 'emptyDescription'] },
    docs: {
      description: {
        story:
          'When `data.length === 0` and `loading === false`, an `<EmptyState>` component is rendered in place of `<table>` using `emptyTitle`, `emptyDescription`, and `emptyAction`. Active controls: `emptyTitle` and `emptyDescription`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          emptyTitle &amp; emptyDescription (when data=[]) — Controls: [emptyTitle,
          emptyDescription]
        </Text>
        <Text variant="caption" tone="secondary">
          Customize the empty state heading and description in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <DataTable
          columns={COLUMNS}
          data={[]}
          getRowId={(row: QueueRow) => row.id}
          emptyTitle={args.emptyTitle}
          emptyDescription={args.emptyDescription}
          emptyAction={
            <Button variant="primary" size="sm">
              Refresh Queue
            </Button>
          }
        />
      </div>
    </div>
  ),
};
