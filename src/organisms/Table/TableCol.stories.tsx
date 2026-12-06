import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusDot, Text } from '../../atoms';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { TableBody } from './TableBody';
import { TableCell } from './TableCell';
import { TableCol } from './TableCol';
import { TableHeader } from './TableHeader';

const meta: Meta<typeof TableCol> = {
  title: 'Components/Table/TableCol',
  component: TableCol,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Vertical column component `TableCol` (`Table.Col`, `role="region"`) for multi-column boards and columnar tables. Aligns column width to exact multiples of the 32px Blueprint grid unit (`gridUnits`, defaults to `10` = 320px), supports fluid width expansion (`fluid`), and provides visual drop-zone highlighting during card drag-and-drop (`isDragOver`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    gridUnits: 10,
    fluid: false,
    isDragOver: false,
  },
  argTypes: {
    gridUnits: {
      control: { type: 'number', min: 6, max: 16, step: 2 },
      description:
        'Column width in 32px grid cells (`6` = 192px, `8` = 256px, `10` = 320px, `12` = 384px, `14` = 448px, `16` = 512px, or any positive integer).',
    },
    fluid: {
      control: 'boolean',
      description: 'When `true`, stretches the column to fill available width (`flex: 1 1 0`).',
    },
    isDragOver: {
      control: 'boolean',
      description:
        'Enables accent drop-zone highlighting when a dragged card hovers over the column.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof TableCol>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `TableCol`. Configure `gridUnits`, `fluid`, and `isDragOver` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          TableCol — Vertical column on the 32px grid (gridUnits={args.gridUnits})
        </Text>
        <Text variant="caption" tone="secondary">
          Column width is {Number(args.gridUnits ?? 10) * 32}px ({args.gridUnits ?? 10} × 32px).
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <TableCol {...args}>
            <TableHeader>
              <Text as="span" variant="mono" weight="semibold" tone="accent">
                [ 01 ]
              </Text>
              <StatusDot tone="primary" size="md" />
              <Text as="span" variant="mono-label" weight="semibold" tone="primary">
                {args.fluid
                  ? 'Fluid Column'
                  : `${args.gridUnits} Units (${Number(args.gridUnits ?? 10) * 32}px)`}
              </Text>
            </TableHeader>
            <TableBody padding="sm">
              <TableCell padding="none">
                <div className={layoutStyles.box}>
                  <Text as="p" variant="caption">
                    TableCol column content.
                  </Text>
                </div>
              </TableCell>
            </TableBody>
          </TableCol>
        </div>
      </div>
    </div>
  ),
};

export const GridUnitsAndFluid: Story = {
  name: 'gridUnits & fluid (Controls: gridUnits, fluid)',
  args: {
    gridUnits: 8,
    fluid: false,
  },
  parameters: {
    controls: { include: ['gridUnits', 'fluid'] },
    docs: {
      description: {
        story:
          '`gridUnits` locks the column width in multiples of 32px, while `fluid={true}` switches the column to fluid `flex: 1 1 0` sizing. Active controls: `gridUnits` and `fluid`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          gridUnits &amp; fluid — Controls: [gridUnits, fluid]
        </Text>
        <Text variant="caption" tone="secondary">
          Compare the interactive column against the reference 10-unit (320px) column:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <TableCol gridUnits={args.gridUnits} fluid={args.fluid}>
            <TableHeader>
              <StatusDot tone="info" size="md" />
              <Text as="span" variant="mono-label" weight="semibold">
                Active Sample ({args.fluid ? 'fluid' : `${args.gridUnits}u`})
              </Text>
            </TableHeader>
            <TableBody padding="sm">
              <TableCell padding="sm" bordered>
                <Text variant="caption">Configurable column</Text>
              </TableCell>
            </TableBody>
          </TableCol>

          <TableCol gridUnits={10}>
            <TableHeader>
              <StatusDot tone="success" size="md" />
              <Text as="span" variant="mono-label" weight="semibold">
                10 Units (320px)
              </Text>
            </TableHeader>
            <TableBody padding="sm">
              <TableCell padding="sm" bordered>
                <Text variant="caption">Reference 320px column</Text>
              </TableCell>
            </TableBody>
          </TableCol>
        </div>
      </div>
    </div>
  ),
};

export const IsDragOver: Story = {
  name: 'isDragOver (Control: isDragOver)',
  args: {
    isDragOver: true,
  },
  parameters: {
    controls: { include: ['isDragOver'] },
    docs: {
      description: {
        story:
          '`isDragOver` highlights the column when a dragged item hovers over the drop zone. Only the `isDragOver` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          isDragOver (boolean) — Controls: [isDragOver]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle isDragOver in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <TableCol gridUnits={10} isDragOver={args.isDragOver}>
            <TableHeader>
              <StatusDot tone="primary" size="md" />
              <Text as="span" variant="mono-label" weight="semibold" tone="primary">
                Drop Zone (isDragOver={String(args.isDragOver)})
              </Text>
            </TableHeader>
            <TableBody padding="sm">
              <TableCell padding="sm" bordered>
                <Text variant="caption">Column content</Text>
              </TableCell>
            </TableBody>
          </TableCol>
        </div>
      </div>
    </div>
  ),
};
