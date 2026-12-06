import { Badge, Paragraph, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { ModalBody } from './ModalBody';

const meta: Meta<typeof ModalBody> = {
  title: 'Components/Modal/ModalBody',
  component: ModalBody,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Scrollable main content container `ModalBody` (`Modal.Body`). Supports tokenized `padding` (`none`, `sm`, `md`, `lg`), vertical section `gap` (`none`, `sm`, `md`, `lg`), `scrollable` overflow control, and automatic 32px Blueprint grid scroll snapping via `snapScroll` (`useGridScroll`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    padding: 'md',
    gap: 'sm',
    scrollable: true,
    snapScroll: true,
  },
  argTypes: {
    padding: {
      control: 'inline-radio',
      options: ['none', 'sm', 'md', 'lg'],
      description: 'Internal padding of the modal body.',
    },
    gap: {
      control: 'inline-radio',
      options: ['none', 'sm', 'md', 'lg'],
      description: 'Vertical spacing (`gap`) between child sections inside `ModalBody`.',
    },
    scrollable: {
      control: 'boolean',
      description:
        'Enables vertical scrolling (`overflow-y: auto`) and sets `data-bp-scroller="true"`.',
    },
    snapScroll: {
      control: 'boolean',
      description:
        'When `scrollable={true}`, smoothly snaps the scroll offset to the nearest 32px grid step.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ModalBody>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `ModalBody`. Configure `padding`, `gap`, `scrollable`, and `snapScroll` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          ModalBody — Modal body container with 32px snap scrolling
        </Text>
        <Text variant="caption" tone="secondary">
          Provides consistent padding and vertical rhythm across dialog sections.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <ModalBody {...args}>
            <Paragraph size="sm" spacing="none">
              First content block inside ModalBody (padding=&quot;{args.padding}&quot;, gap=&quot;
              {args.gap}&quot;).
            </Paragraph>
            <Paragraph size="sm" tone="secondary" spacing="none">
              Second content block demonstrating the vertical spacing between child elements.
            </Paragraph>
            <div>
              <Badge tone="accent" size="sm">
                Third child node
              </Badge>
            </div>
          </ModalBody>
        </div>
      </div>
    </div>
  ),
};

export const PaddingAndGap: Story = {
  name: 'padding & gap (Controls: padding, gap)',
  args: {
    padding: 'lg',
    gap: 'md',
  },
  parameters: {
    controls: { include: ['padding', 'gap'] },
    docs: {
      description: {
        story:
          '`padding` (`none`, `sm`, `md`, `lg`) sets the outer content padding, while `gap` sets the distance between child blocks. Active controls: `padding` and `gap`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          padding &amp; gap — Controls: [padding, gap]
        </Text>
        <Text variant="caption" tone="secondary">
          Switch padding and gap in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <ModalBody padding={args.padding} gap={args.gap}>
            <div className={layoutStyles.box}>Section 1</div>
            <div className={layoutStyles.box}>Section 2</div>
          </ModalBody>
        </div>
      </div>
    </div>
  ),
};

export const ScrollableAndSnapScroll: Story = {
  name: 'scrollable & snapScroll (Controls: scrollable, snapScroll)',
  args: {
    scrollable: true,
    snapScroll: true,
  },
  parameters: {
    controls: { include: ['scrollable', 'snapScroll'] },
    docs: {
      description: {
        story:
          '`scrollable` activates the vertical scroll container, while `snapScroll` attaches the `useGridScroll()` hook to align `scrollTop` to multiples of 32px. Active controls: `scrollable` and `snapScroll`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          scrollable &amp; snapScroll — Controls: [scrollable, snapScroll]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle scrollable and snapScroll in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <ModalBody
            padding="sm"
            gap="sm"
            scrollable={args.scrollable}
            snapScroll={args.snapScroll}
          >
            <Text variant="mono" size="xs">
              scrollable={String(args.scrollable)} | snapScroll={String(args.snapScroll)}
            </Text>
          </ModalBody>
        </div>
      </div>
    </div>
  ),
};
