import { Badge, Paragraph, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Section, SectionBody } from './Section';
import layoutStyles from '../../stories/StoryLayout.module.css';

const meta: Meta<typeof SectionBody> = {
  title: 'Components/Section/SectionBody',
  component: SectionBody,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Section body subcomponent `SectionBody` (`Section.Body`). Provides standardized inner padding (`padding`, `paddingX`, `paddingY`) and vertical spacing between child blocks (`gap`) beneath `<SectionHeader>` on the Blueprint Grid.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    padding: 'md',
    gap: 'sm',
  },
  argTypes: {
    padding: {
      control: 'inline-radio',
      options: ['none', 'xs', 'sm', 'md', 'lg'],
      description: 'Base inner padding on all sides (`none`, `xs`, `sm`, `md`, `lg`).',
    },
    paddingX: {
      control: 'select',
      options: [undefined, 'none', 'xs', 'sm', 'md', 'lg'],
      description: 'Horizontal padding override (left and right).',
    },
    paddingY: {
      control: 'select',
      options: [undefined, 'none', 'xs', 'sm', 'md', 'lg'],
      description: 'Vertical padding override (top and bottom).',
    },
    gap: {
      control: 'inline-radio',
      options: ['none', 'xs', 'sm', 'md', 'lg'],
      description: 'Spacing (`gap`) between child elements inside `SectionBody`.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof SectionBody>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `SectionBody`. Configure `padding`, `paddingX`, `paddingY`, and `gap` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          SectionBody — Section content container (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Controls inner padding and spacing between child elements inside &lt;Section&gt;.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Section bordered>
          <Section.Header title="DEMO SECTION HEADER" divider />
          <SectionBody {...args}>
            <Paragraph size="sm" spacing="none">
              First content block inside SectionBody.
            </Paragraph>
            <Paragraph size="sm" spacing="none" tone="secondary">
              Second content block demonstrating vertical gap=&quot;{args.gap}&quot;.
            </Paragraph>
          </SectionBody>
        </Section>
      </div>
    </div>
  ),
};

export const PropPaddingAndOverrides: Story = {
  name: 'padding, paddingX & paddingY (Controls: padding, paddingX, paddingY)',
  args: {
    padding: 'md',
    paddingX: 'lg',
    paddingY: 'xs',
  },
  parameters: {
    controls: { include: ['padding', 'paddingX', 'paddingY'] },
    docs: {
      description: {
        story:
          'The `padding` prop sets uniform padding, while `paddingX` and `paddingY` independently override horizontal and vertical padding. Only `padding`, `paddingX`, and `paddingY` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          padding, paddingX &amp; paddingY — Controls: [padding, paddingX, paddingY]
        </Text>
        <Text variant="caption" tone="secondary">
          Adjust padding, paddingX, and paddingY in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Section bordered>
          <Section.Header title="SECTIONBODY PADDING CONFIGURATION" divider />
          <SectionBody padding={args.padding} paddingX={args.paddingX} paddingY={args.paddingY}>
            <Text variant="body-sm">
              padding=&quot;{args.padding}&quot; | paddingX=&quot;{args.paddingX ?? 'auto'}&quot; |
              paddingY=&quot;{args.paddingY ?? 'auto'}&quot;
            </Text>
          </SectionBody>
        </Section>
      </div>
    </div>
  ),
};

export const PropGap: Story = {
  name: 'gap (Control: gap)',
  args: {
    gap: 'md',
  },
  parameters: {
    controls: { include: ['gap'] },
    docs: {
      description: {
        story:
          'The `gap` prop sets the spacing between child elements (`none`, `xs`, `sm`, `md`, `lg`). Only `gap` is exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          gap (&quot;none&quot; | &quot;xs&quot; | &quot;sm&quot; | &quot;md&quot; | &quot;lg&quot;)
          — Controls: [gap]
        </Text>
        <Text variant="caption" tone="secondary">
          Switch gap in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Section bordered>
          <SectionBody padding="md" gap={args.gap}>
            <div>
              <Badge tone="primary">Element 1</Badge>
            </div>
            <div>
              <Badge tone="success">Element 2 (gap=&quot;{args.gap}&quot;)</Badge>
            </div>
            <div>
              <Badge tone="accent">Element 3</Badge>
            </div>
          </SectionBody>
        </Section>
      </div>
    </div>
  ),
};
