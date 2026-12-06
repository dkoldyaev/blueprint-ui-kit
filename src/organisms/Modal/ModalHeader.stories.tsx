import {
  Activity,
  ExternalLink,
  FileText,
  Globe,
  Layers,
  RefreshCw,
  Server,
  Settings,
  Shield,
} from 'lucide-react';
import { Badge, Button, Icon, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { ModalHeader } from './ModalHeader';
import { Tabs } from '../../molecules/Tabs';

const ICON_MAP = {
  none: undefined,
  Layers: <Icon icon={Layers} size="md" tone="accent" />,
  Settings: <Icon icon={Settings} size="md" tone="accent" />,
} as const;

const ACTIONS_MAP = {
  none: undefined,
  SyncAndExternalBtns: (
    <>
      <Button variant="ghost" size="sm">
        <Icon icon={RefreshCw} size="sm" />
        <span>Refresh</span>
      </Button>
      <Button variant="ghost" size="sm">
        <Icon icon={ExternalLink} size="sm" />
        <span>Source</span>
      </Button>
    </>
  ),
} as const;

const META_MAP = {
  none: undefined,
  RegionAndLatencyBadges: (
    <>
      <Badge tone="neutral" size="xs" icon={<Icon icon={Server} size="xs" />}>
        eu-central-1
      </Badge>
      <Badge tone="info" size="xs" icon={<Icon icon={Globe} size="xs" />}>
        Multi-Region
      </Badge>
      <Badge tone="success" size="xs" icon={<Icon icon={Activity} size="xs" />}>
        99.98% SLA
      </Badge>
    </>
  ),
} as const;

const TABS_MAP = {
  none: undefined,
  DetailsAndDiagnosticsTabs: (
    <Tabs
      defaultValue="details"
      items={[
        {
          value: 'details',
          label: 'Overview & Specs',
          icon: <Icon icon={FileText} size="sm" />,
        },
        {
          value: 'diagnostics',
          label: 'Health Score 92%',
          icon: <Icon icon={Shield} size="sm" />,
        },
      ]}
    />
  ),
} as const;

const meta: Meta<typeof ModalHeader> = {
  title: 'Components/Modal/ModalHeader',
  component: ModalHeader,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Accessible modal header subcomponent `ModalHeader` (`Modal.Header`), height-quantized to the 32px Blueprint grid (`data-min-grids="2"`). Organizes the dialog header into dedicated zones: `icon`, `title`, `description`, right-aligned `actions` + close button (`hideCloseButton`, `closeLabel`), a metadata badge row `meta` (`<ModalHeader.Meta>`), and a navigation tab bar `tabs` (`<Tabs>`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    title: 'Edge Gateway Cluster — EU Central',
    description: 'Platform Ops • eu-central-1',
    icon: ICON_MAP.Layers,
    actions: ACTIONS_MAP.SyncAndExternalBtns,
    meta: META_MAP.RegionAndLatencyBadges,
    tabs: TABS_MAP.DetailsAndDiagnosticsTabs,
    hideCloseButton: false,
    closeLabel: 'Close modal',
  },
  argTypes: {
    title: { control: 'text', description: 'Primary dialog heading (`<h2>`).' },
    description: {
      control: 'text',
      description: 'Description or subtitle below the primary title.',
    },
    icon: {
      control: 'select',
      options: Object.keys(ICON_MAP),
      mapping: ICON_MAP,
      description: 'Leading icon displayed to the left of the heading.',
    },
    actions: {
      control: 'select',
      options: Object.keys(ACTIONS_MAP),
      mapping: ACTIONS_MAP,
      description: 'Additional action buttons placed to the left of the close button (`X`).',
    },
    meta: {
      control: 'select',
      options: Object.keys(META_MAP),
      mapping: META_MAP,
      description: 'Metadata slot (region, topology, and status badges) below the heading.',
    },
    tabs: {
      control: 'select',
      options: Object.keys(TABS_MAP),
      mapping: TABS_MAP,
      description: 'Navigation `<Tabs>` slot at the bottom of the header.',
    },
    hideCloseButton: {
      control: 'boolean',
      description: 'Hides the close button (`X`).',
    },
    closeLabel: {
      control: 'text',
      description: 'Accessible `aria-label` for the close button.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ModalHeader>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `ModalHeader`. Configure `title`, `description`, `icon`, `actions`, `meta`, `tabs`, and `hideCloseButton` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          ModalHeader — Compound modal dialog header
        </Text>
        <Text variant="caption" tone="secondary">
          Includes title, action buttons, metadata badges, and navigation tab zones.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ModalHeader {...args} onClose={() => undefined} />
      </div>
    </div>
  ),
};

export const TitleDescriptionAndIcon: Story = {
  name: 'title, description & icon (Controls: title, description, icon)',
  args: {
    title: 'Create Workflow Stage',
    description: 'Add a new status column to the operations board.',
    icon: ICON_MAP.Settings,
  },
  parameters: {
    controls: { include: ['title', 'description', 'icon'] },
    docs: {
      description: {
        story:
          'Basic header configuration with only an icon, heading, and description. Active controls: `title`, `description`, and `icon`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          title, description &amp; icon — Controls: [title, description, icon]
        </Text>
        <Text variant="caption" tone="secondary">
          Edit title, description, and icon in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ModalHeader
          title={args.title}
          description={args.description}
          icon={args.icon}
          onClose={() => undefined}
        />
      </div>
    </div>
  ),
};

export const ActionsMetaAndTabs: Story = {
  name: 'actions, meta & tabs (Controls: actions, meta, tabs)',
  args: {
    actions: ACTIONS_MAP.SyncAndExternalBtns,
    meta: META_MAP.RegionAndLatencyBadges,
    tabs: TABS_MAP.DetailsAndDiagnosticsTabs,
  },
  parameters: {
    controls: { include: ['actions', 'meta', 'tabs'] },
    docs: {
      description: {
        story:
          '`actions`, `meta`, and `tabs` turn the header into a rich resource inspector header. Active controls: `actions`, `meta`, and `tabs`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          actions, meta &amp; tabs — Controls: [actions, meta, tabs]
        </Text>
        <Text variant="caption" tone="secondary">
          Switch actions, meta, and tabs presets in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ModalHeader
          title="Distributed Trace Collector"
          description="Observability • us-east-1"
          icon={ICON_MAP.Layers}
          actions={args.actions}
          meta={args.meta}
          tabs={args.tabs}
          onClose={() => undefined}
        />
      </div>
    </div>
  ),
};

export const HideCloseButtonAndCloseLabel: Story = {
  name: 'hideCloseButton & closeLabel (Controls: hideCloseButton, closeLabel)',
  args: {
    hideCloseButton: true,
    closeLabel: 'Close modal',
  },
  parameters: {
    controls: { include: ['hideCloseButton', 'closeLabel'] },
    docs: {
      description: {
        story:
          '`hideCloseButton` removes the close icon button from the top-right corner of the header. Active controls: `hideCloseButton` and `closeLabel`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          hideCloseButton &amp; closeLabel — Controls: [hideCloseButton, closeLabel]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle hideCloseButton in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ModalHeader
          title="Mandatory Verification Step"
          description="Complete the configuration before closing this dialog."
          hideCloseButton={args.hideCloseButton}
          closeLabel={args.closeLabel}
          onClose={() => undefined}
        />
      </div>
    </div>
  ),
};
