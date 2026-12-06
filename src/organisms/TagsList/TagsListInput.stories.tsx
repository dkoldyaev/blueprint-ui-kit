import { Badge, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { TagsListInput, type TagsListInputProps } from './TagsListInput';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { TokenList } from '../../molecules';

const meta: Meta<typeof TagsListInput> = {
  title: 'Components/TagsList/TagsListInput',
  component: TagsListInput,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Inline tag creation input subcomponent `TagsListInput` (`TagsList.Input`). Built on the `<Input>` atom with automatic string splitting by `separator` (e.g. `","`), committing tags on `Enter` or focus blur (`onBlur`), and canceling on `Escape` (`onCancel`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    separator: ',',
    placeholder: 'Add tag (Enter or comma)...',
    disabled: false,
  },
  argTypes: {
    separator: {
      control: 'text',
      description:
        'Delimiter character that immediately commits preceding text to `onCommit` when typed.',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text when empty and `aria-label` of the input.',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables text input.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof TagsListInput>;

function InteractiveTagsInputDemo(args: TagsListInputProps): React.ReactElement {
  const [committed, setCommitted] = useState<string[]>(['React 19', 'TypeScript']);

  const handleCommit = (newTags: readonly string[]) => {
    setCommitted((prev) => {
      const next = [...prev];
      for (const item of newTags) {
        if (!next.includes(item)) {
          next.push(item);
        }
      }
      return next;
    });
  };

  return (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          TagsListInput — Inline tag input with automatic separator splitting
        </Text>
        <Text variant="caption" tone="secondary">
          Type multiple tags separated by &quot;{args.separator}&quot; or press Enter:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <TokenList>
          {committed.map((tag) => (
            <Badge key={tag} variant="chip" size="sm" tone="accent">
              {tag}
            </Badge>
          ))}
          <TagsListInput {...args} onCommit={handleCommit} />
        </TokenList>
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
          'Interactive demonstration of `TagsListInput`. Type in the input and test `separator`, `placeholder`, and `disabled` via the Controls panel.',
      },
    },
  },
  render: (args) => <InteractiveTagsInputDemo {...args} />,
};

export const SeparatorAndPlaceholder: Story = {
  name: 'separator & placeholder (Controls: separator, placeholder)',
  args: {
    separator: ';',
    placeholder: 'Type tags separated by semicolon (;)',
  },
  parameters: {
    controls: { include: ['separator', 'placeholder'] },
    docs: {
      description: {
        story:
          '`separator` allows specifying any delimiter character (e.g. `","`, `";"`, `" "`) that immediately commits a tag when typed. Active controls: `separator` and `placeholder`.',
      },
    },
  },
  render: (args) => (
    <InteractiveTagsInputDemo
      separator={args.separator}
      placeholder={args.placeholder}
      onCommit={() => undefined}
    />
  ),
};

export const Disabled: Story = {
  name: 'disabled (Control: disabled)',
  args: {
    disabled: true,
  },
  parameters: {
    controls: { include: ['disabled'] },
    docs: {
      description: {
        story: '`disabled` prevents entering new tags. Only the `disabled` control is active.',
      },
    },
  },
  render: (args) => (
    <InteractiveTagsInputDemo
      separator=","
      placeholder="Input disabled"
      disabled={args.disabled}
      onCommit={() => undefined}
    />
  ),
};
