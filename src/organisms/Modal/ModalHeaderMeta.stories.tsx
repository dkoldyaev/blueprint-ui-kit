import { Activity, Ban, Globe, Server } from 'lucide-react';
import { Badge, Icon, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { ModalHeaderMeta } from './ModalHeader';

const meta: Meta<typeof ModalHeaderMeta> = {
  title: 'Components/Modal/ModalHeaderMeta',
  component: ModalHeaderMeta,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Metadata row subcomponent `ModalHeaderMeta` (`Modal.Header.Meta`) for displaying region, topology, metric, and status badges inside `<ModalHeader meta={...}>`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional CSS class for the metadata row container.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ModalHeaderMeta>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `ModalHeaderMeta`. Renders a horizontal wrapping row of badges and metadata indicators.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          ModalHeaderMeta — Metadata container inside the modal header
        </Text>
        <Text variant="caption" tone="secondary">
          Used inside the meta slot of &lt;Modal.Header&gt;.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ModalHeaderMeta {...args}>
          <Text variant="caption" tone="secondary" startIcon={<Icon icon={Server} size="xs" />}>
            eu-west-1
          </Text>
          <Badge variant="outline" size="xs" tone="accent" icon={<Icon icon={Globe} size="xs" />}>
            Multi-AZ
          </Badge>
          <Text
            variant="mono"
            tone="success"
            weight="semibold"
            startIcon={<Icon icon={Activity} size="xs" />}
          >
            14ms p95 latency
          </Text>
          <Badge variant="outline" size="xs" tone="danger" icon={<Icon icon={Ban} size="xs" />}>
            Read-Only Mode
          </Badge>
        </ModalHeaderMeta>
      </div>
    </div>
  ),
};

export const ClassNameAndChildren: Story = {
  name: 'className & children (Control: className)',
  args: {
    className: '',
  },
  parameters: {
    controls: { include: ['className'] },
    docs: {
      description: {
        story:
          '`children` accepts any combination of `<Badge>`, `<Text>`, and `<StatusDot>` atoms. Only the `className` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          children &amp; className — Controls: [className]
        </Text>
        <Text variant="caption" tone="secondary">
          Sample metadata row inside ModalHeaderMeta:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ModalHeaderMeta className={args.className}>
          <Badge tone="info" size="xs">
            ID: NODE-4091
          </Badge>
          <Badge tone="success" size="xs">
            Health: 94%
          </Badge>
        </ModalHeaderMeta>
      </div>
    </div>
  ),
};
