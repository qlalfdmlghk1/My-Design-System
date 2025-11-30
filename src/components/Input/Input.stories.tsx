import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';
import { useState } from 'react';

// 예시 아이콘 컴포넌트들
const UserIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor">
    <path
      fillRule="evenodd"
      d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
      clipRule="evenodd"
    />
  </svg>
);

const EmailIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor">
    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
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

const LockIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor">
    <path
      fillRule="evenodd"
      d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
      clipRule="evenodd"
    />
  </svg>
);

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg']
    },
    state: {
      control: 'select',
      options: ['default', 'error']
    },
    type: {
      control: 'select',
      options: ['text', 'password', 'email', 'number', 'tel']
    },
    disabled: {
      control: 'boolean'
    },
    isClear: {
      control: 'boolean'
    },
    isLabelEmphasis: {
      control: 'boolean'
    },
    label: {
      control: 'text'
    },
    placeholder: {
      control: 'text'
    },
    validation: {
      control: 'text'
    },
    width: {
      control: 'text'
    },
    maxlength: {
      control: 'number'
    },
    leftIcon: {
      control: false,
      description: 'Left icon component'
    },
    rightIcon: {
      control: false,
      description: 'Right icon component'
    }
  }
};

export default meta;
type Story = StoryObj<typeof Input>;

// 기본 Input
export const Default: Story = {
  args: {
    placeholder: '텍스트를 입력해주세요'
  }
};

// 제어된 컴포넌트 예제
const ControlledExample = () => {
  const [value, setValue] = useState('');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Input
        label="Controlled Input"
        placeholder="타이핑해보세요"
        value={value}
        onChange={setValue}
      />
      <p style={{ fontSize: '14px', color: '#6b7280' }}>
        Current value: <strong>{value || '(empty)'}</strong>
      </p>
    </div>
  );
};

export const Controlled: Story = {
  render: () => <ControlledExample />
};

// Size 별 한눈에 보기
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Input
        label="Small (SM)"
        size="sm"
        placeholder="Small input"
      />
      <Input
        label="Medium (MD)"
        size="md"
        placeholder="Medium input"
      />
      <Input
        label="Large (LG)"
        size="lg"
        placeholder="Large input"
      />
    </div>
  )
};

// State 별 한눈에 보기
export const States: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Input
        label="Default"
        placeholder="기본 상태"
      />
      <Input
        label="Error"
        state="error"
        placeholder="에러 상태"
        validation="올바른 형식이 아닙니다"
      />
      <Input
        label="Disabled"
        disabled
        placeholder="비활성화 상태"
      />
    </div>
  )
};

// Label 예시
export const Labels: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Input
        label="이름"
        placeholder="이름을 입력해주세요"
      />
      <Input
        label="이메일"
        isLabelEmphasis
        placeholder="이메일을 입력해주세요"
      />
      <Input placeholder="라벨 없는 입력" />
    </div>
  )
};

// Type 별 한눈에 보기
export const Types: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Input
        label="Text"
        type="text"
        placeholder="텍스트 입력"
      />
      <Input
        label="Password"
        type="password"
        placeholder="비밀번호 입력"
      />
      <Input
        label="Email"
        type="email"
        placeholder="이메일 입력"
      />
      <Input
        label="Number"
        type="number"
        placeholder="숫자 입력"
      />
      <Input
        label="Tel"
        type="tel"
        placeholder="전화번호 입력"
      />
    </div>
  )
};

// 아이콘 예시
export const WithIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>왼쪽 아이콘</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Input
            label="사용자명"
            placeholder="사용자명을 입력해주세요"
            leftIcon={<UserIcon />}
          />
          <Input
            label="이메일"
            type="email"
            placeholder="이메일을 입력해주세요"
            leftIcon={<EmailIcon />}
          />
          <Input
            label="검색"
            placeholder="검색어를 입력해주세요"
            leftIcon={<SearchIcon />}
          />
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>오른쪽 아이콘</h3>
        <Input
          label="비밀번호"
          type="password"
          placeholder="비밀번호를 입력해주세요"
          rightIcon={<LockIcon />}
          isClear={false}
        />
      </div>
    </div>
  )
};

// Clear 버튼 예시
export const ClearButton: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Input
        label="Clear 버튼 있음 (기본)"
        placeholder="입력 후 포커스 시 Clear 버튼 표시"
        isClear={true}
      />
      <Input
        label="Clear 버튼 없음"
        placeholder="Clear 버튼이 표시되지 않음"
        isClear={false}
      />
    </div>
  )
};

// Validation 예시
export const WithValidation: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Input
        label="이메일"
        type="email"
        placeholder="이메일을 입력해주세요"
        validation="올바른 이메일 형식입니다"
      />
      <Input
        label="비밀번호"
        type="password"
        state="error"
        placeholder="비밀번호를 입력해주세요"
        validation="비밀번호는 최소 8자 이상이어야 합니다"
      />
    </div>
  )
};

// Maxlength 예시
const MaxlengthExample = () => {
  const [value, setValue] = useState('');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Input
        label="제목"
        placeholder="최대 20자까지 입력 가능"
        maxlength={20}
        value={value}
        onChange={setValue}
      />
      <p style={{ fontSize: '14px', color: '#6b7280' }}>{value.length} / 20 characters</p>
    </div>
  );
};

export const WithMaxlength: Story = {
  render: () => <MaxlengthExample />
};

// Width 예시
export const WidthExamples: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
      <Input
        label="Auto Width (기본 280px)"
        placeholder="기본 너비"
      />
      <Input
        label="100% Width"
        placeholder="전체 너비"
        width="100%"
      />
      <Input
        label="400px Width"
        placeholder="고정 너비"
        width="400px"
      />
    </div>
  )
};

// 실제 사용 예시 - 로그인 폼
const LoginFormExample = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div
      style={{
        maxWidth: '400px',
        padding: '24px',
        border: '1px solid #e5e7eb',
        borderRadius: '8px'
      }}>
      <h2 style={{ marginBottom: '24px', fontSize: '24px', fontWeight: 700 }}>로그인</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Input
          label="이메일"
          type="email"
          placeholder="이메일을 입력해주세요"
          leftIcon={<EmailIcon />}
          value={email}
          onChange={setEmail}
          width="90%"
          isLabelEmphasis
        />
        <Input
          label="비밀번호"
          type="password"
          placeholder="비밀번호를 입력해주세요"
          leftIcon={<LockIcon />}
          value={password}
          onChange={setPassword}
          width="90%"
          isLabelEmphasis
          isClear={false}
        />
        <button
          style={{
            marginTop: '8px',
            padding: '12px',
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer'
          }}>
          로그인
        </button>
      </div>
    </div>
  );
};

export const LoginForm: Story = {
  render: () => <LoginFormExample />
};
