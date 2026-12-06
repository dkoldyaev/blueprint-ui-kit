import type { Meta, StoryObj } from '@storybook/react-vite';
import { DataTableLoading } from './DataTableLoading';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../../atoms';

const meta: Meta<typeof DataTableLoading> = {
  title: 'Components/DataTable/DataTableLoading',
  component: DataTableLoading,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Table loading state subcomponent `DataTableLoading` (`DataTable.Loading`). Composes a `<Spinner size="md">` and a monospace status label `<Text variant="mono" tone="secondary">`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    label: 'Loading table records...',
  },
  argTypes: {
    label: {
      control: 'text',
      description:
        'Loading status message displayed next to the spinner and passed to the spinner `aria-label`.',
    },
    className: {
      control: 'text',
      description: 'Additional CSS class for the loading container.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof DataTableLoading>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `DataTableLoading`. Customize `label` in the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          DataTableLoading — Tabular data loading indicator
        </Text>
        <Text variant="caption" tone="secondary">
          Used inside &lt;DataTable loading&gt; or standalone.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <DataTableLoading {...args} />
      </div>
    </div>
  ),
};

export const Label: Story = {
  name: 'label (Control: label)',
  args: {
    label: 'Synchronizing records with remote server...',
  },
  parameters: {
    controls: { include: ['label'] },
    docs: {
      description: {
        story:
          '`label` sets both the visible caption and the screen-reader accessible label. Only the `label` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          label (string) — Controls: [label]
        </Text>
        <Text variant="caption" tone="secondary">
          Edit label in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <DataTableLoading label={args.label} />
      </div>
    </div>
  ),
};
