import type { Meta, StoryObj } from '@storybook/react';
import { Select } from './Select';
import { useState } from 'react';

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'normal', 'large']
    },
    invalid: {
      control: 'boolean'
    },
    disabled: {
      control: 'boolean'
    }
  }
};

export default meta;
type Story = StoryObj<typeof Select>;

// ─── Mock Data ──────────────────────────────────────────────

const simpleOptions = [
  { label: 'Option 1', value: 1 },
  { label: 'Option 2', value: 2 },
  { label: 'Option 3', value: 3 },
  { label: 'Option 4', value: 4 },
  { label: 'Option 5', value: 5 }
];

const nestedOptions = [
  { label: 'Category 1', value: 'cat1' },
  {
    label: 'Category 2',
    value: 'cat2',
    children: [
      { label: 'Subcategory 2-1', value: 'cat2-1' },
      { label: 'Subcategory 2-2', value: 'cat2-2' },
      { label: 'Subcategory 2-3', value: 'cat2-3' }
    ]
  },
  { label: 'Category 3', value: 'cat3' },
  {
    label: 'Category 4',
    value: 'cat4',
    children: [
      { label: 'Subcategory 4-1', value: 'cat4-1' },
      { label: 'Subcategory 4-2', value: 'cat4-2' }
    ]
  }
];

const longOptions = [
  { label: 'Very Long Option Label That Might Need to Be Truncated', value: 1 },
  { label: 'Short', value: 2 },
  { label: 'Another Very Long Option Label That Should Overflow', value: 3 },
  { label: 'Medium Length Option', value: 4 }
];

// ─── Basic Stories ──────────────────────────────────────────

export const Default: Story = {
  args: {
    options: simpleOptions,
    placeholder: 'Select an option'
  }
};

export const WithLabel: Story = {
  args: {
    label: 'Select Label',
    options: simpleOptions,
    placeholder: 'Choose one'
  }
};

export const WithDefaultValue: Story = {
  args: {
    label: 'Preselected',
    options: simpleOptions,
    value: 2,
    placeholder: 'Select an option'
  }
};

// ─── Size Variations ────────────────────────────────────────

export const Small: Story = {
  args: {
    label: 'Small Select',
    options: simpleOptions,
    size: 'small',
    placeholder: 'Select...'
  }
};

export const Normal: Story = {
  args: {
    label: 'Normal Select',
    options: simpleOptions,
    size: 'normal',
    placeholder: 'Select...'
  }
};

export const Large: Story = {
  args: {
    label: 'Large Select',
    options: simpleOptions,
    size: 'large',
    placeholder: 'Select...'
  }
};

// ─── Width Variations ───────────────────────────────────────

export const CustomWidth: Story = {
  args: {
    label: 'Custom Width',
    options: simpleOptions,
    width: '300px',
    placeholder: 'Select an option'
  }
};

export const FullWidth: Story = {
  args: {
    label: 'Full Width',
    options: simpleOptions,
    width: '100%',
    placeholder: 'Select an option'
  },
  decorators: [
    (Story) => (
      <div style={{ width: '400px' }}>
        <Story />
      </div>
    )
  ]
};

// ─── States ─────────────────────────────────────────────────

export const Invalid: Story = {
  args: {
    label: 'Invalid Select',
    options: simpleOptions,
    invalid: true,
    placeholder: 'This field has an error'
  }
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Select',
    options: simpleOptions,
    disabled: true,
    value: 2
  }
};

// ─── Nested Options (2-Depth) ───────────────────────────────

export const NestedOptions: Story = {
  args: {
    label: 'Categories',
    options: nestedOptions,
    placeholder: 'Select a category'
  }
};

export const NestedWithSelected: Story = {
  args: {
    label: 'Categories',
    options: nestedOptions,
    value: 'cat2-2',
    placeholder: 'Select a category'
  }
};

// ─── Long Text ──────────────────────────────────────────────

export const LongText: Story = {
  args: {
    label: 'Long Labels',
    options: longOptions,
    width: '200px',
    placeholder: 'Select an option'
  }
};

// ─── Interactive Examples ───────────────────────────────────

const InteractiveExample = () => {
  const [value1, setValue1] = useState<string | number | null>(null);
  const [value2, setValue2] = useState<string | number | null>('cat2-1');

  return (
    <div style={{ display: 'flex', gap: '24px', flexDirection: 'column' }}>
      <div>
        <h4 style={{ marginBottom: '16px' }}>Simple Select</h4>
        <Select
          label="Choose an option"
          options={simpleOptions}
          value={value1}
          onChange={setValue1}
          placeholder="Select..."
        />
        <p style={{ marginTop: '8px', fontSize: '14px', color: '#666' }}>
          Selected value: {value1 ?? 'none'}
        </p>
      </div>

      <div>
        <h4 style={{ marginBottom: '16px' }}>Nested Select</h4>
        <Select
          label="Choose a category"
          options={nestedOptions}
          value={value2}
          onChange={setValue2}
          placeholder="Select..."
        />
        <p style={{ marginTop: '8px', fontSize: '14px', color: '#666' }}>
          Selected value: {value2 ?? 'none'}
        </p>
      </div>
    </div>
  );
};

export const Interactive: Story = {
  render: () => <InteractiveExample />,
  parameters: {
    layout: 'centered'
  }
};

// ─── Multiple Selects ───────────────────────────────────────

const MultipleSizesExample = () => {
  return (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end' }}>
      <Select
        label="Small"
        options={simpleOptions}
        size="small"
        placeholder="Small"
      />
      <Select
        label="Normal"
        options={simpleOptions}
        size="normal"
        placeholder="Normal"
      />
      <Select
        label="Large"
        options={simpleOptions}
        size="large"
        placeholder="Large"
      />
    </div>
  );
};

export const MultipleSizes: Story = {
  render: () => <MultipleSizesExample />,
  parameters: {
    layout: 'centered'
  }
};

// ─── Comparison ─────────────────────────────────────────────

const ComparisonExample = () => {
  return (
    <div style={{ display: 'flex', gap: '16px', flexDirection: 'column' }}>
      <Select
        label="Normal State"
        options={simpleOptions}
        value={1}
        placeholder="Select..."
      />
      <Select
        label="Invalid State"
        options={simpleOptions}
        value={2}
        invalid
        placeholder="Select..."
      />
      <Select
        label="Disabled State"
        options={simpleOptions}
        value={3}
        disabled
        placeholder="Select..."
      />
    </div>
  );
};

export const Comparison: Story = {
  render: () => <ComparisonExample />,
  parameters: {
    layout: 'centered'
  }
};
