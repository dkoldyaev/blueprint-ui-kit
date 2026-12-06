import { Button, Icon, Paragraph, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Section } from './Section';
import { Sparkles } from 'lucide-react';

const meta: Meta<typeof Section> = {
  title: 'Components/Section/Section',
  component: Section,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Semantic section container molecule `Section` for segmenting content inside modals, cards, and inspector panels on the 32px Blueprint Grid. Combines `<Section.Header>` and `<Section.Body>` with configurable dividers (`divider`), borders (`bordered`), and outer padding (`padding`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    as: 'section',
    divider: true,
    bordered: false,
  },
  argTypes: {
    as: {
      control: 'inline-radio',
      options: ['section', 'div', 'article'],
      description: 'Semantic HTML tag for the section container (`section`, `div`, `article`).',
    },
    padding: {
      control: 'select',
      options: [undefined, 'none', 'xs', 'sm', 'md', 'lg'],
      description: 'Inner padding of the entire section container.',
    },
    divider: {
      control: 'boolean',
      description:
        'Renders a bottom separator line (`--ui-border-subtle`) between adjacent sections.',
    },
    bordered: {
      control: 'boolean',
      description: 'Adds a closed 1px border outline around the entire section.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Section>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `Section`. Configure `as`, `padding`, `divider`, and `bordered` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Section — Semantic section container (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Used for grouping thematic blocks (Executive Summary, Tech Stack, Telemetry, Notes).
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Section {...args}>
          <Section.Header
            title="EXECUTIVE SUMMARY"
            icon={<Icon icon={Sparkles} size="sm" tone="success" />}
            accessory={
              <Button variant="secondary" size="sm">
                REFRESH
              </Button>
            }
          />
          <Section.Body padding="md" gap="sm">
            <Paragraph size="sm" spacing="none">
              Real-time cloud platform engineered for mission-critical distributed infrastructure.
            </Paragraph>
          </Section.Body>
        </Section>
      </div>
    </div>
  ),
};

export const PropDividerAndBordered: Story = {
  name: 'divider & bordered (Controls: divider, bordered)',
  args: {
    divider: true,
    bordered: true,
  },
  parameters: {
    controls: { include: ['divider', 'bordered'] },
    docs: {
      description: {
        story:
          'The `divider` prop adds a bottom separator line between stacked sections, while `bordered` draws a full perimeter border. Only `divider` and `bordered` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          divider &amp; bordered (boolean) — Controls: [divider, bordered]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle divider and bordered in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Section divider={args.divider} bordered={args.bordered} padding="md">
          <Section.Header title="SECTION WITH CONFIGURABLE BORDER" />
          <Section.Body padding="sm">
            <Text variant="body-sm">
              Section body with divider={String(args.divider)} and bordered={String(args.bordered)}.
            </Text>
          </Section.Body>
        </Section>
      </div>
    </div>
  ),
};

export const PropPaddingAndAs: Story = {
  name: 'padding & as (Controls: padding, as)',
  args: {
    as: 'article',
    padding: 'lg',
  },
  parameters: {
    controls: { include: ['padding', 'as'] },
    docs: {
      description: {
        story:
          'The `padding` prop sets the outer padding of the `Section` container (`none`, `xs`, `sm`, `md`, `lg`), while `as` selects the semantic HTML tag (`section`, `div`, `article`). Only `padding` and `as` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          padding &amp; as — Controls: [padding, as]
        </Text>
        <Text variant="caption" tone="secondary">
          Change padding and as in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Section as={args.as} padding={args.padding} bordered>
          <Text variant="body-sm">
            Container &lt;{args.as}&gt; with outer padding=&quot;{args.padding}&quot;.
          </Text>
        </Section>
      </div>
    </div>
  ),
};
