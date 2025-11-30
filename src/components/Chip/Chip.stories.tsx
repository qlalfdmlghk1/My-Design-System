import type { Meta, StoryObj } from '@storybook/react';
import { Chip } from './Chip';

// 예시 아이콘 컴포넌트들
const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 13l4 4L19 7" />
  </svg>
);

const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);

const HeartIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const PlusIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 4v16m8-8H4" />
  </svg>
);

const InfoIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const SearchIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const XIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 6l12 12M6 18L18 6" />
  </svg>
);

const meta: Meta<typeof Chip> = {
  title: 'Components/Chip',
  component: Chip,
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'Chip에 표시될 텍스트'
    },
    size: {
      control: 'select',
      options: ['sm', 'md'],
      description: 'Chip의 크기'
    },
    shape: {
      control: 'select',
      options: ['rounded', 'rect'],
      description: 'Chip의 모양'
    },
    type: {
      control: 'select',
      options: ['hard', 'line', 'soft'],
      description: 'Chip의 타입'
    },
    variant: {
      control: 'select',
      options: ['blue', 'purple', 'cyan', 'yellow', 'green', 'red', 'grayblue', 'gray'],
      description: 'Chip의 색상 테마'
    },
    icon: {
      control: false,
      description: '아이콘 (ReactNode)'
    },
    width: {
      control: 'text',
      description: 'Chip의 너비'
    },
    isHover: {
      control: 'boolean',
      description: 'Hover 상태 활성화 (soft type에서만 적용)'
    }
  }
};

export default meta;
type Story = StoryObj<typeof Chip>;

// 기본 Chip
export const Default: Story = {
  args: {
    text: 'Chip'
  }
};

// Type 별 한눈에 보기
export const Types: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>Hard</h3>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <Chip text="Blue" type="hard" variant="blue" />
          <Chip text="Purple" type="hard" variant="purple" />
          <Chip text="Cyan" type="hard" variant="cyan" />
          <Chip text="Yellow" type="hard" variant="yellow" />
          <Chip text="Green" type="hard" variant="green" />
          <Chip text="Red" type="hard" variant="red" />
          <Chip text="GrayBlue" type="hard" variant="grayblue" />
          <Chip text="Gray" type="hard" variant="gray" />
        </div>
      </div>
      <div>
        <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>Line</h3>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <Chip text="Blue" type="line" variant="blue" />
          <Chip text="Purple" type="line" variant="purple" />
          <Chip text="Cyan" type="line" variant="cyan" />
          <Chip text="Yellow" type="line" variant="yellow" />
          <Chip text="Green" type="line" variant="green" />
          <Chip text="Red" type="line" variant="red" />
          <Chip text="GrayBlue" type="line" variant="grayblue" />
          <Chip text="Gray" type="line" variant="gray" />
        </div>
      </div>
      <div>
        <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>Soft</h3>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <Chip text="Blue" type="soft" variant="blue" />
          <Chip text="Purple" type="soft" variant="purple" />
          <Chip text="Cyan" type="soft" variant="cyan" />
          <Chip text="Yellow" type="soft" variant="yellow" />
          <Chip text="Green" type="soft" variant="green" />
          <Chip text="Red" type="soft" variant="red" />
          <Chip text="GrayBlue" type="soft" variant="grayblue" />
          <Chip text="Gray" type="soft" variant="gray" />
        </div>
      </div>
    </div>
  )
};

// Size 별 한눈에 보기
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <Chip text="Small" size="sm" />
      <Chip text="Medium" size="md" />
    </div>
  )
};

// Shape 별 한눈에 보기
export const Shapes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <Chip text="Rounded" shape="rounded" />
      <Chip text="Rectangle" shape="rect" />
    </div>
  )
};

// 아이콘 Chip
export const WithIcon: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>Hard with Icons</h3>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <Chip text="Check" type="hard" variant="blue" icon={<CheckIcon />} />
          <Chip text="Star" type="hard" variant="purple" icon={<StarIcon />} />
          <Chip text="Heart" type="hard" variant="red" icon={<HeartIcon />} />
          <Chip text="Plus" type="hard" variant="green" icon={<PlusIcon />} />
        </div>
      </div>
      <div>
        <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>Line with Icons</h3>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <Chip text="Info" type="line" variant="cyan" icon={<InfoIcon />} />
          <Chip text="Search" type="line" variant="gray" icon={<SearchIcon />} />
          <Chip text="Close" type="line" variant="red" icon={<XIcon />} />
        </div>
      </div>
      <div>
        <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>Soft with Icons</h3>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <Chip text="Check" type="soft" variant="blue" icon={<CheckIcon />} />
          <Chip text="Star" type="soft" variant="yellow" icon={<StarIcon />} />
          <Chip text="Heart" type="soft" variant="red" icon={<HeartIcon />} />
        </div>
      </div>
    </div>
  )
};

// Hover 상태
export const HoverState: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <p style={{ fontSize: '14px', color: '#666' }}>
        Soft 타입의 Blue variant에서 hover 상태를 지원합니다.
      </p>
      <div style={{ display: 'flex', gap: '8px' }}>
        <Chip text="Hover me" type="soft" variant="blue" isHover={true} />
        <Chip text="No hover" type="soft" variant="blue" isHover={false} />
      </div>
    </div>
  )
};

// Width 예시
export const WidthExamples: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
      <Chip text="Auto Width (기본)" />
      <Chip text="200px Width" width="200px" />
      <Chip text="100% Width" width="100%" />
    </div>
  )
};

// 다양한 조합 예시
export const Combinations: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>Small + Rounded</h3>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <Chip text="Tag" size="sm" shape="rounded" type="hard" variant="blue" />
          <Chip text="Label" size="sm" shape="rounded" type="line" variant="green" icon={<CheckIcon />} />
          <Chip text="Badge" size="sm" shape="rounded" type="soft" variant="purple" icon={<StarIcon />} />
        </div>
      </div>
      <div>
        <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>Medium + Rectangle</h3>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <Chip text="Category" size="md" shape="rect" type="hard" variant="cyan" />
          <Chip text="Status" size="md" shape="rect" type="line" variant="yellow" icon={<InfoIcon />} />
          <Chip text="Filter" size="md" shape="rect" type="soft" variant="gray" icon={<SearchIcon />} />
        </div>
      </div>
    </div>
  )
};
