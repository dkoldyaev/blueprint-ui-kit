import { Badge, Button, Icon, Paragraph, Text } from '../../atoms';
import { FileText, Info, Settings, SlidersHorizontal } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { CollapsibleSection } from './CollapsibleSection';
import layoutStyles from '../../stories/StoryLayout.module.css';

const ICON_MAP = {
  none: undefined,
  Info: <Icon icon={Info} size="sm" tone="info" />,
  FileText: <Icon icon={FileText} size="sm" tone="accent" />,
  SlidersHorizontal: <Icon icon={SlidersHorizontal} size="sm" tone="secondary" />,
} as const;

const BADGE_MAP = {
  none: undefined,
  ReadyBadge: (
    <Badge size="xs" tone="success">
      Ready
    </Badge>
  ),
  CountBadge: (
    <Badge variant="counter" size="xs" tone="accent">
      4
    </Badge>
  ),
} as const;

const ACCESSORY_MAP = {
  none: undefined,
  SettingsButton: (
    <Button size="icon-sm" variant="secondary" aria-label="Settings">
      <Icon icon={Settings} size="xs" />
    </Button>
  ),
  CopyButton: (
    <Button size="sm" variant="secondary">
      Copy
    </Button>
  ),
} as const;

const meta: Meta<typeof CollapsibleSection> = {
  title: 'Components/CollapsibleSection',
  component: CollapsibleSection,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Molecule `CollapsibleSection` — expandable section container on the 32px Blueprint Grid. Composes `<SectionHeader collapsible>` and a collapsible content region managed via `useControllableState` (`open` / `defaultOpen` / `onOpenChange`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    title: 'RAW SPECIFICATION PAYLOAD',
    icon: <Icon icon={FileText} size="sm" tone="accent" />,
    defaultOpen: true,
    expandLabel: 'Expand',
    collapseLabel: 'Collapse',
    children: (
      <Paragraph size="sm" spacing="none">
        Background ingestion worker is active. Full specification payload and metadata are stored in
        the local database and ready for automated indexing.
      </Paragraph>
    ),
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Section heading forwarded to `<SectionHeader>`.',
    },
    icon: {
      control: 'select',
      options: Object.keys(ICON_MAP),
      mapping: ICON_MAP,
      description: 'Leading icon before the section title (`<Icon />`).',
    },
    badge: {
      control: 'select',
      options: Object.keys(BADGE_MAP),
      mapping: BADGE_MAP,
      description: 'Optional badge or counter rendered next to the title.',
    },
    accessory: {
      control: 'select',
      options: Object.keys(ACCESSORY_MAP),
      mapping: ACCESSORY_MAP,
      description: 'Slot for action buttons on the right side of the section header.',
    },
    defaultOpen: {
      control: 'boolean',
      description: 'Initial expanded state in uncontrolled mode.',
    },
    open: {
      control: 'boolean',
      description: 'Controlled expanded state.',
    },
    expandLabel: {
      control: 'text',
      description: 'Hint text displayed next to the chevron when collapsed.',
    },
    collapseLabel: {
      control: 'text',
      description: 'Hint text displayed next to the chevron when expanded.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof CollapsibleSection>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `CollapsibleSection`. Click the section header to expand or collapse, or configure props in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          CollapsibleSection — Collapsible section with SectionHeader (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Used for long documents, diagnostic logs, and advanced configuration panels.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <CollapsibleSection {...args} />
      </div>
    </div>
  ),
};

export const PropTitleAndIcon: Story = {
  name: 'title & icon (Controls: title, icon)',
  args: {
    title: 'WORKER SYSTEM DIAGNOSTICS',
    icon: <Icon icon={Info} size="sm" tone="info" />,
  },
  parameters: {
    controls: { include: ['title', 'icon'] },
    docs: {
      description: {
        story:
          'The `title` and `icon` props form the left side of the section header. Only `title` and `icon` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          title &amp; icon — Controls: [title, icon]
        </Text>
        <Text variant="caption" tone="secondary">
          Configure the heading text and leading icon in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <CollapsibleSection title={args.title} icon={args.icon} defaultOpen>
          <Paragraph size="sm" spacing="none">
            Expandable section body content.
          </Paragraph>
        </CollapsibleSection>
      </div>
    </div>
  ),
};

export const PropBadgeAndAccessory: Story = {
  name: 'badge & accessory (Controls: badge, accessory)',
  args: {
    badge: (
      <Badge size="xs" tone="success">
        Active
      </Badge>
    ),
    accessory: (
      <Button size="icon-sm" variant="secondary" aria-label="Configure">
        <Icon icon={Settings} size="xs" />
      </Button>
    ),
  },
  parameters: {
    controls: { include: ['badge', 'accessory'] },
    docs: {
      description: {
        story:
          'The `badge` prop renders an indicator next to the title, while `accessory` places interactive buttons on the right (clicks inside `accessory` call `stopPropagation` so they do not toggle the section). Only `badge` and `accessory` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          badge &amp; accessory — Controls: [badge, accessory]
        </Text>
        <Text variant="caption" tone="secondary">
          Select badge and accessory presets in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <CollapsibleSection
          title="INTEGRATION PARAMETERS"
          icon={<Icon icon={SlidersHorizontal} size="sm" tone="accent" />}
          badge={args.badge}
          accessory={args.accessory}
          defaultOpen
        >
          <Paragraph size="sm" spacing="none">
            Advanced external service integration settings.
          </Paragraph>
        </CollapsibleSection>
      </div>
    </div>
  ),
};

export const PropOpenAndLabels: Story = {
  name: 'defaultOpen, expandLabel & collapseLabel (Controls: defaultOpen, expandLabel, collapseLabel)',
  args: {
    defaultOpen: false,
    expandLabel: 'Show full log',
    collapseLabel: 'Hide log',
  },
  parameters: {
    controls: { include: ['defaultOpen', 'expandLabel', 'collapseLabel'] },
    docs: {
      description: {
        story:
          'The `open` / `defaultOpen` props control expansion state, while `expandLabel` and `collapseLabel` set the hint text next to the chevron icon. Only `defaultOpen`, `expandLabel`, and `collapseLabel` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          defaultOpen / expandLabel / collapseLabel — Controls: [defaultOpen, expandLabel,
          collapseLabel]
        </Text>
        <Text variant="caption" tone="secondary">
          Click the header or update expandLabel / collapseLabel in Controls:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <CollapsibleSection
          title="SESSION EVENT LOG"
          defaultOpen={args.defaultOpen}
          expandLabel={args.expandLabel}
          collapseLabel={args.collapseLabel}
        >
          <Paragraph size="sm" spacing="none">
            Session event log entries for the active worker instance.
          </Paragraph>
        </CollapsibleSection>
      </div>
    </div>
  ),
};
