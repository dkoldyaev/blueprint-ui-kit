import { Badge, Paragraph, Text } from '../../atoms';
import { Card, CardBody, CardFooter, CardHeader } from './Card';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { TokenList } from '../../molecules';

const meta: Meta<typeof CardBody> = {
  title: 'Components/Card/CardBody',
  component: CardBody,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Card body subcomponent `CardBody` (`Card.Body`). Wraps the card content and, when `snapToGrid={true}`, automatically quantizes its outer height to a multiple of `GRID_CELL_PX` (32px) via `ResizeObserver` so that the following `<CardFooter>` always starts on a 32px Blueprint grid line.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    snapToGrid: true,
  },
  argTypes: {
    snapToGrid: {
      control: 'boolean',
      description:
        'When `true`, measures content height and rounds `CardBody` height up to the nearest multiple of 32px (`--bp-card-body-height`).',
    },
    contentClassName: {
      control: 'text',
      description: 'Additional CSS class for the inner content wrapper.',
    },
    className: {
      control: 'text',
      description: 'Additional CSS class for the outer `CardBody` container.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof CardBody>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `CardBody`. Toggle `snapToGrid` in the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          CardBody — Card body container with 32px height quantization
        </Text>
        <Text variant="caption" tone="secondary">
          Ensures the card footer always lands on a 32px grid step regardless of text length.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <Card tone="accent">
            <CardBody {...args}>
              <CardHeader overline="Observability" title="Metrics Aggregation Service" />
              <Paragraph size="sm" tone="secondary" spacing="none">
                Variable-length body text and tag chips inside CardBody, whose outer height
                automatically snaps to the 32px grid.
              </Paragraph>
              <TokenList>
                <Badge size="xs" variant="chip">
                  React 19
                </Badge>
                <Badge size="xs" variant="chip">
                  TypeScript
                </Badge>
              </TokenList>
            </CardBody>
            <CardFooter
              metaSlot={
                <Text variant="caption" tone="muted">
                  32px Aligned Footer
                </Text>
              }
            />
          </Card>
        </div>
      </div>
    </div>
  ),
};

export const SnapToGrid: Story = {
  name: 'snapToGrid (Control: snapToGrid)',
  args: {
    snapToGrid: true,
  },
  parameters: {
    controls: { include: ['snapToGrid'] },
    docs: {
      description: {
        story:
          '`snapToGrid` controls automatic calculation of the `--bp-card-body-height` CSS variable in multiples of 32px. Only the `snapToGrid` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          snapToGrid (boolean) — Controls: [snapToGrid]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle snapToGrid in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <Card tone="success">
            <CardBody snapToGrid={args.snapToGrid}>
              <Text variant="body-sm">
                snapToGrid={String(args.snapToGrid)}: card body height is synchronized with the 32px
                grid.
              </Text>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  ),
};
