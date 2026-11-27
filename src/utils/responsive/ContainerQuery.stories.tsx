import { Badge, Button, Text } from '../../atoms';
import { ContainerQuery, type ContainerQueryProps } from './ContainerQuery';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useRef } from 'react';
import layoutStyles from '../../stories/StoryLayout.module.css';

const meta: Meta<typeof ContainerQuery> = {
  title: 'Utils/Responsive/ContainerQuery',
  component: ContainerQuery,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Pure CSS Container Queries component `ContainerQuery`. Applies `container-type` (defaults to `inline-size`) and `container-name` to the target DOM node referenced by `containerRef` and coordinates child `<ContainerQuery.Slot min={...} max={...}>` slots.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    containerType: 'inline-size',
    containerName: 'demo-card-container',
  },
  argTypes: {
    containerType: {
      control: 'inline-radio',
      options: ['inline-size', 'size', 'normal'],
      description: 'CSS `container-type` property value applied to `containerRef.current`.',
    },
    containerName: {
      control: 'text',
      description: 'Optional `container-name` identifier for named `@container` queries.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ContainerQuery>;

function InteractiveContainerQueryDemo(
  args: Omit<ContainerQueryProps, 'containerRef' | 'children'>,
): React.ReactElement {
  const boxRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          ContainerQuery — Parent container width responsiveness
        </Text>
        <Text variant="caption" tone="secondary">
          Drag the bottom-right resize handle of the container below to change its width (&lt;400px, 400..699px, &gt;=700px):
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div ref={boxRef} className={layoutStyles.resizableBox}>
          <ContainerQuery
            containerRef={boxRef}
            containerType={args.containerType}
            containerName={args.containerName}
          >
            <ContainerQuery.Slot max={399} containerName={args.containerName}>
              <div className={layoutStyles.cqStack}>
                <Badge tone="danger">Narrow Container (&lt; 400px)</Badge>
                <Button size="sm" fullWidth>
                  Compact Action
                </Button>
              </div>
            </ContainerQuery.Slot>

            <ContainerQuery.Slot min={400} max={699} containerName={args.containerName}>
              <div className={layoutStyles.row}>
                <Badge tone="warning">Medium Container (400px – 699px)</Badge>
                <Button size="sm" variant="secondary">
                  Medium Action
                </Button>
              </div>
            </ContainerQuery.Slot>

            <ContainerQuery.Slot min={700} containerName={args.containerName}>
              <div className={layoutStyles.row}>
                <Badge tone="success">Wide Container (&gt;= 700px)</Badge>
                <Button size="sm" variant="primary">
                  Primary Action
                </Button>
                <Button size="sm" variant="secondary">
                  Secondary Action
                </Button>
              </div>
            </ContainerQuery.Slot>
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
          'Interactive demonstration of `ContainerQuery`. Resize the box with your pointer and configure `containerType` and `containerName` in the Controls panel.',
      },
    },
  },
  render: (args) => <InteractiveContainerQueryDemo {...args} />,
};

export const ContainerType: Story = {
  name: 'containerType (Control: containerType)',
  args: {
    containerType: 'inline-size',
  },
  parameters: {
    controls: { include: ['containerType'] },
    docs: {
      description: {
        story:
          '`containerType` sets the CSS container tracking mode (`inline-size`, `size`, `normal`). Only the `containerType` control is active.',
      },
    },
  },
  render: (args) => (
    <InteractiveContainerQueryDemo
      containerType={args.containerType}
      containerName="demo-card-container"
    />
  ),
};

export const ContainerName: Story = {
  name: 'containerName (Control: containerName)',
  args: {
    containerName: 'custom-named-container',
  },
  parameters: {
    controls: { include: ['containerName'] },
    docs: {
      description: {
        story:
          '`containerName` scopes `@container` queries for nested containers. Only the `containerName` control is active.',
      },
    },
  },
  render: (args) => (
    <InteractiveContainerQueryDemo
      containerType="inline-size"
      containerName={args.containerName}
    />
  ),
};
