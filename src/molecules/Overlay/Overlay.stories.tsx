import { Button, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Overlay, type OverlayProps } from './Overlay';
import React, { useRef, useState } from 'react';
import { AlertBanner } from '../AlertBanner';
import layoutStyles from '../../stories/StoryLayout.module.css';

const meta: Meta<typeof Overlay> = {
  title: 'Components/Overlay',
  component: Overlay,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Universal portal overlay molecule `Overlay` built on top of `<OverlayProvider>`. Supports both fixed viewport placement (`center`, corners, and edges) and DOM anchor positioning (`anchorRef` via `@floating-ui/react-dom`) without relying on `z-index` — stacking order is determined purely by chronological DOM mounting order inside `[data-ui-overlay-root]`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    isOpen: false,
    placement: 'bottom-end',
    offsetPx: 4,
    backdrop: false,
  },
  argTypes: {
    isOpen: {
      control: 'boolean',
      description: 'Controls visibility of the portal overlay.',
    },
    placement: {
      control: 'select',
      options: [
        'center',
        'top-start',
        'top-center',
        'top-end',
        'bottom-start',
        'bottom-center',
        'bottom-end',
        'stretch-left',
        'stretch-right',
        'top',
        'bottom',
        'left',
        'right',
      ],
      description: 'Overlay placement relative to the viewport or `anchorRef`.',
    },
    offsetPx: {
      control: { type: 'number', min: 0, max: 32, step: 2 },
      description:
        'Distance in pixels from the anchor element (`anchorRef`) when using Floating UI.',
    },
    backdrop: {
      control: 'boolean',
      description: 'Renders a dimming backdrop behind the overlay in viewport mode.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Overlay>;

function InteractiveViewportOverlay(args: OverlayProps): React.ReactElement {
  const [open, setOpen] = useState(args.isOpen);

  React.useEffect(() => {
    setOpen(args.isOpen);
  }, [args.isOpen]);

  return (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Overlay — Zero-z-index portal overlay (placement=&quot;{args.placement}&quot;)
        </Text>
        <Text variant="caption" tone="secondary">
          Click the button below or toggle isOpen in Controls to open the overlay.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Button variant="primary" onClick={() => setOpen((prev) => !prev)}>
            {open ? 'Close Overlay' : 'Open Overlay'}
          </Button>
        </div>
        <Overlay {...args} isOpen={open} onClose={() => setOpen(false)}>
          <div className={layoutStyles.narrowBox}>
            <AlertBanner
              tone="success"
              title={`OVERLAY (${args.placement})`}
              onDismiss={() => setOpen(false)}
            >
              Rendered via portal in OverlayProvider. Press Esc or click the close icon to dismiss.
            </AlertBanner>
          </div>
        </Overlay>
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
          'Base interactive demonstration of `Overlay`. Configure `placement`, `backdrop`, and `isOpen` via the Controls panel.',
      },
    },
  },
  render: (args) => <InteractiveViewportOverlay {...args} />,
};

export const PropPlacementAndBackdrop: Story = {
  name: 'placement & backdrop (Controls: placement, backdrop)',
  args: {
    isOpen: false,
    placement: 'center',
    backdrop: true,
  },
  parameters: {
    controls: { include: ['placement', 'backdrop'] },
    docs: {
      description: {
        story:
          'The `placement` prop sets the viewport anchor point (`center`, `bottom-end`, `top-end`, etc.), while `backdrop` enables a click-to-dismiss dimming backdrop. Only `placement` and `backdrop` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <InteractiveViewportOverlay
      isOpen={false}
      placement={args.placement}
      backdrop={args.backdrop}
      onClose={() => undefined}
    >
      {null}
    </InteractiveViewportOverlay>
  ),
};

function AnchoredOverlayDemo(args: OverlayProps): React.ReactElement {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          anchorRef &amp; offsetPx — Controls: [placement, offsetPx]
        </Text>
        <Text variant="caption" tone="secondary">
          When anchorRef is passed, the overlay positions itself relative to the trigger button with
          offsetPx ({args.offsetPx}px).
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Button ref={triggerRef} variant="secondary" onClick={() => setOpen((prev) => !prev)}>
            {open ? 'Hide Popover (anchorRef)' : 'Open Popover at Trigger (anchorRef)'}
          </Button>
        </div>
        <Overlay
          isOpen={open}
          anchorRef={triggerRef}
          placement={args.placement ?? 'bottom-start'}
          offsetPx={args.offsetPx}
          onClose={() => setOpen(false)}
        >
          <div className={layoutStyles.box}>
            <div className={layoutStyles.stackSm}>
              <Text variant="mono-label" tone="accent">
                ANCHORED POPOVER MENU
              </Text>
              <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>
                Edit Column
              </Button>
              <Button size="sm" variant="ghost" tone="danger" onClick={() => setOpen(false)}>
                Delete Column
              </Button>
            </div>
          </div>
        </Overlay>
      </div>
    </div>
  );
}

export const PropAnchorRefAndOffsetPx: Story = {
  name: 'anchorRef & offsetPx (Controls: placement, offsetPx)',
  args: {
    placement: 'bottom-start',
    offsetPx: 6,
  },
  parameters: {
    controls: { include: ['placement', 'offsetPx'] },
    docs: {
      description: {
        story:
          'The `anchorRef` prop enables anchored popover positioning relative to a DOM element with automatic `flip()` and `shift()` collision handling. Only `placement` and `offsetPx` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <AnchoredOverlayDemo
      isOpen={false}
      placement={args.placement}
      offsetPx={args.offsetPx}
      onClose={() => undefined}
    >
      {null}
    </AnchoredOverlayDemo>
  ),
};
