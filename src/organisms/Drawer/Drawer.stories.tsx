import { Activity, FileText, Home, Layers, Settings } from 'lucide-react';
import { Badge, Button, Icon, Text } from '../../atoms';
import { Drawer, type DrawerNavLinkItem, type DrawerProps } from './Drawer';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import layoutStyles from '../../stories/StoryLayout.module.css';

const SAMPLE_LINKS: readonly DrawerNavLinkItem[] = [
  {
    id: 'board',
    label: 'Operations Board',
    icon: <Icon icon={Activity} size="sm" />,
    active: true,
    badge: (
      <Badge variant="counter" size="xs" tone="accent">
        24
      </Badge>
    ),
  },
  {
    id: 'documents',
    label: 'Specifications & Schemas',
    icon: <Icon icon={FileText} size="sm" />,
  },
  {
    id: 'integrations',
    label: 'Service Integrations',
    icon: <Icon icon={Layers} size="sm" />,
  },
  {
    id: 'about',
    label: 'System Architecture',
    icon: <Icon icon={Home} size="sm" />,
  },
];

const meta: Meta<typeof Drawer> = {
  title: 'Components/Drawer',
  component: Drawer,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'An accessible side slide-over panel and navigation menu `Drawer` aligned to the 32px Blueprint grid. Built on `@radix-ui/react-dialog` and the `<OverlayProvider>` portal container with focus trapping, `Escape` key dismissal, and backdrop click closing. Supports left/right `placement`, a navigation `links` list, a header (`title`, `tag`), and custom `headerSlot` and `footerSlot` regions.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    isOpen: false,
    title: 'BLUEPRINT WORKSPACE',
    tag: 'NAVIGATION',
    placement: 'left',
    closeLabel: 'Close navigation',
    hideCloseButton: false,
    links: SAMPLE_LINKS,
  },
  argTypes: {
    isOpen: {
      control: 'boolean',
      description: 'Controls the open/closed state of the side panel.',
    },
    title: {
      control: 'text',
      description: 'Primary heading in the drawer header (`DialogPrimitive.Title`).',
    },
    tag: {
      control: 'text',
      description: 'Top monospace label above the heading (e.g. `"NAVIGATION"`).',
    },
    placement: {
      control: 'inline-radio',
      options: ['left', 'right'],
      description: 'Screen edge from which the panel slides in (`left` or `right`).',
    },
    closeLabel: {
      control: 'text',
      description: 'Accessible `aria-label` for the close button.',
    },
    hideCloseButton: {
      control: 'boolean',
      description: 'Hides the close button (`X`) in the top-right corner of the header.',
    },
    links: {
      control: 'object',
      description:
        'Array of `DrawerNavLinkItem[]` navigation items (`id`, `label`, `icon`, `index`, `active`, `badge`, `href`).',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Drawer>;

function InteractiveDrawerDemo(args: DrawerProps): React.ReactElement {
  const [open, setOpen] = useState(args.isOpen);

  React.useEffect(() => {
    setOpen(args.isOpen);
  }, [args.isOpen]);

  return (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Drawer — Slide-over navigation panel (placement=&quot;{args.placement}&quot;)
        </Text>
        <Text variant="caption" tone="secondary">
          Click the button below to open the Drawer over the page via OverlayProvider.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Button variant="primary" onClick={() => setOpen(true)}>
            Open Drawer ({args.placement})
          </Button>
        </div>
        <Drawer
          {...args}
          isOpen={open}
          onClose={() => setOpen(false)}
          footerSlot={
            <div className={layoutStyles.row}>
              <Icon icon={Settings} size="xs" tone="muted" />
              <Text variant="mono" size="xs" tone="muted">
                BLUEPRINT.UI v2.0 // GRID 32PX
              </Text>
            </div>
          }
        />
      </div>
    </div>
  );
}

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `Drawer`. Click "Open Drawer" and configure `placement`, `title`, `tag`, `hideCloseButton`, and `links` in the Controls panel.',
      },
    },
  },
  render: (args) => <InteractiveDrawerDemo {...args} />,
};

export const Placement: Story = {
  name: 'placement (Control: placement)',
  args: {
    placement: 'right',
  },
  parameters: {
    controls: { include: ['placement'] },
    docs: {
      description: {
        story:
          '`placement` determines which screen edge the panel is anchored to: `left` (for primary navigation) or `right` (for inspectors and settings). Only the `placement` control is active.',
      },
    },
  },
  render: (args) => (
    <InteractiveDrawerDemo
      isOpen={false}
      onClose={() => undefined}
      placement={args.placement}
      title="CONFIGURATION INSPECTOR"
      tag="SYSTEM PANEL"
      links={SAMPLE_LINKS}
    />
  ),
};

export const TitleTagAndHideCloseButton: Story = {
  name: 'title, tag, closeLabel & hideCloseButton (Controls: title, tag, closeLabel, hideCloseButton)',
  args: {
    title: 'APPLICATION NAVIGATION',
    tag: 'CONTROL PLANE',
    closeLabel: 'Close side menu',
    hideCloseButton: false,
  },
  parameters: {
    controls: { include: ['title', 'tag', 'closeLabel', 'hideCloseButton'] },
    docs: {
      description: {
        story:
          '`title` and `tag` form the drawer header title block, while `hideCloseButton` and `closeLabel` configure the close button. Active controls: `title`, `tag`, `closeLabel`, and `hideCloseButton`.',
      },
    },
  },
  render: (args) => (
    <InteractiveDrawerDemo
      isOpen={false}
      onClose={() => undefined}
      title={args.title}
      tag={args.tag}
      closeLabel={args.closeLabel}
      hideCloseButton={args.hideCloseButton}
      links={SAMPLE_LINKS}
    />
  ),
};

export const Links: Story = {
  name: 'links (Control: links)',
  args: {
    links: SAMPLE_LINKS,
  },
  parameters: {
    controls: { include: ['links'] },
    docs: {
      description: {
        story:
          '`links` renders an indexed navigation list (`01`, `02`, ...) with icons, badges, and `→` indicators. Only the `links` control is active.',
      },
    },
  },
  render: (args) => (
    <InteractiveDrawerDemo
      isOpen={false}
      onClose={() => undefined}
      title="BLUEPRINT WORKSPACE"
      tag="NAVIGATION"
      links={args.links}
    />
  ),
};
