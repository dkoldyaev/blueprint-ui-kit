import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Radio } from './Radio';
import { Text } from '../Text';

const meta: Meta<typeof Radio> = {
  title: 'Components/Radio',
  component: Radio,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Atomic single-choice control `Radio` (`<input type="radio">`) aligned to the 32px Blueprint Grid. Radios sharing one `name` form a group where only one option is checked. When `label` is provided, it wraps the control in an accessible `<label>` and renders the text via `<Text>`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    label: 'Weekly digest',
    disabled: false,
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'Text label rendered next to the radio inside the wrapping `<label>`.',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the radio and mutes the label.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Radio>;

export const Group: Story = {
  name: 'Group (All Controls)',
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Radio — one option of a group sharing `name`
        </Text>
        <Text variant="caption" tone="secondary">
          Pick one option; the Controls panel edits the first one.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Radio {...args} name="story-frequency" defaultChecked />
        <Radio name="story-frequency" label="Daily digest" disabled={args.disabled} />
        <Radio name="story-frequency" label="Never" disabled={args.disabled} />
      </div>
    </div>
  ),
};
