import { Button, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { PageLayout, type PageLayoutProps } from './PageLayout';
import { AlertBanner } from '../../molecules';
import { Card } from '../../organisms';
import { Header } from '../../showcases';
import React from 'react';

const BANNER_MAP = {
  none: undefined,
  MaintenanceBanner: (
    <AlertBanner tone="info" title="SYSTEM MAINTENANCE NOTICE">
      Scheduled background worker index optimization at 02:00 UTC.
    </AlertBanner>
  ),
  WarningBanner: (
    <AlertBanner tone="warning" title="OFFLINE CACHE MODE">
      Displaying locally cached records until upstream connectivity is restored.
    </AlertBanner>
  ),
} as const;

const FOOTER_MAP = {
  none: undefined,
  StandardFooter: (
    <Text variant="mono" tone="muted">
      BLUEPRINT.UI // 32PX ARCHITECTURE GRID // ALL RIGHTS RESERVED
    </Text>
  ),
} as const;

const meta: Meta<typeof PageLayout> = {
  title: 'Layouts/PageLayout',
  component: PageLayout,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Foundational page shell `PageLayout` with the 32px Blueprint background grid (`bp-page`), automatic cell and column quantization (`useBlueprintGrid`, `snapToGrid`), vertical scroll snapping (`useGridScroll`), and semantic landmark regions: `header`, `banner`, `<main>` (`fullBleed`), and `<footer>`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    fullBleed: false,
    snapToGrid: true,
    banner: BANNER_MAP.MaintenanceBanner,
    footer: FOOTER_MAP.StandardFooter,
  },
  argTypes: {
    fullBleed: {
      control: 'boolean',
      description:
        'Removes horizontal max-width constraints and padding from `<main>`, stretching content edge-to-edge.',
    },
    snapToGrid: {
      control: 'boolean',
      description: 'Enables automatic 32px grid alignment via `useBlueprintGrid`.',
    },
    banner: {
      control: 'select',
      options: Object.keys(BANNER_MAP),
      mapping: BANNER_MAP,
      description:
        'Optional system notification `<AlertBanner>` slot rendered below the page header.',
    },
    footer: {
      control: 'select',
      options: Object.keys(FOOTER_MAP),
      mapping: FOOTER_MAP,
      description:
        'Bottom `<footer>` slot quantized to a minimum of 2 grid units (`data-min-grids="2"`).',
    },
  },
};

export default meta;
type Story = StoryObj<typeof PageLayout>;

function InteractivePageLayoutDemo(args: PageLayoutProps): React.ReactElement {
  return (
    <PageLayout
      {...args}
      header={
        <Header
          title="BLUEPRINT.UI"
          subtitle="PAGE LAYOUT"
          showThemeToggle
          user={{ name: 'Alex Morgan' }}
          actions={
            <Button size="sm" variant="primary">
              Dashboard
            </Button>
          }
        />
      }
    >
      <Card
        title="Application Workspace Overview"
        subtitle={`fullBleed=${String(args.fullBleed)} | snapToGrid=${String(args.snapToGrid)}`}
        tone="accent"
      >
        <Text as="p" variant="body">
          PageLayout establishes the 32px page background grid, semantic header/main/footer
          landmarks, and a slot for system-wide alert banners.
        </Text>
      </Card>
    </PageLayout>
  );
}

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `PageLayout`. Toggle `fullBleed`, `snapToGrid`, `banner`, and `footer` via the Controls panel.',
      },
    },
  },
  render: (args) => <InteractivePageLayoutDemo {...args} />,
};

export const FullBleedAndSnapToGrid: Story = {
  name: 'fullBleed & snapToGrid (Controls: fullBleed, snapToGrid)',
  args: {
    fullBleed: true,
    snapToGrid: true,
  },
  parameters: {
    controls: { include: ['fullBleed', 'snapToGrid'] },
    docs: {
      description: {
        story:
          'When `fullBleed={true}`, the primary `<main>` region spans 100% width without centering margins. Active controls: `fullBleed` and `snapToGrid`.',
      },
    },
  },
  render: (args) => (
    <InteractivePageLayoutDemo fullBleed={args.fullBleed} snapToGrid={args.snapToGrid}>
      {null}
    </InteractivePageLayoutDemo>
  ),
};

export const BannerAndFooter: Story = {
  name: 'banner & footer (Controls: banner, footer)',
  args: {
    banner: BANNER_MAP.WarningBanner,
    footer: FOOTER_MAP.StandardFooter,
  },
  parameters: {
    controls: { include: ['banner', 'footer'] },
    docs: {
      description: {
        story:
          '`banner` places a system notification directly below `<Header>`, while `footer` renders the page footer. Active controls: `banner` and `footer`.',
      },
    },
  },
  render: (args) => (
    <InteractivePageLayoutDemo banner={args.banner} footer={args.footer}>
      {null}
    </InteractivePageLayoutDemo>
  ),
};
