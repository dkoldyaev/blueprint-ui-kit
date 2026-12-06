import { Badge, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { CardCollapsed } from './Card';
import layoutStyles from '../../stories/StoryLayout.module.css';

const meta: Meta<typeof CardCollapsed> = {
  title: 'Components/Card/CardCollapsed',
  component: CardCollapsed,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Compact single-line card component `CardCollapsed` (`Card.Collapsed`) with a strict 32px height (1 Blueprint grid unit). Renders `overline / title` on a single line with ellipsis truncation, an optional selection checkbox (`selectable`, `checked`), and a right-aligned `statusIndicators` slot. When `isLoading={true}`, renders `<CardCollapsedLoading>`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    overline: 'Platform Ops',
    overlineHref: 'https://example.com',
    title: 'Edge Gateway Cluster — EU Central',
    tone: 'success',
    selected: false,
    interactive: true,
    selectable: false,
    checked: false,
    isLoading: false,
  },
  argTypes: {
    overline: {
      control: 'text',
      description: 'Category or service name displayed before the `/` slash.',
    },
    overlineHref: { control: 'text', description: 'External link URL for `overline`.' },
    title: { control: 'text', description: 'Card title displayed after the `/` slash.' },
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
      description: 'Semantic color tone of the left indicator bar.',
    },
    selected: { control: 'boolean', description: 'Highlights the card as selected.' },
    interactive: {
      control: 'boolean',
      description: 'Enables hover styling and keyboard focus (`tabIndex={0}`).',
    },
    selectable: {
      control: 'boolean',
      description: 'Displays a selection checkbox to the left of `overline`.',
    },
    checked: { control: 'boolean', description: 'Checked state of the checkbox.' },
    isLoading: {
      control: 'boolean',
      description: 'Renders the single-line `<CardCollapsedLoading>` skeleton.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof CardCollapsed>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `CardCollapsed`. Configure `overline`, `title`, `tone`, `selected`, `interactive`, `selectable`, and `isLoading` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          CardCollapsed — Compact 32px card (1 grid unit)
        </Text>
        <Text variant="caption" tone="secondary">
          Used in collapsed list sections and dense archive views.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <CardCollapsed
            {...args}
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

export const ToneAll: Story = {
  name: 'tone — All Tones (Control: title)',
  args: {
    title: 'Edge Gateway Cluster',
  },
  parameters: {
    controls: { include: ['title'] },
    docs: {
      description: {
        story:
          'Showcase of compact cards across semantic `tone` values. Only the `title` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone (Tone comparison) — Controls: [title]
        </Text>
        <Text variant="caption" tone="secondary">
          Edit title in the Controls panel across all compact cards:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.stackSm}>
          <div className={layoutStyles.narrowBox}>
            <CardCollapsed
              interactive
              tone="success"
              overline="Platform Ops"
              title={args.title}
              statusIndicators={
                <Badge variant="solid" tone="success" size="xs">
                  99%
                </Badge>
              }
            />
          </div>
          <div className={layoutStyles.narrowBox}>
            <CardCollapsed
              interactive
              tone="warning"
              overline="Data Pipeline"
              title={args.title}
              statusIndicators={
                <Badge variant="solid" tone="warning" size="xs">
                  68%
                </Badge>
              }
            />
          </div>
          <div className={layoutStyles.narrowBox}>
            <CardCollapsed
              interactive
              tone="danger"
              overline="Legacy Auth"
              title={args.title}
              statusIndicators={
                <Badge variant="outline" tone="danger" size="xs">
                  Offline
                </Badge>
              }
            />
          </div>
        </div>
      </div>
    </div>
  ),
};

export const ToneInteractive: Story = {
  name: 'tone — Interactive (Controls: tone, title)',
  args: {
    tone: 'warning',
    title: 'Stream Ingestion Worker (Node.js + Kafka)',
  },
  parameters: {
    controls: { include: ['tone', 'title'] },
    docs: {
      description: {
        story:
          '`tone` sets the accent bar color of the compact card (`success`, `warning`, `danger`, `accent`, `info`). Active controls: `tone` and `title`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone (Single card) — Controls: [tone, title]
        </Text>
        <Text variant="caption" tone="secondary">
          Change tone and title in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <CardCollapsed
            tone={args.tone}
            overline="Data Pipeline"
            title={args.title}
            statusIndicators={
              <Badge variant="solid" tone="warning" size="xs">
                68%
              </Badge>
            }
          />
        </div>
      </div>
    </div>
  ),
};

export const IsLoading: Story = {
  name: 'isLoading (Control: isLoading)',
  args: {
    isLoading: true,
  },
  parameters: {
    controls: { include: ['isLoading'] },
    docs: {
      description: {
        story:
          'When `isLoading={true}`, the card renders the single-line `<CardCollapsedLoading>` skeleton. Only the `isLoading` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          isLoading (boolean) — Controls: [isLoading]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle isLoading in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <CardCollapsed
            isLoading={args.isLoading}
            tone="accent"
            overline="Platform Ops"
            title="Edge Gateway Cluster"
          />
        </div>
      </div>
    </div>
  ),
};
