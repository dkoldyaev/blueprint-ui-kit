import { Badge, Button, StatusDot, Text } from '../../atoms';
import { Card, Table, TableBody, TableCell, TableCol, TableHeader } from '../../organisms';
import { DashboardLayout, type DashboardLayoutProps } from './DashboardLayout';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { FilterBar } from '../FilterBar';
import { Header } from '../Header';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { SearchBar } from '../../molecules';

const TOOLBAR_MAP = {
  none: undefined,
  BulkActionsToolbar: (
    <div className={layoutStyles.row}>
      <Badge tone="accent" size="sm">
        Selected: 3 cards
      </Badge>
      <Button variant="secondary" size="sm">
        Move Selected
      </Button>
      <Button variant="ghost" size="sm" tone="danger">
        Archive
      </Button>
    </div>
  ),
} as const;

const SIDEBAR_MAP = {
  none: undefined,
  QuickNavSidebar: (
    <div className={layoutStyles.box}>
      <div className={layoutStyles.stackSm}>
        <Text variant="mono-label" tone="accent">
          WORKSPACE NAV
        </Text>
        <Badge tone="primary" size="sm">
          01 // Operations Board
        </Badge>
        <Badge tone="neutral" size="sm">
          02 // Specifications
        </Badge>
        <Badge tone="neutral" size="sm">
          03 // Analytics
        </Badge>
      </div>
    </div>
  ),
} as const;

const FOOTER_MAP = {
  none: undefined,
  StatusFooter: (
    <div className={layoutStyles.box}>
      <Text variant="mono" size="xs" tone="muted">
        BLUEPRINT WORKSPACE // 32PX GRID ACTIVE // EVENT STREAM CONNECTED
      </Text>
    </div>
  ),
} as const;

const meta: Meta<typeof DashboardLayout> = {
  title: 'Showcases/DashboardLayout',
  component: DashboardLayout,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Application workspace shell `DashboardLayout` for data-dense views (multi-column boards, administration consoles, queue tables). Includes built-in 32px Blueprint grid quantization (`useBlueprintGrid`, `snapToGrid`) and snap scrolling for the main workspace and sidebar (`useGridScroll`). Supports `header`, `filterBar`, `toolbar`, `sidebar`, `footer`, and main content (`<main data-bp-scroller="true">`) slots.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    snapToGrid: true,
    sidebarLabel: 'Workspace navigation',
    toolbar: TOOLBAR_MAP.none,
    sidebar: SIDEBAR_MAP.none,
    footer: FOOTER_MAP.StatusFooter,
  },
  argTypes: {
    snapToGrid: {
      control: 'boolean',
      description: 'Enables automatic 32px grid quantization via `useBlueprintGrid`.',
    },
    sidebarLabel: {
      control: 'text',
      description: 'Accessible `aria-label` for the `<aside>` sidebar region.',
    },
    toolbar: {
      control: 'select',
      options: Object.keys(TOOLBAR_MAP),
      mapping: TOOLBAR_MAP,
      description:
        'Toolbar slot (`<section aria-label="Workspace toolbar">`) rendered below `filterBar`.',
    },
    sidebar: {
      control: 'select',
      options: Object.keys(SIDEBAR_MAP),
      mapping: SIDEBAR_MAP,
      description: 'Sidebar `<aside>` slot rendered to the left of the primary `<main>` workspace.',
    },
    footer: {
      control: 'select',
      options: Object.keys(FOOTER_MAP),
      mapping: FOOTER_MAP,
      description: 'Bottom `<footer>` slot for the workspace.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof DashboardLayout>;

function InteractiveDashboardDemo(args: DashboardLayoutProps): React.ReactElement {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('');

  return (
    <DashboardLayout
      {...args}
      header={
        <Header
          title="BLUEPRINT.UI"
          subtitle="WORKSPACE SHELL"
          search={
            <SearchBar
              value={search}
              onValueChange={setSearch}
              placeholder="Search cards..."
              aria-label="Search workspace"
              expandOnFocus
            />
          }
          showThemeToggle
          user={{ name: 'Alex Morgan' }}
        />
      }
      filterBar={
        <FilterBar
          selects={[
            {
              id: 'region',
              value: region,
              onChange: setRegion,
              options: [
                { value: '', label: 'All Regions' },
                { value: 'eu', label: 'Europe (EU)' },
                { value: 'us', label: 'North America' },
              ],
            },
          ]}
          tags={[
            { label: 'Core', count: 8 },
            { label: 'Infrastructure', count: 4 },
          ]}
          onReset={() => setRegion('')}
        />
      }
    >
      <Table layout="columns" snapScroll fullHeight>
        <TableCol gridUnits={10}>
          <TableHeader>
            <Text as="span" variant="mono" weight="semibold" tone="accent">
              [ 01 ]
            </Text>
            <StatusDot tone="primary" size="md" />
            <Text as="span" variant="mono-label" weight="semibold" tone="primary">
              Queued
            </Text>
            <Badge variant="counter" size="xs" tone="neutral">
              2
            </Badge>
          </TableHeader>
          <TableBody scrollable snapScroll padding="sm" gap="sm">
            <TableCell padding="none">
              <Card title="Design Tokens Audit" subtitle="Core System" tone="accent" />
            </TableCell>
            <TableCell padding="none">
              <Card title="Accessibility Verification" subtitle="QA Pipeline" tone="success" />
            </TableCell>
          </TableBody>
        </TableCol>

        <TableCol gridUnits={10}>
          <TableHeader>
            <Text as="span" variant="mono" weight="semibold" tone="accent">
              [ 02 ]
            </Text>
            <StatusDot tone="success" size="md" />
            <Text as="span" variant="mono-label" weight="semibold" tone="primary">
              Completed
            </Text>
            <Badge variant="counter" size="xs" tone="neutral">
              1
            </Badge>
          </TableHeader>
          <TableBody scrollable snapScroll padding="sm" gap="sm">
            <TableCell padding="none">
              <Card
                title="Standalone Package Build"
                subtitle="@dkoldyaev/blueprint-ui-kit"
                tone="success"
                footer={
                  <Text variant="caption" tone="muted">
                    Verified
                  </Text>
                }
              />
            </TableCell>
          </TableBody>
        </TableCol>
      </Table>
    </DashboardLayout>
  );
}

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `DashboardLayout`. Switch the `toolbar`, `sidebar`, and `footer` slots as well as `snapToGrid` via the Controls panel.',
      },
    },
  },
  render: (args) => <InteractiveDashboardDemo {...args} />,
};

export const ToolbarAndSidebar: Story = {
  name: 'toolbar, sidebar & sidebarLabel (Controls: toolbar, sidebar, sidebarLabel)',
  args: {
    toolbar: TOOLBAR_MAP.BulkActionsToolbar,
    sidebar: SIDEBAR_MAP.QuickNavSidebar,
    sidebarLabel: 'Section side navigation',
  },
  parameters: {
    controls: { include: ['toolbar', 'sidebar', 'sidebarLabel'] },
    docs: {
      description: {
        story:
          '`toolbar` adds a 32px-quantized action bar below `filterBar`, while `sidebar` renders an `<aside>` column to the left of the main workspace. Active controls: `toolbar`, `sidebar`, and `sidebarLabel`.',
      },
    },
  },
  render: (args) => (
    <InteractiveDashboardDemo
      toolbar={args.toolbar}
      sidebar={args.sidebar}
      sidebarLabel={args.sidebarLabel}
      snapToGrid
    >
      {null}
    </InteractiveDashboardDemo>
  ),
};

export const SnapToGridAndFooter: Story = {
  name: 'snapToGrid & footer (Controls: snapToGrid, footer)',
  args: {
    snapToGrid: true,
    footer: FOOTER_MAP.StatusFooter,
  },
  parameters: {
    controls: { include: ['snapToGrid', 'footer'] },
    docs: {
      description: {
        story:
          '`snapToGrid` controls the `useBlueprintGrid` hook, while `footer` renders the bottom status bar of the dashboard. Active controls: `snapToGrid` and `footer`.',
      },
    },
  },
  render: (args) => (
    <InteractiveDashboardDemo snapToGrid={args.snapToGrid} footer={args.footer}>
      {null}
    </InteractiveDashboardDemo>
  ),
};
