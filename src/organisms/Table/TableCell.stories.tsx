import { Badge, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { TableBody } from './TableBody';
import { TableCell } from './TableCell';
import { TableCol } from './TableCol';
import { TableHeader } from './TableHeader';

const meta: Meta<typeof TableCell> = {
  title: 'Components/Table/TableCell',
  component: TableCell,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Atomic cell component `TableCell` (`Table.Cell`, `role="cell"`) inside a `<TableCol>` column or `<TableRow>` row. Supports internal `padding` presets (`none`, `sm`, `md`), a `bordered` divider border, and an `interactive` hover state.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    padding: 'sm',
    bordered: true,
    interactive: false,
  },
  argTypes: {
    padding: {
      control: 'inline-radio',
      options: ['none', 'sm', 'md'],
      description:
        'Internal cell padding (`none` — edge-to-edge for nested `Card` components, `sm` — 8px, `md` — 12px).',
    },
    bordered: {
      control: 'boolean',
      description: 'Adds a structural divider border to the cell.',
    },
    interactive: {
      control: 'boolean',
      description: 'Enables a `pointer` cursor and hover background highlight.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof TableCell>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `TableCell`. Configure `padding`, `bordered`, and `interactive` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          TableCell — Table or column cell (role=&quot;cell&quot;)
        </Text>
        <Text variant="caption" tone="secondary">
          padding=&quot;{args.padding}&quot; | bordered={String(args.bordered)} | interactive=
          {String(args.interactive)}
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <TableCol gridUnits={10}>
            <TableHeader>
              <Text variant="mono-label">TableCell Demo</Text>
            </TableHeader>
            <TableBody padding="none">
              <TableCell {...args}>
                <Text as="span" variant="body-sm">
                  Interactive TableCell content
                </Text>
                <Badge tone="success" size="xs">
                  Active
                </Badge>
              </TableCell>
            </TableBody>
          </TableCol>
        </div>
      </div>
    </div>
  ),
};

export const Padding: Story = {
  name: 'padding (Control: padding)',
  args: {
    padding: 'md',
  },
  parameters: {
    controls: { include: ['padding'] },
    docs: {
      description: {
        story:
          '`padding` controls the internal cell padding (`none` is used for nested `Card` items, `sm` and `md` for text cells). Only the `padding` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          padding (&quot;none&quot; | &quot;sm&quot; | &quot;md&quot;) — Controls: [padding]
        </Text>
        <Text variant="caption" tone="secondary">
          Change padding in the Controls panel for the top cell and compare all 3 presets below:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <TableCol gridUnits={10}>
            <TableBody padding="none">
              <TableCell padding={args.padding} bordered>
                <Text variant="caption">Active cell: padding=&quot;{args.padding}&quot;</Text>
              </TableCell>
              <TableCell padding="none" bordered>
                <Text variant="caption">padding=&quot;none&quot; (0px)</Text>
              </TableCell>
              <TableCell padding="sm" bordered>
                <Text variant="caption">padding=&quot;sm&quot; (8px)</Text>
              </TableCell>
              <TableCell padding="md" bordered>
                <Text variant="caption">padding=&quot;md&quot; (12px)</Text>
              </TableCell>
            </TableBody>
          </TableCol>
        </div>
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
          '`interactive` adds visual feedback on pointer hover, while `bordered` separates the cell with a structural line. Active controls: `interactive` and `bordered`.',
      },
    },
  },
  render: Base.render,
};
