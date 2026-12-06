import { ColorPicker, type ColorPickerProps, DEFAULT_PALETTE_OPTIONS } from './ColorPicker';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useEffect, useState } from 'react';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../../atoms';

const meta: Meta<typeof ColorPicker> = {
  title: 'Components/ColorPicker',
  component: ColorPicker,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Accessible color selection molecule `ColorPicker` (`role="radiogroup"`) with arrow-key navigation (`useKeyboardNavigation`), predefined semantic options (`options` / `presets`), and custom hex color picking via a native color input.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    value: 'emerald',
    options: DEFAULT_PALETTE_OPTIONS,
    disabled: false,
    ariaLabel: 'Board column accent palette',
  },
  argTypes: {
    value: {
      control: 'select',
      options: [
        'blue',
        'purple',
        'emerald',
        'amber',
        'rose',
        'cyan',
        'indigo',
        '#2563eb',
        '#059669',
      ],
      description: 'Currently selected color identifier or HEX code.',
    },
    options: {
      control: 'object',
      description: 'Array of `ColorOption` objects (`id`, `label`, `tone`, `hex`).',
    },
    presets: {
      control: 'object',
      description: 'Simplified array of color identifiers or HEX strings.',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables color selection across all palette buttons.',
    },
    ariaLabel: {
      control: 'text',
      description: 'Accessible `aria-label` for the `role="radiogroup"` container.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ColorPicker>;

function ControlledColorPicker(args: ColorPickerProps): React.ReactElement {
  const [selectedColor, setSelectedColor] = useState(args.value);

  useEffect(() => {
    setSelectedColor(args.value);
  }, [args.value]);

  return (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          ColorPicker — Accent color palette selector (selected: {selectedColor})
        </Text>
        <Text variant="caption" tone="secondary">
          Composes &lt;Button&gt; and &lt;StatusDot&gt; with ArrowLeft / ArrowRight keyboard
          navigation.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ColorPicker {...args} value={selectedColor} onChange={setSelectedColor} />
      </div>
    </div>
  );
}

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `ColorPicker`. Click any swatch or configure props in Controls.',
      },
    },
  },
  render: (args) => <ControlledColorPicker {...args} />,
};

export const PropValueAndOptions: Story = {
  name: 'value & options (Controls: value, options)',
  args: {
    value: 'emerald',
    options: [
      { id: 'blue', label: 'Primary Blue', tone: 'primary', hex: '#2563eb' },
      { id: 'emerald', label: 'Success Mint', tone: 'success', hex: '#059669' },
      { id: 'amber', label: 'Warning Amber', tone: 'warning', hex: '#d97706' },
      { id: 'rose', label: 'Danger Rose', tone: 'danger', hex: '#e11d48' },
    ],
  },
  parameters: {
    controls: { include: ['value', 'options'] },
    docs: {
      description: {
        story:
          'The `options` prop defines a custom list of color swatches with labels and semantic tones, while `value` specifies the active swatch. Only `value` and `options` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <ControlledColorPicker value={args.value} options={args.options} onChange={() => undefined} />
  ),
};

export const PropPresets: Story = {
  name: 'presets (Controls: presets, value)',
  args: {
    value: 'cyan',
    options: undefined,
    presets: ['blue', 'cyan', 'emerald', 'amber', 'rose'],
  },
  parameters: {
    controls: { include: ['presets', 'value'] },
    docs: {
      description: {
        story:
          'The `presets` prop accepts a compact array of color identifiers or hex strings (`["blue", "cyan", "emerald"]`) instead of full `ColorOption` objects. Only `presets` and `value` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <ControlledColorPicker value={args.value} presets={args.presets} onChange={() => undefined} />
  ),
};

export const PropDisabled: Story = {
  name: 'disabled (Control: disabled)',
  args: {
    value: 'purple',
    disabled: true,
  },
  parameters: {
    controls: { include: ['disabled'] },
    docs: {
      description: {
        story: 'The `disabled` prop locks color selection. Only `disabled` is exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <ControlledColorPicker value="purple" disabled={args.disabled} onChange={() => undefined} />
  ),
};
