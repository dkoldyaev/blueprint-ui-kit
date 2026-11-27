import { Button, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Table } from './Table';
import { TableFooter } from './TableFooter';

const meta: Meta<typeof TableFooter> = {
  title: 'Components/Table/TableFooter',
  component: TableFooter,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Bottom summary bar subcomponent `TableFooter` (`Table.Footer`, `role="contentinfo"`). Used for rendering pagination controls, visible record counts, and action buttons with configurable horizontal alignment via `justify` (`start`, `center`, `end`, `between`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    justify: 'between',
  },
  argTypes: {
    justify: {
      control: 'inline-radio',
      options: ['start', 'center', 'end', 'between'],
      description: 'Horizontal alignment of child elements inside the table footer.',
    },
    className: {
      control: 'text',
      description: 'Additional CSS class for the footer container.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof TableFooter>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `TableFooter`. Switch `justify` (`start`, `center`, `end`, `between`) via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          TableFooter — Table summary footer row (role=&quot;contentinfo&quot;)
        </Text>
        <Text variant="caption" tone="secondary">
          Current alignment: justify=&quot;{args.justify}&quot;
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Table layout="rows" fullHeight={false} bordered>
          <TableFooter {...args}>
            <Text as="span" variant="caption" tone="secondary">
              Showing 24 of 120 records
            </Text>
            <Button variant="secondary" size="sm">
              Load More
            </Button>
          </TableFooter>
        </Table>
      </div>
    </div>
  ),
};

export const Justify: Story = {
  name: 'justify (Control: justify)',
  args: {
    justify: 'end',
  },
  parameters: {
    controls: { include: ['justify'] },
    docs: {
      description: {
        story:
          '`justify` controls horizontal distribution of child elements (`between` places the counter and button at opposite ends, `end` aligns them to the right). Only the `justify` control is active.',
      },
    },
  },
  render: Base.render,
};
