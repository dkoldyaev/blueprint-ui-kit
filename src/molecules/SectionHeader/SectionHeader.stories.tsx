import { Badge, Button, Icon, Text } from '../../atoms';
import { Banknote, Edit3, History, Plus, RefreshCw, Sparkles } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { SectionHeader } from './SectionHeader';

const ICON_MAP = {
  none: undefined,
  Sparkles: <Icon icon={Sparkles} size="sm" tone="success" />,
  Banknote: <Icon icon={Banknote} size="sm" tone="success" />,
  History: <Icon icon={History} size="sm" tone="accent" />,
} as const;

const BADGE_MAP = {
  none: undefined,
  StepsCount: (
    <Badge size="xs" tone="info">
      4 steps
    </Badge>
  ),
  HealthBadge: (
    <Badge size="xs" tone="success">
      92% Healthy
    </Badge>
  ),
} as const;

const ACCESSORY_MAP = {
  none: undefined,
  RefreshBtn: (
    <Button size="sm" variant="secondary" startIcon={<Icon icon={RefreshCw} size="xs" />}>
      Refresh Data
    </Button>
  ),
  EditBtn: (
    <Button size="sm" variant="secondary" startIcon={<Icon icon={Edit3} size="xs" />}>
      Edit
    </Button>
  ),
  AddIconBtn: (
    <Button size="icon-sm" variant="secondary" aria-label="Add item">
      <Icon icon={Plus} size="sm" />
    </Button>
  ),
} as const;

const meta: Meta<typeof SectionHeader> = {
  title: 'Components/SectionHeader',
  component: SectionHeader,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A `SectionHeader` component with a strict 32px height (1 Blueprint grid unit). Composes an `icon` slot, a `<Text as="h4">` heading, a `badge` slot, an `accessory` action slot, a bottom `divider`, semantic color `tone` options, and an interactive `collapsible` mode.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    title: 'SYSTEM TELEMETRY SUMMARY',
    tone: 'neutral',
    variant: 'mono',
    as: 'div',
    icon: <Icon icon={Sparkles} size="sm" tone="success" />,
    badge: (
      <Badge size="xs" tone="success">
        92% Healthy
      </Badge>
    ),
    accessory: (
      <Button size="sm" variant="secondary" startIcon={<Icon icon={RefreshCw} size="xs" />}>
        Refresh Data
      </Button>
    ),
    collapsible: false,
    open: false,
    expandLabel: 'Expand',
    collapseLabel: 'Collapse',
    divider: true,
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Text or React node for the section title.',
    },
    tone: {
      control: 'select',
      options: [
        'neutral',
        'primary',
        'secondary',
        'muted',
        'accent',
        'success',
        'warning',
        'danger',
        'info',
      ],
      description: 'Semantic color tone of the heading and indicator.',
    },
    variant: {
      control: 'inline-radio',
      options: ['mono', 'sans'],
      description:
        'Typography variant (`mono` — technical uppercase, `sans` — standard sans-serif).',
    },
    as: {
      control: 'inline-radio',
      options: ['div', 'header'],
      description: 'HTML tag of the root element (`div` or `header`).',
    },
    icon: {
      control: 'select',
      options: Object.keys(ICON_MAP),
      mapping: ICON_MAP,
      description: 'Icon displayed to the left of the title (`<Icon />`).',
    },
    badge: {
      control: 'select',
      options: Object.keys(BADGE_MAP),
      mapping: BADGE_MAP,
      description: 'Badge or counter displayed to the right of the title text.',
    },
    accessory: {
      control: 'select',
      options: Object.keys(ACCESSORY_MAP),
      mapping: ACCESSORY_MAP,
      description: 'Action button or control group on the right side of the header.',
    },
    divider: {
      control: 'boolean',
      description: 'Renders a 1px structural divider line below the section header.',
    },
    collapsible: {
      control: 'boolean',
      description:
        'Turns the header into an interactive collapse trigger (`role="button"` with chevron).',
    },
    open: {
      control: 'boolean',
      description: 'Expanded state when `collapsible={true}` (`aria-expanded`).',
    },
    expandLabel: {
      control: 'text',
      description: 'Label next to the chevron when collapsed.',
    },
    collapseLabel: {
      control: 'text',
      description: 'Label next to the chevron when expanded.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof SectionHeader>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `SectionHeader`. Configure `title`, `tone`, `variant`, `icon`, `badge`, `accessory`, `divider`, and `collapsible` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          SectionHeader — Universal 32px section header bar
        </Text>
        <Text variant="caption" tone="secondary">
          Standard section header for modals, inspection reports, and configuration panels.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <SectionHeader {...args} />
      </div>
    </div>
  ),
};

export const ToneAll: Story = {
  name: 'tone — All Semantic Tones (Control: title)',
  args: {
    title: 'SECTION HEADING',
  },
  parameters: {
    controls: { include: ['title'] },
    docs: {
      description: {
        story:
          'Showcase of all semantic `tone` values for `SectionHeader`. Only the `title` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone (All semantic tones) — Controls: [title]
        </Text>
        <Text variant="caption" tone="secondary">
          Edit title in the Controls panel across all semantic tones:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.stackSm}>
          <SectionHeader title={`${String(args.title)} (tone='success')`} tone="success" divider />
          <SectionHeader title={`${String(args.title)} (tone='warning')`} tone="warning" divider />
          <SectionHeader title={`${String(args.title)} (tone='danger')`} tone="danger" divider />
          <SectionHeader title={`${String(args.title)} (tone='accent')`} tone="accent" divider />
          <SectionHeader title={`${String(args.title)} (tone='muted')`} tone="muted" divider />
        </div>
      </div>
    </div>
  ),
};

export const ToneAndDividerInteractive: Story = {
  name: 'tone & divider — Interactive (Controls: tone, divider, title)',
  args: {
    title: 'VERIFIED CHECKS [5]',
    tone: 'success',
    divider: true,
  },
  parameters: {
    controls: { include: ['tone', 'divider', 'title'] },
    docs: {
      description: {
        story:
          '`tone` colors the heading with a semantic accent (used in `ReportAccordion` for passed, warning, and failed groups), while `divider` adds a structural bottom border. Active controls: `tone`, `divider`, and `title`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone &amp; divider — Controls: [tone, divider, title]
        </Text>
        <Text variant="caption" tone="secondary">
          Modify tone, divider, and title in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <SectionHeader title={args.title} tone={args.tone} divider={args.divider} />
      </div>
    </div>
  ),
};

export const IconBadgeAndAccessory: Story = {
  name: 'icon, badge & accessory (Composition Slots)',
  args: {
    icon: <Icon icon={History} size="sm" tone="accent" />,
    badge: (
      <Badge size="xs" tone="info">
        4 steps
      </Badge>
    ),
    accessory: (
      <Button size="sm" variant="secondary" startIcon={<Icon icon={Edit3} size="xs" />}>
        Edit
      </Button>
    ),
  },
  parameters: {
    controls: { include: ['icon', 'badge', 'accessory'] },
    docs: {
      description: {
        story:
          '`icon`, `badge`, and `accessory` allow flexible composition of a section icon, item counter, and action buttons within a single 32px row. Active controls: `icon`, `badge`, and `accessory`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          icon, badge &amp; accessory — Controls: [icon, badge, accessory]
        </Text>
        <Text variant="caption" tone="secondary">
          Switch icon, badge, and accessory presets in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <SectionHeader
          title="ACTIVITY AND TRANSITION LOG"
          icon={args.icon}
          badge={args.badge}
          accessory={args.accessory}
          divider
        />
      </div>
    </div>
  ),
};

export const CollapsibleAndOpen: Story = {
  name: 'collapsible, open, expandLabel & collapseLabel (Controls: collapsible, open, expandLabel, collapseLabel)',
  args: {
    collapsible: true,
    open: false,
    expandLabel: 'Show full details',
    collapseLabel: 'Collapse',
  },
  parameters: {
    controls: { include: ['collapsible', 'open', 'expandLabel', 'collapseLabel'] },
    docs: {
      description: {
        story:
          'When `collapsible={true}`, the header receives `role="button"`, `tabIndex={0}`, `aria-expanded={open}`, and displays the `expandLabel` / `collapseLabel` hint with a chevron icon on the right. Active controls: `collapsible`, `open`, `expandLabel`, and `collapseLabel`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          collapsible, open, expandLabel &amp; collapseLabel — Controls: [collapsible, open,
          expandLabel, collapseLabel]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle open in the Controls panel to preview the chevron rotation and label change:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <SectionHeader
          title="RAW SPECIFICATION PAYLOAD"
          collapsible={args.collapsible}
          open={args.open}
          expandLabel={args.expandLabel}
          collapseLabel={args.collapseLabel}
          divider
        />
      </div>
    </div>
  ),
};
