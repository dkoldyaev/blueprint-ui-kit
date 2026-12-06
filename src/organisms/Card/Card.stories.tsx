import {
  Activity,
  Award,
  ChevronLeft,
  ChevronRight,
  Globe,
  History,
  Server,
  X,
} from 'lucide-react';
import { Badge, Button, Icon, Paragraph, Text } from '../../atoms';
import { ButtonGroup, TokenList } from '../../molecules';
import { Card, CardFooter } from './Card';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';

const meta: Meta<typeof Card> = {
  title: 'Components/Card/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A universal `Card` component aligned to the 32px Blueprint grid. Automatically delegates rendering to `<CardCollapsed>` when `compact={true}` or `<CardFull>` when `compact={false}`. Supports both slot props (`title`, `subtitle`, `overline`, `overlineHref`, `statusIndicators`, `footer`) and manual compound composition via `<Card.Header>`, `<Card.Body>`, and `<Card.Footer>`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    title: 'Edge Gateway Cluster — EU Central',
    subtitle: 'Core Routing & Telemetry Infrastructure',
    overline: 'Platform Ops',
    overlineHref: 'https://example.com',
    tone: 'success',
    selected: false,
    interactive: true,
    compact: false,
    isLoading: false,
    selectable: false,
    checked: false,
    horizontal: false,
    snapToGrid: true,
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Primary card heading (`<Heading level={3}>`).',
    },
    subtitle: {
      control: 'text',
      description: 'Subtitle displayed below the primary heading.',
    },
    overline: {
      control: 'text',
      description: 'Top monospace metadata line (e.g. category, namespace, or service owner).',
    },
    overlineHref: {
      control: 'text',
      description: 'When provided, renders `overline` as an external link (`<Link external>`).',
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
      description: 'Semantic color accent of the card indicator bar.',
    },
    compact: {
      control: 'boolean',
      description: 'Switches the card to a single-line 32px compact format (`<CardCollapsed>`).',
    },
    isLoading: {
      control: 'boolean',
      description:
        'Renders an animated loading skeleton (`<CardFullLoading>` or `<CardCollapsedLoading>`).',
    },
    selected: {
      control: 'boolean',
      description: 'Highlights the card as selected.',
    },
    interactive: {
      control: 'boolean',
      description: 'Enables hover styling and keyboard focus (`tabIndex={0}`).',
    },
    selectable: {
      control: 'boolean',
      description: 'Displays a selection checkbox in the header next to `overline`.',
    },
    checked: {
      control: 'boolean',
      description: 'Checked state of the selection checkbox when `selectable={true}`.',
    },
    horizontal: {
      control: 'boolean',
      description: 'Enables horizontal card layout.',
    },
    snapToGrid: {
      control: 'boolean',
      description: 'Snaps `CardBody` height to multiples of the 32px grid cell (`--ui-grid-cell`).',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `Card`. Toggle `compact`, `isLoading`, `tone`, `selected`, `interactive`, `selectable`, and other props in the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Card — Universal 32px grid-aligned card component
        </Text>
        <Text variant="caption" tone="secondary">
          Automatically switches between full and compact (32px) modes as well as loading skeletons.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <Card
            {...args}
            statusIndicators={
              <Badge variant="outline" tone="info" size="xs">
                Active
              </Badge>
            }
            footer={
              <CardFooter
                metaSlot={
                  <div className={layoutStyles.row}>
                    <Text variant="caption" tone="muted">
                      14 Nov
                    </Text>
                    <Text
                      variant="caption"
                      tone="muted"
                      startIcon={<Icon icon={History} size="2xs" />}
                    >
                      3
                    </Text>
                  </div>
                }
                actionsSlot={
                  <ButtonGroup>
                    <Button variant="ghost" size="icon" aria-label="Move previous">
                      <Icon icon={ChevronLeft} size="sm" />
                    </Button>
                    <Button variant="ghost" size="icon" tone="danger" aria-label="Dismiss card">
                      <Icon icon={X} size="sm" />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="Move next">
                      <Icon icon={ChevronRight} size="sm" />
                    </Button>
                  </ButtonGroup>
                }
              />
            }
          >
            <div className={layoutStyles.row}>
              <Badge
                variant="solid"
                tone="success"
                size="xs"
                icon={<Icon icon={Award} size="2xs" />}
              >
                99.9%
              </Badge>
              <Text variant="caption" tone="accent" startIcon={<Icon icon={Globe} size="xs" />}>
                Multi-Region
              </Text>
              <Text variant="caption" tone="secondary" startIcon={<Icon icon={Server} size="xs" />}>
                eu-central-1
              </Text>
              <Text variant="mono" tone="success" startIcon={<Icon icon={Activity} size="xs" />}>
                14ms p95
              </Text>
            </div>
            <Paragraph size="sm" tone="secondary" spacing="none">
              High-throughput API gateway cluster with strict token-based rate limiting and
              automated failover.
            </Paragraph>
            <TokenList>
              {['TypeScript', 'React 19', 'Storybook 10', 'Radix UI'].map((tech) => (
                <Badge key={tech} size="xs" variant="chip">
                  {tech}
                </Badge>
              ))}
            </TokenList>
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
          '`compact` switches the card into the single-line `CardCollapsed` mode with a height of 1 grid unit (32px). Only the `compact` control is active.',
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
          <Card
            compact={args.compact}
            tone="success"
            overline="Platform Ops"
            title="Edge Gateway Cluster"
            statusIndicators={
              <Badge variant="outline" tone="info" size="xs">
                Active
              </Badge>
            }
          />
        </div>
      </div>
    </div>
  ),
};

export const ToneAndSelected: Story = {
  name: 'tone & selected (Controls: tone, selected)',
  args: {
    tone: 'warning',
    selected: true,
  },
  parameters: {
    controls: { include: ['tone', 'selected'] },
    docs: {
      description: {
        story:
          '`tone` colors the card accent bar (`success`, `warning`, `danger`, `accent`, `info`), while `selected` adds an active selection border. Active controls: `tone` and `selected`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone &amp; selected — Controls: [tone, selected]
        </Text>
        <Text variant="caption" tone="secondary">
          Change tone and selected in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <Card
            tone={args.tone}
            selected={args.selected}
            overline="Data Pipeline"
            title="Stream Ingestion Worker"
          />
        </div>
      </div>
    </div>
  ),
};

export const IsLoading: Story = {
  name: 'isLoading (Controls: isLoading, compact)',
  args: {
    isLoading: true,
    compact: false,
  },
  parameters: {
    controls: { include: ['isLoading', 'compact'] },
    docs: {
      description: {
        story:
          'When `isLoading={true}`, the card automatically renders `<CardFullLoading>` (or `<CardCollapsedLoading>` when `compact={true}`). Active controls: `isLoading` and `compact`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          isLoading (boolean) — Controls: [isLoading, compact]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle isLoading and compact in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <Card
            isLoading={args.isLoading}
            compact={args.compact}
            tone="accent"
            overline="Platform Ops"
            title="Edge Gateway Cluster"
          />
        </div>
      </div>
    </div>
  ),
};
