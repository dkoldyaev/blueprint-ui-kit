import type { Meta, StoryObj } from '@storybook/react-vite';
import { CardFullLoading } from './Card';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../../atoms';

const meta: Meta<typeof CardFullLoading> = {
  title: 'Components/Card/CardFullLoading',
  component: CardFullLoading,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Loading skeleton component for a full-size card `CardFullLoading` (`Card.FullLoading`). Composes `<CardBody>`, `<CardFooter>`, and `<Skeleton>` atoms (`text`, `chip`, `rect`) with `aria-busy="true"` and height quantization on the 32px Blueprint grid.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    tone: 'accent',
    horizontal: false,
    snapToGrid: true,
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
      description: 'Semantic color tone of the card skeleton accent bar.',
    },
    horizontal: {
      control: 'boolean',
      description: 'Enables horizontal skeleton layout.',
    },
    snapToGrid: {
      control: 'boolean',
      description: 'Quantizes the skeleton body height in multiples of 32px (`--ui-grid-cell`).',
    },
  },
};

export default meta;
type Story = StoryObj<typeof CardFullLoading>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `CardFullLoading`. Configure `tone`, `horizontal`, and `snapToGrid` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          CardFullLoading — Animated full-card loading skeleton
        </Text>
        <Text variant="caption" tone="secondary">
          Mirrors the geometry of CardFull (header, tag chips, 3 description lines, and 32px
          footer).
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <CardFullLoading {...args} />
        </div>
      </div>
    </div>
  ),
};

export const Tone: Story = {
  name: 'tone (Control: tone)',
  args: {
    tone: 'success',
  },
  parameters: {
    controls: { include: ['tone'] },
    docs: {
      description: {
        story:
          '`tone` preserves column or status color coding while a card is loading. Only the `tone` control is active.',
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
          Switch tone in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <CardFullLoading tone={args.tone} />
        </div>
      </div>
    </div>
  ),
};

export const SnapToGridAndHorizontal: Story = {
  name: 'snapToGrid & horizontal (Controls: snapToGrid, horizontal)',
  args: {
    snapToGrid: true,
    horizontal: false,
  },
  parameters: {
    controls: { include: ['snapToGrid', 'horizontal'] },
    docs: {
      description: {
        story:
          '`snapToGrid` keeps the skeleton height aligned to a multiple of 32px, while `horizontal` toggles the container direction. Active controls: `snapToGrid` and `horizontal`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          snapToGrid &amp; horizontal — Controls: [snapToGrid, horizontal]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle snapToGrid and horizontal in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <CardFullLoading tone="info" snapToGrid={args.snapToGrid} horizontal={args.horizontal} />
        </div>
      </div>
    </div>
  ),
};
