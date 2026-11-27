import type { Meta, StoryObj } from '@storybook/react-vite';
import { CardCollapsedLoading } from './Card';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../../atoms';

const meta: Meta<typeof CardCollapsedLoading> = {
  title: 'Components/Card/CardCollapsedLoading',
  component: CardCollapsedLoading,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Loading skeleton component for a compact single-line card `CardCollapsedLoading` (`Card.CollapsedLoading`) with a strict 32px height (1 Blueprint grid unit). Composes text and chip `<Skeleton>` elements with `aria-busy="true"`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    tone: 'success',
  },
  argTypes: {
    tone: {
      control: 'select',
      options: [
        'neutral',
        'primary',
        'secondary',
        'muted',
        'accent',
        'success',
        'warning',
        'danger',
        'info',
      ],
      description: 'Semantic color tone of the compact skeleton accent bar.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof CardCollapsedLoading>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `CardCollapsedLoading`. Configure `tone` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          CardCollapsedLoading — Compact 32px loading skeleton
        </Text>
        <Text variant="caption" tone="secondary">
          1-grid-unit (32px) placeholder for collapsed card lists.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <CardCollapsedLoading {...args} />
        </div>
      </div>
    </div>
  ),
};

export const Tone: Story = {
  name: 'tone (Control: tone)',
  args: {
    tone: 'warning',
  },
  parameters: {
    controls: { include: ['tone'] },
    docs: {
      description: {
        story:
          '`tone` sets the color of the skeleton accent bar (`success`, `warning`, `danger`, `accent`, `info`). Only the `tone` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone — Controls: [tone]
        </Text>
        <Text variant="caption" tone="secondary">
          Change tone in the Controls panel or compare the skeleton stack below:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.stackSm}>
          <div className={layoutStyles.narrowBox}>
            <CardCollapsedLoading tone={args.tone} />
          </div>
          <div className={layoutStyles.narrowBox}>
            <CardCollapsedLoading tone="success" />
          </div>
          <div className={layoutStyles.narrowBox}>
            <CardCollapsedLoading tone="danger" />
          </div>
        </div>
      </div>
    </div>
  ),
};
