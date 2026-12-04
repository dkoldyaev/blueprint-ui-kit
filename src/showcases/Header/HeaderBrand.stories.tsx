import { Icon, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { HeaderBrand } from './HeaderBrand';
import { Layers } from 'lucide-react';
import layoutStyles from '../../stories/StoryLayout.module.css';

const BRAND_ICON_MAP = {
  defaultBlueprintMark: undefined,
  LayersIcon: <Icon icon={Layers} size="md" tone="accent" />,
} as const;

const meta: Meta<typeof HeaderBrand> = {
  title: 'Components/Header/HeaderBrand',
  component: HeaderBrand,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Brand logo and title subcomponent `HeaderBrand` (`Header.Brand`). Renders the geometric Blueprint mark (or a custom `brandIcon`), the primary `title` (`<Text as="h1" variant="mono-label">`), and an optional `subtitle`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    title: 'BLUEPRINT.UI',
    subtitle: 'DESIGN SYSTEM',
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Primary application or design system title.',
    },
    subtitle: {
      control: 'text',
      description: 'Optional secondary caption below the title.',
    },
    brandIcon: {
      control: 'select',
      options: Object.keys(BRAND_ICON_MAP),
      mapping: BRAND_ICON_MAP,
      description: 'Custom brand icon replacing the default Blueprint geometric mark.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof HeaderBrand>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `HeaderBrand`. Configure `title`, `subtitle`, and `brandIcon` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          HeaderBrand — Brand logo and title block in the application header
        </Text>
        <Text variant="caption" tone="secondary">
          Used on the left side of the &lt;Header&gt; component.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <HeaderBrand {...args} />
        </div>
      </div>
    </div>
  ),
};

export const TitleAndSubtitle: Story = {
  name: 'title & subtitle (Controls: title, subtitle)',
  args: {
    title: 'CORE.PLATFORM',
    subtitle: 'ARCHITECTURE GRID v2.0',
  },
  parameters: {
    controls: { include: ['title', 'subtitle'] },
    docs: {
      description: {
        story:
          '`title` and `subtitle` define the two-line brand typography. Active controls: `title` and `subtitle`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          title &amp; subtitle — Controls: [title, subtitle]
        </Text>
        <Text variant="caption" tone="secondary">
          Edit title and subtitle in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <HeaderBrand title={args.title} subtitle={args.subtitle} />
      </div>
    </div>
  ),
};

export const BrandIcon: Story = {
  name: 'brandIcon (Control: brandIcon)',
  args: {
    brandIcon: BRAND_ICON_MAP.LayersIcon,
  },
  parameters: {
    controls: { include: ['brandIcon'] },
    docs: {
      description: {
        story:
          '`brandIcon` replaces the default square Blueprint emblem with any custom `<Icon />`. Only the `brandIcon` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          brandIcon — Controls: [brandIcon]
        </Text>
        <Text variant="caption" tone="secondary">
          Switch brandIcon in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <HeaderBrand title="BLUEPRINT.UI" subtitle="CUSTOM ICON" brandIcon={args.brandIcon} />
      </div>
    </div>
  ),
};
