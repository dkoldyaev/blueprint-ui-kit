import type { Meta, StoryObj } from '@storybook/react-vite';
import { FilterBarReset } from './FilterBarReset';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../../atoms';

const meta: Meta<typeof FilterBarReset> = {
  title: 'Showcases/FilterBar/FilterBarReset',
  component: FilterBarReset,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Filter reset button subcomponent `FilterBarReset` (`FilterBar.Reset`). Composes `<Button variant="ghost" size="sm" tone="danger">` and the `RotateCcw` icon from `lucide-react`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    label: 'Reset filters',
    disabled: false,
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'Text label of the filter reset button.',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the reset button.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof FilterBarReset>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `FilterBarReset`. Configure `label` and `disabled` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          FilterBarReset — Active filter reset button (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Rendered inside &lt;FilterBar&gt; or standalone in custom filter toolbars.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <FilterBarReset {...args} onReset={() => undefined} />
        </div>
      </div>
    </div>
  ),
};

export const PropLabel: Story = {
  name: 'label (Control: label)',
  args: {
    label: 'Clear (3)',
  },
  parameters: {
    controls: { include: ['label'] },
    docs: {
      description: {
        story: 'The `label` prop sets the button caption. Only `label` is exposed in Controls.',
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
        <div>
          <FilterBarReset label={args.label} onReset={() => undefined} />
        </div>
      </div>
    </div>
  ),
};

export const PropDisabled: Story = {
  name: 'disabled (Control: disabled)',
  args: {
    disabled: true,
  },
  parameters: {
    controls: { include: ['disabled'] },
    docs: {
      description: {
        story:
          'The `disabled` prop locks the reset button. Only `disabled` is exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          disabled (boolean) — Controls: [disabled]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle disabled in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <FilterBarReset
            label="Reset filters"
            disabled={args.disabled}
            onReset={() => undefined}
          />
        </div>
      </div>
    </div>
  ),
};
