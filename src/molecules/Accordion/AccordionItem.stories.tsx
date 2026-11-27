import { Accordion, type AccordionItemProps } from './Accordion';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AccordionItemComponent } from './AccordionItemComponent';
import layoutStyles from '../../stories/StoryLayout.module.css';
import React from 'react';
import { Text } from '../../atoms';

const meta: Meta<typeof AccordionItemComponent> = {
  title: 'Components/Accordion/AccordionItem',
  component: AccordionItemComponent,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Individual accordion row subcomponent `Accordion.Item` (`AccordionItemComponent`). Used in compound `<Accordion>` composition to render the row header (`title`), leading marker (`bullet`), right action hint (`actionLabel`), chevron icon, and expandable content region (`content` / `children`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    id: 'demo-item',
    title: 'Verified experience building React 19 component libraries',
    content:
      'Detailed verification notes quantized to the 32px Blueprint Grid.',
    actionLabel: 'Details',
    bullet: true,
    disabled: false,
  },
  argTypes: {
    id: {
      control: 'text',
      description: 'Unique identifier of the item within its parent `<Accordion>`.',
    },
    title: {
      control: 'text',
      description: 'Title displayed in the accordion row header.',
    },
    content: {
      control: 'text',
      description: 'Expandable body content of the item (alternative to `children`).',
    },
    actionLabel: {
      control: 'text',
      description: 'Individual right-side toggle hint text next to the chevron icon.',
    },
    bullet: {
      control: 'boolean',
      description: 'Displays a leading `•` marker (or custom ReactNode) before the title.',
    },
    disabled: {
      control: 'boolean',
      description: 'Locks expanding and collapsing of the item (`aria-disabled="true"`).',
    },
  },
};

export default meta;
type Story = StoryObj<typeof AccordionItemComponent>;

function WrappedAccordionItem(args: AccordionItemProps): React.ReactElement {
  return (
    <Accordion defaultExpandedIds={[args.id]}>
      <Accordion.Item {...args} />
    </Accordion>
  );
}

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `Accordion.Item`. Configure `title`, `content`, `actionLabel`, `bullet`, and `disabled` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Accordion.Item — Individual expandable accordion item (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Rendered within an &lt;Accordion&gt; context.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <WrappedAccordionItem {...args} />
      </div>
    </div>
  ),
};

export const PropTitleAndContent: Story = {
  name: 'title & content (Controls: title, content)',
  args: {
    id: 'title-content-demo',
    title: 'Specification: Vite 8 and Storybook 10 build pipeline',
    content: 'Includes 3 production packages configured with Vite and documented in Storybook.',
  },
  parameters: {
    controls: { include: ['title', 'content'] },
    docs: {
      description: {
        story:
          'The `title` prop is rendered in the always-visible row header, while `content` is rendered inside the expandable `role="region"` panel. If both `content` and `children` are omitted, the item renders as a static row without a toggle chevron. Only `title` and `content` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          title &amp; content — Controls: [title, content]
        </Text>
        <Text variant="caption" tone="secondary">
          Comparison of an expandable item (with content) and a static item (without content):
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Accordion defaultExpandedIds={['title-content-demo']}>
          <Accordion.Item id="title-content-demo" title={args.title} content={args.content} />
          <Accordion.Item
            id="static-item"
            title="Static item without content (non-clickable and no chevron)"
          />
        </Accordion>
      </div>
    </div>
  ),
};

export const PropActionLabelAndBullet: Story = {
  name: 'actionLabel & bullet (Controls: actionLabel, bullet)',
  args: {
    id: 'action-bullet-demo',
    actionLabel: 'Show details',
    bullet: true,
  },
  parameters: {
    controls: { include: ['actionLabel', 'bullet'] },
    docs: {
      description: {
        story:
          'The `actionLabel` prop overrides the text next to the chevron, while `bullet` toggles the leading bullet marker for that specific item. Only `actionLabel` and `bullet` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          actionLabel &amp; bullet — Controls: [actionLabel, bullet]
        </Text>
        <Text variant="caption" tone="secondary">
          Edit actionLabel and toggle bullet in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <WrappedAccordionItem
          id="action-bullet-demo"
          title="Individual marker and expand action label"
          content="Detailed explanation for this item."
          actionLabel={args.actionLabel}
          bullet={args.bullet}
        />
      </div>
    </div>
  ),
};

export const PropDisabled: Story = {
  name: 'disabled (Control: disabled)',
  args: {
    id: 'disabled-demo',
    disabled: true,
  },
  parameters: {
    controls: { include: ['disabled'] },
    docs: {
      description: {
        story:
          'The `disabled` prop prevents mouse clicks and `Enter`/`Space` keyboard activation on the row header. Only `disabled` is exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          disabled (boolean) — Controls: [disabled]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle disabled in the Controls panel to unlock the item:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Accordion>
          <Accordion.Item
            id="disabled-demo"
            title="Disabled accordion item (disabled)"
            content="This content cannot be expanded or collapsed while disabled=true."
            disabled={args.disabled}
          />
        </Accordion>
      </div>
    </div>
  ),
};
