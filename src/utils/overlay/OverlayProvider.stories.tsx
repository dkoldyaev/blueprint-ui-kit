import { Button, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { AlertBanner } from '../../molecules/AlertBanner';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Overlay } from '../../molecules/Overlay';
import { OverlayProvider } from './OverlayProvider';

const meta: Meta<typeof OverlayProvider> = {
  title: 'Utils/Overlay/OverlayProvider',
  component: OverlayProvider,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Root overlay stacking context provider `OverlayProvider`. Isolates the application stacking context (`isolation: isolate` on `[data-ui-app-root]`) and mounts a single shared portal DOM container `[data-ui-overlay-root]` at the end of `document.body`. All overlays (`Overlay`, `Modal`, `Drawer`, `Select`, `Tooltip`) stack naturally in DOM mount order without `z-index` conflicts.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  argTypes: {
    children: {
      control: false,
      description: 'Application tree wrapped inside `[data-ui-app-root]`.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof OverlayProvider>;

function StackedOverlaysDemo(): React.ReactElement {
  const [firstOpen, setFirstOpen] = useState(false);
  const [secondOpen, setSecondOpen] = useState(false);

  return (
    <OverlayProvider>
      <div className={layoutStyles.propDocBox}>
        <div className={layoutStyles.propInfoHeader}>
          <Text variant="mono-label" tone="accent">
            OverlayProvider — Portal overlay provider without z-index conflicts
          </Text>
          <Text variant="caption" tone="secondary">
            Open the first and second overlays in sequence — the second automatically stacks above
            the first via DOM order inside [data-ui-overlay-root].
          </Text>
        </div>
        <div className={layoutStyles.propPreviewArea}>
          <div className={layoutStyles.row}>
            <Button variant="primary" onClick={() => setFirstOpen((p) => !p)}>
              {firstOpen ? 'Hide Overlay #1' : 'Open Overlay #1 (bottom-end)'}
            </Button>
            <Button variant="secondary" onClick={() => setSecondOpen((p) => !p)}>
              {secondOpen ? 'Hide Overlay #2' : 'Open Overlay #2 (top-end)'}
            </Button>
          </div>

          <Overlay isOpen={firstOpen} placement="bottom-end" onClose={() => setFirstOpen(false)}>
            <div className={layoutStyles.narrowBox}>
              <AlertBanner
                tone="info"
                title="OVERLAY #1 (DOM ORDER)"
                onDismiss={() => setFirstOpen(false)}
              >
                Mounted into [data-ui-overlay-root] first.
              </AlertBanner>
            </div>
          </Overlay>

          <Overlay isOpen={secondOpen} placement="top-end" onClose={() => setSecondOpen(false)}>
            <div className={layoutStyles.narrowBox}>
              <AlertBanner
                tone="success"
                title="OVERLAY #2 (DOM ORDER)"
                onDismiss={() => setSecondOpen(false)}
              >
                Mounted into [data-ui-overlay-root] second.
              </AlertBanner>
            </div>
          </Overlay>
        </div>
      </div>
    </OverlayProvider>
  );
}

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `OverlayProvider`. Shows how the shared portal container coordinates multiple floating overlays.',
      },
    },
  },
  render: () => <StackedOverlaysDemo />,
};

export const Children: Story = {
  name: 'children (Application Tree Wrapper)',
  parameters: {
    controls: { include: ['children'] },
    docs: {
      description: {
        story:
          '`children` wraps the application root inside `[data-ui-app-root]` with `isolation: isolate` and provides context for `useOverlayContainer()`.',
      },
    },
  },
  render: () => <StackedOverlaysDemo />,
};
