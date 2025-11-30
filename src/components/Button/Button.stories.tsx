import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

// 예시 아이콘 컴포넌트들
const PlusIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor">
    <path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" />
  </svg>
);

const SearchIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor">
    <path
      fillRule="evenodd"
      d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
      clipRule="evenodd"
    />
  </svg>
);

const ArrowRightIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor">
    <path
      fillRule="evenodd"
      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
      clipRule="evenodd"
    />
  </svg>
);

const TrashIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor">
    <path
      fillRule="evenodd"
      d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
      clipRule="evenodd"
    />
  </svg>
);

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['solid', 'subtle', 'outline', 'ghost']
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg']
    },
    color: {
      control: 'select',
      options: ['primary', 'gray', 'red']
    },
    state: {
      control: 'select',
      options: ['default', 'hover', 'active', 'disabled']
    },
    width: {
      control: 'text'
    },
    leftIcon: {
      control: false,
      description: 'Left icon component'
    },
    rightIcon: {
      control: false,
      description: 'Right icon component'
    },
    onClick: { action: 'clicked' }
  }
};

export default meta;
type Story = StoryObj<typeof Button>;

// 기본 버튼
export const Default: Story = {
  args: {
    label: 'Button'
  }
};

// Type 별 한눈에 보기
export const Types: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>Solid</h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button
            label="Primary"
            type="solid"
            color="primary"
          />
          <Button
            label="Gray"
            type="solid"
            color="gray"
          />
          <Button
            label="Red"
            type="solid"
            color="red"
          />
        </div>
      </div>
      <div>
        <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>Subtle</h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button
            label="Primary"
            type="subtle"
            color="primary"
          />
          <Button
            label="Gray"
            type="subtle"
            color="gray"
          />
          <Button
            label="Red"
            type="subtle"
            color="red"
          />
        </div>
      </div>
      <div>
        <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>Outline</h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button
            label="Primary"
            type="outline"
            color="primary"
          />
          <Button
            label="Gray"
            type="outline"
            color="gray"
          />
          <Button
            label="Red"
            type="outline"
            color="red"
          />
        </div>
      </div>
      <div>
        <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>Ghost</h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button
            label="Primary"
            type="ghost"
            color="primary"
          />
          <Button
            label="Gray"
            type="ghost"
            color="gray"
          />
          <Button
            label="Red"
            type="ghost"
            color="red"
          />
        </div>
      </div>
    </div>
  )
};

// Size 별 한눈에 보기
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <Button
        label="XS"
        size="xs"
      />
      <Button
        label="SM"
        size="sm"
      />
      <Button
        label="MD"
        size="md"
      />
      <Button
        label="LG"
        size="lg"
      />
    </div>
  )
};

// State 별 한눈에 보기
export const States: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px' }}>
      <Button
        label="Default"
        state="default"
      />
      <Button
        label="Active"
        state="active"
      />
      <Button
        label="Disabled"
        state="disabled"
      />
    </div>
  )
};

// Width 예시
export const WidthExamples: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
      <Button label="Auto Width (기본)" />
      <Button
        label="100% Width"
        width="100%"
      />
      <Button
        label="200px Width"
        width="200px"
      />
    </div>
  )
};

// 아이콘 버튼 예시
export const IconButtons: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>
          텍스트 + 왼쪽 아이콘
        </h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button
            label="Add Item"
            leftIcon={<PlusIcon />}
          />
          <Button
            label="Search"
            leftIcon={<SearchIcon />}
            type="outline"
            color="gray"
          />
          <Button
            label="Delete"
            leftIcon={<TrashIcon />}
            type="solid"
            color="red"
          />
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>
          텍스트 + 오른쪽 아이콘
        </h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button
            label="Next"
            rightIcon={<ArrowRightIcon />}
          />
          <Button
            label="Continue"
            rightIcon={<ArrowRightIcon />}
            type="outline"
          />
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>
          아이콘만 (Type별)
        </h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button
            leftIcon={<PlusIcon />}
            type="solid"
            color="primary"
          />
          <Button
            leftIcon={<SearchIcon />}
            type="subtle"
            color="gray"
          />
          <Button
            leftIcon={<TrashIcon />}
            type="outline"
            color="red"
          />
          <Button
            leftIcon={<PlusIcon />}
            type="ghost"
            color="primary"
          />
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>
          아이콘 버튼 (Size별)
        </h3>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <Button
            leftIcon={<PlusIcon />}
            size="xs"
          />
          <Button
            leftIcon={<PlusIcon />}
            size="sm"
          />
          <Button
            leftIcon={<PlusIcon />}
            size="md"
          />
          <Button
            leftIcon={<PlusIcon />}
            size="lg"
          />
        </div>
      </div>
    </div>
  )
};
