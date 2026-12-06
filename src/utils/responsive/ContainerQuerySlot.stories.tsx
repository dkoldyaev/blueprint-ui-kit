import { Badge, Text } from '../../atoms';
import { ContainerQuery, ContainerQuerySlot, type ContainerQuerySlotProps } from './ContainerQuery';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useRef } from 'react';
import layoutStyles from '../../stories/StoryLayout.module.css';

const meta: Meta<typeof ContainerQuerySlot> = {
  title: 'Utils/Responsive/ContainerQuerySlot',
  component: ContainerQuerySlot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Conditional slot subcomponent `ContainerQuerySlot` (`ContainerQuery.Slot`). Generates an isolated `@container (min-width: ...px) and (max-width: ...px)` CSS rule to display child content only when the parent container width falls within `[min, max]`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    min: 300,
    max: 900,
    containerName: undefined,
  },
  argTypes: {
    min: {
      control: { type: 'number', min: 100, max: 1200, step: 50 },
      description: 'Minimum container width in pixels (`min-width`) at which the slot is visible.',
    },
    max: {
      control: { type: 'number', min: 200, max: 1400, step: 50 },
      description: 'Maximum container width in pixels (`max-width`) at which the slot is visible.',
    },
    containerName: {
      control: 'text',
      description: 'Optional target container name (`@container <name>`).',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ContainerQuerySlot>;

function InteractiveSlotDemo(args: ContainerQuerySlotProps): React.ReactElement {
  const containerRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          ContainerQuerySlot — Container width range slot (min={args.min ?? 'none'}, max=
          {args.max ?? 'none'})
        </Text>
        <Text variant="caption" tone="secondary">
          Drag the right edge of the box or adjust the min / max thresholds in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div ref={containerRef} className={layoutStyles.resizableBox}>
          <ContainerQuery containerRef={containerRef} containerName={args.containerName}>
            <ContainerQuerySlot {...args}>
              <Badge tone="success" size="md">
                Slot active! Container width is between {args.min ?? 0}px and {args.max ?? '∞'}px
              </Badge>
            </ContainerQuerySlot>
          </ContainerQuery>
        </div>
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
          'Interactive demonstration of `ContainerQuerySlot`. Configure `min`, `max`, and `containerName` via the Controls panel.',
      },
    },
  },
  render: (args) => <InteractiveSlotDemo {...args} />,
};

export const MinAndMax: Story = {
  name: 'min & max (Controls: min, max)',
  args: {
    min: 350,
    max: 650,
  },
  parameters: {
    controls: { include: ['min', 'max'] },
    docs: {
      description: {
        story:
          '`min` and `max` form the `(min-width: Xpx) and (max-width: Ypx)` CSS condition. When the container width falls outside these bounds, the slot hides via `display: none`. Active controls: `min` and `max`.',
      },
    },
  },
  render: (args) => (
    <InteractiveSlotDemo min={args.min} max={args.max}>
      {null}
    </InteractiveSlotDemo>
  ),
};
