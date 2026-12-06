import { Icon, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useEffect, useState } from 'react';
import { TagsList, type TagsListProps } from './TagsList';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Tag } from 'lucide-react';

const ICON_MAP = {
  none: undefined,
  TagIcon: <Icon icon={Tag} size="2xs" />,
} as const;

const SAMPLE_TAGS = [
  'TypeScript',
  'React 19',
  'Storybook 10',
  'Design Systems',
  'Radix UI',
  'CSS Modules',
  'Vitest',
];

const meta: Meta<typeof TagsList> = {
  title: 'Components/TagsList/TagsList',
  component: TagsList,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'An editable tag and chip collection component `TagsList`. Renders a list of `<Badge>` elements inside a `<TokenList>` container with support for tag removal (`deletable`), inline tag creation via `<TagsList.Input>` (`addable`), automatic string splitting on input (`separator`, defaults to `","`), and collapsing long lists behind an interactive `+N` counter badge (`maxVisible`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    value: SAMPLE_TAGS,
    deletable: true,
    addable: true,
    maxVisible: undefined,
    separator: ',',
    variant: 'chip',
    size: 'sm',
    tone: 'neutral',
    placeholder: 'Add tag...',
  },
  argTypes: {
    value: {
      control: 'object',
      description: 'Array of tag strings.',
    },
    deletable: {
      control: 'boolean',
      description: 'Displays a remove button (`X`) on each badge.',
    },
    addable: {
      control: 'boolean',
      description: 'Renders an inline `<TagsListInput>` field for adding new tags.',
    },
    maxVisible: {
      control: { type: 'number', min: 1, max: 15, step: 1 },
      description:
        'Maximum number of visible tags before collapsing the rest into an interactive `+N` badge.',
    },
    separator: {
      control: 'text',
      description:
        'Delimiter character that immediately splits and commits typed tags (defaults to `","`).',
    },
    variant: {
      control: 'select',
      options: ['subtle', 'solid', 'outline', 'chip', 'counter', 'ghost'],
      description: 'Visual variant of the tag badges.',
    },
    size: {
      control: 'inline-radio',
      options: ['xs', 'sm', 'md', 'lg'],
      description: 'Size of the tag badges.',
    },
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
      description: 'Semantic color tone of the badges.',
    },
    icon: {
      control: 'select',
      options: Object.keys(ICON_MAP),
      mapping: ICON_MAP,
      description: 'Leading icon inside each badge.',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text for the inline add-tag input.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof TagsList>;

function ControlledTagsList(args: TagsListProps): React.ReactElement {
  const [tags, setTags] = useState<readonly string[]>(args.value);

  useEffect(() => {
    setTags(args.value);
  }, [args.value]);

  return (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          TagsList — Editable tag and token collection ({tags.length})
        </Text>
        <Text variant="caption" tone="secondary">
          Type a new tag followed by a comma or Enter, or remove an existing tag by clicking its
          close button.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <TagsList {...args} value={tags} onChange={setTags} />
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
          'Interactive demonstration of `TagsList`. Configure `deletable`, `addable`, `maxVisible`, `separator`, `variant`, `size`, `tone`, and `placeholder` via the Controls panel.',
      },
    },
  },
  render: (args) => <ControlledTagsList {...args} />,
};

export const DeletableAndAddable: Story = {
  name: 'deletable, addable, separator & placeholder (Controls: deletable, addable, separator, placeholder)',
  args: {
    deletable: true,
    addable: true,
    separator: ',',
    placeholder: 'Type comma-separated tags...',
  },
  parameters: {
    controls: { include: ['deletable', 'addable', 'separator', 'placeholder'] },
    docs: {
      description: {
        story:
          '`deletable` enables remove buttons on badges, while `addable` renders the `<TagsListInput>` field that splits typed input on `separator`. Active controls: `deletable`, `addable`, `separator`, and `placeholder`.',
      },
    },
  },
  render: (args) => (
    <ControlledTagsList
      value={['React 19', 'TypeScript', 'Node.js']}
      deletable={args.deletable}
      addable={args.addable}
      separator={args.separator}
      placeholder={args.placeholder}
      onChange={() => undefined}
    />
  ),
};

export const MaxVisible: Story = {
  name: 'maxVisible (Control: maxVisible)',
  args: {
    maxVisible: 4,
  },
  parameters: {
    controls: { include: ['maxVisible'] },
    docs: {
      description: {
        story:
          'When the tag count exceeds `maxVisible`, remaining items collapse behind an interactive `+N` badge that expands the full list on click. Only the `maxVisible` control is active.',
      },
    },
  },
  render: (args) => (
    <ControlledTagsList
      value={SAMPLE_TAGS}
      maxVisible={args.maxVisible}
      deletable={false}
      addable={false}
      onChange={() => undefined}
    />
  ),
};

export const VariantSizeToneAndIcon: Story = {
  name: 'variant, size, tone & icon (Controls: variant, size, tone, icon)',
  args: {
    variant: 'outline',
    size: 'xs',
    tone: 'accent',
    icon: ICON_MAP.TagIcon,
  },
  parameters: {
    controls: { include: ['variant', 'size', 'tone', 'icon'] },
    docs: {
      description: {
        story:
          '`variant`, `size`, `tone`, and `icon` are forwarded to each child `<Badge>` to style the tag collection. Active controls: `variant`, `size`, `tone`, and `icon`.',
      },
    },
  },
  render: (args) => (
    <ControlledTagsList
      value={['priority', 'core-platform', 'multi-region']}
      variant={args.variant}
      size={args.size}
      tone={args.tone}
      icon={args.icon}
      deletable
      addable={false}
      onChange={() => undefined}
    />
  ),
};
