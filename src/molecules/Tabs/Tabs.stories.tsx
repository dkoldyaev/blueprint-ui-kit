import { Badge, Icon, Text } from '../../atoms';
import { FileText, History, Shield } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { Tabs, type TabsProps } from './Tabs';
import layoutStyles from '../../stories/StoryLayout.module.css';

const SAMPLE_TAB_ITEMS = [
  {
    value: 'overview',
    label: 'Overview & Metadata',
    icon: <Icon icon={FileText} size="xs" />,
    accessory: (
      <Badge variant="counter" size="xs" tone="primary">
        14
      </Badge>
    ),
    content: (
      <Text as="p" variant="body">
        Extracted tags, runtime configuration parameters, and automated system summary.
      </Text>
    ),
  },
  {
    value: 'diagnostics',
    label: 'Diagnostics Report',
    icon: <Icon icon={Shield} size="xs" />,
    accessory: (
      <Badge variant="solid" size="xs" tone="success">
        92%
      </Badge>
    ),
    content: (
      <Text as="p" variant="body">
        Detailed verification report comparing active service specifications against target SLAs.
      </Text>
    ),
  },
  {
    value: 'history',
    label: 'Revision History',
    icon: <Icon icon={History} size="xs" />,
    align: 'right' as const,
    content: (
      <Text as="p" variant="body">
        Audit log of configuration revisions and deployment snapshots.
      </Text>
    ),
  },
];

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'An accessible `Tabs` navigation component built on `@radix-ui/react-tabs` with full arrow-key navigation, 32px Blueprint grid width snapping (`useBlueprintGrid`, `data-bp-snap-width`), and support for leading icons (`icon`), badge accessories (`accessory`), and tab alignment (`align: "left" | "right"`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    defaultValue: 'overview',
    ariaLabel: 'Document sections',
    items: SAMPLE_TAB_ITEMS,
  },
  argTypes: {
    value: {
      control: 'select',
      options: [undefined, 'overview', 'diagnostics', 'history'],
      description: 'Controlled active tab identifier.',
    },
    defaultValue: {
      control: 'select',
      options: ['overview', 'diagnostics', 'history'],
      description: 'Initial active tab identifier in uncontrolled mode.',
    },
    items: {
      control: 'object',
      description:
        'Array of `TabItem[]` tab configurations (`value`, `label`, `icon`, `accessory`, `disabled`, `content`, `align`).',
    },
    ariaLabel: {
      control: 'text',
      description: 'Accessible `aria-label` for the `role="tablist"` trigger container.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `Tabs`. Switch tabs by clicking, using keyboard arrow keys, or via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Tabs — Navigation tabs with 32px Blueprint grid snapping
        </Text>
        <Text variant="caption" tone="secondary">
          Each tab trigger width snaps cleanly to a multiple of the 32px grid unit.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Tabs {...args} />
      </div>
    </div>
  ),
};

export const ItemsWithIconsAndAccessories: Story = {
  name: 'items (Control: items)',
  args: {
    defaultValue: 'tab-1',
    items: [
      {
        value: 'tab-1',
        label: 'Active Tab',
        icon: <Icon icon={FileText} size="xs" />,
        accessory: (
          <Badge variant="counter" size="xs" tone="accent">
            8
          </Badge>
        ),
        content: (
          <Text variant="body-sm">First tab panel content with icon and counter badge.</Text>
        ),
      },
      {
        value: 'tab-2',
        label: 'Disabled Tab',
        disabled: true,
        content: <Text variant="body-sm">This panel is disabled.</Text>,
      },
      {
        value: 'tab-3',
        label: 'Right Aligned (align=right)',
        align: 'right',
        accessory: (
          <Badge variant="solid" size="xs" tone="success">
            OK
          </Badge>
        ),
        content: <Text variant="body-sm">Content of the tab aligned to the right edge.</Text>,
      },
    ],
  },
  parameters: {
    controls: { include: ['items'] },
    docs: {
      description: {
        story:
          'Each item in `items` supports `icon` (leading icon), `accessory` (trailing badge or counter), `disabled` (tab lock), and `align: "right"` (pushes the tab to the right edge of the tab bar). Only the `items` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          items (TabItem: icon, accessory, disabled, align) — Controls: [items]
        </Text>
        <Text variant="caption" tone="secondary">
          Demonstration of TabItem configuration options:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Tabs items={args.items} defaultValue="tab-1" />
      </div>
    </div>
  ),
};

function ControlledTabsStory(args: TabsProps): React.ReactElement {
  const [active, setActive] = useState(args.value ?? 'diagnostics');

  React.useEffect(() => {
    if (args.value !== undefined) {
      setActive(args.value);
    }
  }, [args.value]);

  return (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          value &amp; onValueChange (Controlled mode: {active}) — Controls: [value]
        </Text>
        <Text variant="caption" tone="secondary">
          The active tab is synchronized with external React state or the value control.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Tabs items={SAMPLE_TAB_ITEMS} value={active} onValueChange={setActive} />
      </div>
    </div>
  );
}

export const ValueAndOnValueChange: Story = {
  name: 'value & onValueChange (Control: value)',
  args: {
    value: 'diagnostics',
  },
  parameters: {
    controls: { include: ['value'] },
    docs: {
      description: {
        story:
          '`value` and `onValueChange` synchronize the active tab with a URL router or parent component state (such as inside `Modal.Header`). Only the `value` control is active.',
      },
    },
  },
  render: (args) => <ControlledTabsStory items={SAMPLE_TAB_ITEMS} value={args.value} />,
};
