import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion } from './Accordion';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../../atoms';

const SAMPLE_ITEMS = [
  {
    id: 'item-1',
    title: '6+ years of production experience with React and TypeScript',
    actionLabel: 'Details',
    content:
      '8 years of designing enterprise web applications with React, Redux, Zustand, Radix UI, and Storybook. Authoring standalone UI libraries.',
  },
  {
    id: 'item-2',
    title: 'Architecting design systems and component libraries from scratch',
    actionLabel: 'Details',
    content:
      'Designed the Blueprint Design System architecture with canonical CSS custom properties, dark/light theme parity, and static token linting.',
  },
  {
    id: 'item-3',
    title: 'Core Web Vitals and rendering performance optimization',
    actionLabel: 'Details',
    content:
      'Improved dashboard LCP from 3.8s to 1.1s using virtualized data tables and strict CSS cascade layers.',
  },
] as const;

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Molecule `Accordion` — expandable section list quantized to the 32px Blueprint Grid (`useBlueprintGrid`). Supports both declarative `items` array rendering and compound composition via `<Accordion.Item>` children. Expansion state (`expandedIds` / `defaultExpandedIds`) is managed via `useControllableState`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    items: SAMPLE_ITEMS,
    defaultExpandedIds: ['item-1'],
    defaultActionLabel: 'Details',
    bullet: true,
    multiple: true,
  },
  argTypes: {
    items: {
      control: 'object',
      description:
        'Array of `AccordionItem` objects (`id`, `title`, `content`, `actionLabel`, `bullet`, `disabled`, `defaultExpanded`).',
    },
    defaultExpandedIds: {
      control: 'object',
      description: 'Array of item `id`s expanded initially in uncontrolled mode.',
    },
    expandedIds: {
      control: 'object',
      description: 'Controlled array of currently expanded item `id`s.',
    },
    defaultActionLabel: {
      control: 'text',
      description:
        'Default right-side toggle hint text for items without an individual `actionLabel`.',
    },
    bullet: {
      control: 'boolean',
      description: 'Displays a leading bullet marker (`•`) before each item title by default.',
    },
    multiple: {
      control: 'boolean',
      description:
        'When `true`, allows multiple items to remain open simultaneously. When `false`, opening a new item collapses the previous one.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `Accordion`. Configure `bullet`, `multiple`, `defaultActionLabel`, and `items` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Accordion — Expandable section list on the 32px grid (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Click rows to expand or collapse content, or adjust parameters in Controls.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Accordion {...args} />
      </div>
    </div>
  ),
};

export const PropItems: Story = {
  name: 'items (Control: items)',
  args: {
    items: SAMPLE_ITEMS,
  },
  parameters: {
    controls: { include: ['items'] },
    docs: {
      description: {
        story:
          'The `items` prop accepts an array of `AccordionItem` configurations for automatic rendering without manually writing `<Accordion.Item>`. Only `items` is exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          items (readonly AccordionItem[]) — Controls: [items]
        </Text>
        <Text variant="caption" tone="secondary">
          Edit the items JSON array in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Accordion items={args.items} defaultExpandedIds={['item-1']} />
      </div>
    </div>
  ),
};

export const PropMultiple: Story = {
  name: 'multiple (Control: multiple)',
  args: {
    multiple: false,
  },
  parameters: {
    controls: { include: ['multiple'] },
    docs: {
      description: {
        story:
          'The `multiple` prop controls expansion mode: when `multiple={false}`, only one item can be open at a time; when `multiple={true}`, any number of items can be open. Only `multiple` is exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          multiple (boolean) — Controls: [multiple]
        </Text>
        <Text variant="caption" tone="secondary">
          Click a second item while multiple=false (the first item collapses automatically):
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Accordion items={SAMPLE_ITEMS} defaultExpandedIds={['item-1']} multiple={args.multiple} />
      </div>
    </div>
  ),
};

export const PropBulletAndDefaultActionLabel: Story = {
  name: 'bullet & defaultActionLabel (Controls: bullet, defaultActionLabel)',
  args: {
    bullet: false,
    defaultActionLabel: 'Expand',
  },
  parameters: {
    controls: { include: ['bullet', 'defaultActionLabel'] },
    docs: {
      description: {
        story:
          'The `bullet` prop toggles the leading `•` marker, while `defaultActionLabel` defines the hint text next to the chevron. Only `bullet` and `defaultActionLabel` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          bullet &amp; defaultActionLabel — Controls: [bullet, defaultActionLabel]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle bullet and edit defaultActionLabel in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Accordion
          bullet={args.bullet}
          defaultActionLabel={args.defaultActionLabel}
          items={[
            {
              id: 'b1',
              title: 'Item without individual actionLabel (uses defaultActionLabel)',
              content: 'Expandable content of the first accordion item.',
            },
            {
              id: 'b2',
              title: 'Second item demonstrating bullet marker configuration',
              content: 'Expandable content of the second accordion item.',
            },
          ]}
        />
      </div>
    </div>
  ),
};

export const PropDefaultExpandedIds: Story = {
  name: 'defaultExpandedIds & expandedIds (Controls: defaultExpandedIds, expandedIds)',
  args: {
    defaultExpandedIds: ['item-1', 'item-2'],
  },
  parameters: {
    controls: { include: ['defaultExpandedIds', 'expandedIds'] },
    docs: {
      description: {
        story:
          'The `defaultExpandedIds` prop specifies initially open items by `id`, while `expandedIds` enables full external control. Only `defaultExpandedIds` and `expandedIds` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          defaultExpandedIds &amp; expandedIds — Controls: [defaultExpandedIds, expandedIds]
        </Text>
        <Text variant="caption" tone="secondary">
          Sections item-1 and item-2 are expanded by default:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Accordion
          items={SAMPLE_ITEMS}
          defaultExpandedIds={args.defaultExpandedIds}
          expandedIds={args.expandedIds}
        />
      </div>
    </div>
  ),
};
