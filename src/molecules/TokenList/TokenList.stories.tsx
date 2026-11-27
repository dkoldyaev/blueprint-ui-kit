import { Badge, Icon, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Tag } from 'lucide-react';
import { TokenList } from './TokenList';

const meta: Meta<typeof TokenList> = {
  title: 'Components/TokenList',
  component: TokenList,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A `TokenList` container component built on `<Flex>` for rendering collections of badges, tags, and technology chips with configurable line wrapping (`wrap`) and tokenized Blueprint spacing (`gap`, `gapX`, `gapY`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    gap: '1.5',
    wrap: true,
    align: 'center',
    fullWidth: true,
  },
  argTypes: {
    gap: {
      control: 'select',
      options: ['none', '2xs', 'xs', '1.5', 'sm', 'md', 'lg', 'xl'],
      description: 'Tokenized gap spacing between token items.',
    },
    gapX: {
      control: 'select',
      options: [undefined, 'none', '2xs', 'xs', '1.5', 'sm', 'md', 'lg', 'xl'],
      description: 'Tokenized horizontal gap override (`column-gap`).',
    },
    gapY: {
      control: 'select',
      options: [undefined, 'none', '2xs', 'xs', '1.5', 'sm', 'md', 'lg', 'xl'],
      description: 'Tokenized vertical gap override (`row-gap`).',
    },
    wrap: {
      control: 'boolean',
      description: 'Enables or disables wrapping tokens onto multiple lines.',
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end', 'stretch', 'baseline'],
      description: 'Cross-axis alignment of tokens.',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Expands the token list container to 100% width.',
    },
    className: {
      control: 'text',
      description: 'Additional CSS class for the token list flex container.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof TokenList>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `TokenList`. Groups a collection of `<Badge variant="chip">` atoms into a clean wrapped tag layout powered by `<Flex>`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          TokenList — Flex-powered container for chip and badge collections
        </Text>
        <Text variant="caption" tone="secondary">
          Used inside content cards, FilterBar toolbars, and the TagsList component.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <TokenList {...args}>
          <Badge variant="chip" size="sm" tone="info">
            TypeScript
          </Badge>
          <Badge variant="chip" size="sm" tone="accent">
            React 19
          </Badge>
          <Badge variant="chip" size="sm" tone="success">
            Node.js
          </Badge>
          <Badge variant="chip" size="sm" tone="neutral">
            Storybook 10
          </Badge>
          <Badge variant="chip" size="sm" tone="warning">
            Docker
          </Badge>
        </TokenList>
      </div>
    </div>
  ),
};

export const GapAndWrap: Story = {
  name: 'gap, gapX, gapY & wrap (Controls: gap, gapX, gapY, wrap)',
  args: {
    gap: 'sm',
    gapX: undefined,
    gapY: undefined,
    wrap: true,
  },
  parameters: {
    controls: { include: ['gap', 'gapX', 'gapY', 'wrap'] },
    docs: {
      description: {
        story:
          '`TokenList` forwards `gap`, `gapX`, `gapY`, and `wrap` directly to `<Flex>`. Active controls: `gap`, `gapX`, `gapY`, and `wrap`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          gap, gapX, gapY &amp; wrap — Controls: [gap, gapX, gapY, wrap]
        </Text>
        <Text variant="caption" tone="secondary">
          Adjust token spacing and line wrapping in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <TokenList gap={args.gap} gapX={args.gapX} gapY={args.gapY} wrap={args.wrap}>
            <Badge
              variant="outline"
              size="xs"
              tone="neutral"
              icon={<Icon icon={Tag} size="2xs" />}
              onRemove={() => undefined}
            >
              #infrastructure
            </Badge>
            <Badge
              variant="outline"
              size="xs"
              tone="neutral"
              icon={<Icon icon={Tag} size="2xs" />}
              onRemove={() => undefined}
            >
              #multi-region
            </Badge>
            <Badge
              variant="outline"
              size="xs"
              tone="neutral"
              icon={<Icon icon={Tag} size="2xs" />}
              onRemove={() => undefined}
            >
              #high-priority
            </Badge>
            <Badge
              variant="outline"
              size="xs"
              tone="neutral"
              icon={<Icon icon={Tag} size="2xs" />}
              onRemove={() => undefined}
            >
              #observability
            </Badge>
          </TokenList>
        </div>
      </div>
    </div>
  ),
};
