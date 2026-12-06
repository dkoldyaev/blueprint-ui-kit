import { Badge, Button, Icon, Text } from '../../atoms';
import { Ban, MoreVertical } from 'lucide-react';
import { Card, CardBody, CardHeader } from './Card';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';

const STATUS_MAP = {
  none: undefined,
  ActiveBadge: (
    <Badge variant="outline" tone="info" size="xs">
      Active
    </Badge>
  ),
  ClosedBadge: (
    <Badge variant="outline" tone="danger" size="xs" icon={<Icon icon={Ban} size="2xs" />}>
      Closed
    </Badge>
  ),
} as const;

const ACTIONS_MAP = {
  none: undefined,
  MoreMenuBtn: (
    <Button variant="ghost" size="icon-xs" aria-label="Card actions">
      <Icon icon={MoreVertical} size="xs" />
    </Button>
  ),
} as const;

const meta: Meta<typeof CardHeader> = {
  title: 'Components/Card/CardHeader',
  component: CardHeader,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Header subcomponent `CardHeader` (`Card.Header`). Renders an optional selection checkbox (`selectable`, `checked`), a monospace `overline` (or an external link when `overlineHref` is provided), a `<Heading level={3}>` title, a `subtitle`, a right-aligned `statusIndicators` badge slot, and a `headerActions` button slot. In `compact` mode, combines `overline / title` into a single truncated row.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    title: 'Edge Gateway Cluster (Design Systems)',
    subtitle: 'Core product infrastructure & telemetry team',
    overline: 'Platform Ops',
    overlineHref: 'https://example.com',
    selectable: true,
    checked: false,
    checkboxAriaLabel: 'Select card',
    compact: false,
    statusIndicators: STATUS_MAP.ActiveBadge,
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Primary card title.',
    },
    subtitle: {
      control: 'text',
      description: 'Secondary subtitle below the title.',
    },
    overline: {
      control: 'text',
      description: 'Top monospace label (e.g. category or service namespace).',
    },
    overlineHref: {
      control: 'text',
      description: 'URL that turns `overline` into an external link (`<Link external>`).',
    },
    selectable: {
      control: 'boolean',
      description: 'Displays a bulk-selection checkbox in the metadata row.',
    },
    checked: {
      control: 'boolean',
      description: 'Checked state of the checkbox.',
    },
    checkboxAriaLabel: {
      control: 'text',
      description: 'Accessible `aria-label` for the checkbox.',
    },
    statusIndicators: {
      control: 'select',
      options: Object.keys(STATUS_MAP),
      mapping: STATUS_MAP,
      description: 'Slot for status badges in the top-right corner.',
    },
    headerActions: {
      control: 'select',
      options: Object.keys(ACTIONS_MAP),
      mapping: ACTIONS_MAP,
      description: 'Slot for action buttons in the card header.',
    },
    compact: {
      control: 'boolean',
      description: 'Enables single-line compact `overline / title` layout.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof CardHeader>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `CardHeader`. Configure `title`, `subtitle`, `overline`, `overlineHref`, `selectable`, `checked`, `compact`, and `statusIndicators` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          CardHeader — Card header section
        </Text>
        <Text variant="caption" tone="secondary">
          Composes Checkbox, Link, Heading(level=3), Text, and indicator slots.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <Card tone="success">
            <CardBody snapToGrid={false}>
              <CardHeader {...args} />
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  ),
};

export const OverlineAndOverlineHref: Story = {
  name: 'overline & overlineHref (Controls: overline, overlineHref)',
  args: {
    overline: 'Core Telemetry',
    overlineHref: 'https://example.com',
  },
  parameters: {
    controls: { include: ['overline', 'overlineHref'] },
    docs: {
      description: {
        story:
          'When `overlineHref` is provided, `overline` renders as an external link (`<Link external>`) with an external link icon; when `overlineHref` is empty, it renders as static monospace text. Active controls: `overline` and `overlineHref`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          overline &amp; overlineHref — Controls: [overline, overlineHref]
        </Text>
        <Text variant="caption" tone="secondary">
          Clear overlineHref in the Controls panel to compare an external link against static text:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <Card tone="accent">
            <CardBody snapToGrid={false}>
              <CardHeader
                overline={args.overline}
                overlineHref={args.overlineHref}
                title="Distributed Trace Collector"
              />
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  ),
};

export const SelectableAndChecked: Story = {
  name: 'selectable, checked & checkboxAriaLabel (Controls: selectable, checked, checkboxAriaLabel)',
  args: {
    selectable: true,
    checked: true,
    checkboxAriaLabel: 'Select item for batch operation',
  },
  parameters: {
    controls: { include: ['selectable', 'checked', 'checkboxAriaLabel'] },
    docs: {
      description: {
        story:
          '`selectable` enables the card selection checkbox (clicking the checkbox calls `stopPropagation` so it does not trigger the card click handler). Active controls: `selectable`, `checked`, and `checkboxAriaLabel`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          selectable, checked &amp; checkboxAriaLabel — Controls: [selectable, checked,
          checkboxAriaLabel]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle selectable and checked in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <Card tone="success" selected={args.checked}>
            <CardBody snapToGrid={false}>
              <CardHeader
                overline="Platform Ops"
                title="Edge Gateway Cluster"
                selectable={args.selectable}
                checked={args.checked}
                checkboxAriaLabel={args.checkboxAriaLabel}
              />
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  ),
};

export const Compact: Story = {
  name: 'compact (Control: compact)',
  args: {
    compact: true,
  },
  parameters: {
    controls: { include: ['compact'] },
    docs: {
      description: {
        story:
          'When `compact={true}`, `overline` and `title` are joined with a `/` slash into a single compact line with ellipsis truncation. Only the `compact` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          compact (boolean) — Controls: [compact]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle compact in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <Card tone="info">
            <CardHeader
              compact={args.compact}
              overline="Design Systems"
              title="Token Validation Pipeline"
              statusIndicators={STATUS_MAP.ActiveBadge}
            />
          </Card>
        </div>
      </div>
    </div>
  ),
};
