import { Badge, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Table } from './Table';
import { TableBody } from './TableBody';
import { TableCell } from './TableCell';
import { TableRow } from './TableRow';

const meta: Meta<typeof TableRow> = {
  title: 'Components/Table/TableRow',
  component: TableRow,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Horizontal record row `TableRow` (`Table.Row`, `role="row"`) for tables in `<Table layout="rows">` mode. Supports a bottom divider border (`bordered`), interactive hover highlight (`interactive`), and active row selection (`selected`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    bordered: true,
    interactive: true,
    selected: false,
  },
  argTypes: {
    bordered: {
      control: 'boolean',
      description: 'Displays a bottom divider border on the row.',
    },
    interactive: {
      control: 'boolean',
      description: 'Enables hover highlighting and a `pointer` cursor for clickable rows.',
    },
    selected: {
      control: 'boolean',
      description: 'Highlights the row as selected/active.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof TableRow>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `TableRow`. Toggle `bordered`, `interactive`, and `selected` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          TableRow — Horizontal table row (role=&quot;row&quot;)
        </Text>
        <Text variant="caption" tone="secondary">
          bordered={String(args.bordered)} | interactive={String(args.interactive)} | selected=
          {String(args.selected)}
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Table layout="rows" fullHeight={false} bordered>
          <TableBody padding="none">
            <TableRow {...args}>
              <TableCell padding="md">
                <Text variant="mono">ENT-101</Text>
              </TableCell>
              <TableCell padding="md">
                <Text variant="body-sm">Core Design Token Compiler</Text>
              </TableCell>
              <TableCell padding="md">
                <Badge tone="success" size="sm">
                  94% Health
                </Badge>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  ),
};

export const Selected: Story = {
  name: 'selected (Control: selected)',
  args: {
    selected: true,
  },
  parameters: {
    controls: { include: ['selected'] },
    docs: {
      description: {
        story:
          'Comparison of a selected row (`selected={true}`) and a default row within the same table. Only the `selected` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          selected (boolean) — Controls: [selected]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle selected in the Controls panel for the first row:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Table layout="rows" fullHeight={false} bordered>
          <TableBody padding="none">
            <TableRow bordered interactive selected={args.selected}>
              <TableCell padding="md">
                <Text variant="mono">ENT-101 (Configurable Row)</Text>
              </TableCell>
              <TableCell padding="md">
                <Badge tone="accent" size="sm">
                  Selected={String(args.selected)}
                </Badge>
              </TableCell>
            </TableRow>
            <TableRow bordered interactive selected={false}>
              <TableCell padding="md">
                <Text variant="mono">ENT-102 (Default Row)</Text>
              </TableCell>
              <TableCell padding="md">
                <Badge tone="neutral" size="sm">
                  Default
                </Badge>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  ),
};

export const InteractiveAndBordered: Story = {
  name: 'interactive & bordered (Controls: interactive, bordered)',
  args: {
    interactive: true,
    bordered: true,
  },
  parameters: {
    controls: { include: ['interactive', 'bordered'] },
    docs: {
      description: {
        story:
          '`interactive` enables row hover highlighting, while `bordered` adds a bottom row divider. Active controls: `interactive` and `bordered`.',
      },
    },
  },
  render: Base.render,
};
