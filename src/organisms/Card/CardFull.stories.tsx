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
import { CardFooter, CardFull } from './Card';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';

const meta: Meta<typeof CardFull> = {
  title: 'Components/Card/CardFull',
  component: CardFull,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Full-sized card component `CardFull` (`Card.Full`). Displays a multi-row card layout with `CardHeader`, a 32px grid-quantized `CardBody` (metadata badges, description, technology tags), and a 32px `CardFooter`. When `isLoading={true}`, delegates rendering to `<CardFullLoading>`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    title: 'Edge Gateway Cluster — EU Central',
    subtitle: 'Design Systems & Platform Engineering',
    overline: 'Platform Ops',
    overlineHref: 'https://example.com',
    tone: 'success',
    selected: false,
    interactive: true,
    horizontal: false,
    snapToGrid: true,
    isLoading: false,
    selectable: false,
    checked: false,
  },
  argTypes: {
    title: { control: 'text', description: 'Primary card heading.' },
    subtitle: { control: 'text', description: 'Card subtitle.' },
    overline: { control: 'text', description: 'Top monospace label (namespace or source).' },
    overlineHref: { control: 'text', description: 'External link URL for `overline`.' },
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
      description: 'Semantic color tone of the card accent bar.',
    },
    selected: { control: 'boolean', description: 'Visual highlight for a selected card.' },
    interactive: {
      control: 'boolean',
      description: 'Enables interactive hover and `tabIndex={0}`.',
    },
    horizontal: { control: 'boolean', description: 'Horizontal card orientation.' },
    snapToGrid: {
      control: 'boolean',
      description: 'Quantizes card body height in multiples of 32px.',
    },
    isLoading: {
      control: 'boolean',
      description: 'Switches the card to the `<CardFullLoading>` skeleton.',
    },
    selectable: { control: 'boolean', description: 'Shows a selection checkbox in the header.' },
    checked: { control: 'boolean', description: 'Selection checkbox state.' },
  },
};

export default meta;
type Story = StoryObj<typeof CardFull>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `CardFull`. Configure all props (`tone`, `selected`, `interactive`, `horizontal`, `snapToGrid`, `isLoading`, `selectable`) via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          CardFull — Full-size multi-row card
        </Text>
        <Text variant="caption" tone="secondary">
          Used for displaying detailed item cards on board columns and overview grids.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <CardFull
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
              Architecture and development of the Blueprint design system with automated token
              verification.
            </Paragraph>
            <TokenList>
              {['TypeScript', 'React 19', 'Storybook 10', 'Radix UI'].map((tech) => (
                <Badge key={tech} size="xs" variant="chip">
                  {tech}
                </Badge>
              ))}
            </TokenList>
          </CardFull>
        </div>
      </div>
    </div>
  ),
};

export const ToneAndSelected: Story = {
  name: 'tone & selected (Controls: tone, selected)',
  args: {
    tone: 'accent',
    selected: true,
  },
  parameters: {
    controls: { include: ['tone', 'selected'] },
    docs: {
      description: {
        story:
          '`tone` and `selected` control the color indicator bar and active selection border. Active controls: `tone` and `selected`.',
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
          Toggle tone and selected in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <CardFull
            tone={args.tone}
            selected={args.selected}
            overline="Design Systems"
            title="UI Component Architecture"
          >
            <Paragraph size="sm" tone="secondary" spacing="none">
              Demonstration of a selected card with an accent tone.
            </Paragraph>
          </CardFull>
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
          'When `isLoading={true}`, the `<CardFullLoading>` skeleton is rendered in place of content. Only the `isLoading` control is active.',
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
          <CardFull
            isLoading={args.isLoading}
            tone="success"
            overline="Platform Ops"
            title="Edge Gateway Cluster"
          />
        </div>
      </div>
    </div>
  ),
};
