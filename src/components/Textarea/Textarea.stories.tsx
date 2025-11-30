import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from './Textarea';
import { useState } from 'react';

const meta: Meta<typeof Textarea> = {
  title: 'Components/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  argTypes: {
    state: {
      control: 'select',
      options: ['default', 'error']
    },
    disabled: {
      control: 'boolean'
    },
    label: {
      control: 'text'
    },
    placeholder: {
      control: 'text'
    },
    description: {
      control: 'text'
    },
    maxlength: {
      control: 'number'
    },
    width: {
      control: 'text'
    },
    minHeight: {
      control: 'text'
    }
  }
};

export default meta;
type Story = StoryObj<typeof Textarea>;

// 기본 Textarea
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
      <Textarea
        label="Controlled Textarea"
        placeholder="타이핑해보세요"
        value={value}
        onChange={setValue}
        width="600px"
      />
      <p style={{ fontSize: '14px', color: '#6b7280' }}>
        Current value: <strong>{value || '(empty)'}</strong>
      </p>
      <p style={{ fontSize: '14px', color: '#6b7280' }}>
        Character count: <strong>{value.length}</strong>
      </p>
    </div>
  );
};

export const Controlled: Story = {
  render: () => <ControlledExample />
};

// State 별 한눈에 보기
export const States: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Textarea
        label="Default"
        placeholder="기본 상태"
        width="600px"
      />
      <Textarea
        label="Error"
        state="error"
        placeholder="에러 상태"
        description="올바른 형식이 아닙니다"
        width="600px"
      />
      <Textarea
        label="Disabled"
        disabled
        placeholder="비활성화 상태"
        width="600px"
      />
    </div>
  )
};

// Label 예시
export const WithLabel: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Textarea
        label="의견"
        placeholder="의견을 입력해주세요"
        width="600px"
      />
      <Textarea
        label="상세 설명"
        placeholder="상세 내용을 입력해주세요"
        description="최대한 자세히 작성해주세요"
        width="600px"
      />
      <Textarea
        placeholder="라벨 없는 입력"
        width="600px"
      />
    </div>
  )
};

// Description 예시
export const WithDescription: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Textarea
        label="일반 안내"
        placeholder="내용을 입력해주세요"
        description="일반적인 안내 메시지입니다"
        width="600px"
      />
      <Textarea
        label="에러 안내"
        state="error"
        placeholder="내용을 입력해주세요"
        description="필수 항목입니다. 내용을 입력해주세요"
        width="600px"
      />
    </div>
  )
};

// Maxlength 예시
const MaxlengthExample = () => {
  const [value, setValue] = useState('');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Textarea
        label="제목"
        placeholder="최대 100자까지 입력 가능"
        maxlength={100}
        value={value}
        onChange={setValue}
        width="600px"
      />
    </div>
  );
};

export const WithMaxlength: Story = {
  render: () => <MaxlengthExample />
};

// Description + Maxlength 조합
const DescriptionWithMaxlengthExample = () => {
  const [value, setValue] = useState('');
  return (
    <Textarea
      label="피드백"
      placeholder="피드백을 작성해주세요"
      description="건설적인 피드백을 부탁드립니다"
      maxlength={200}
      value={value}
      onChange={setValue}
      width="600px"
    />
  );
};

export const DescriptionWithMaxlength: Story = {
  render: () => <DescriptionWithMaxlengthExample />
};

// 높이 조절 예시
export const HeightExamples: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Textarea
        label="작은 높이 (80px)"
        placeholder="최소 높이가 80px"
        minHeight="80px"
        width="600px"
      />
      <Textarea
        label="기본 높이 (100px)"
        placeholder="기본 최소 높이는 100px"
        width="600px"
      />
      <Textarea
        label="큰 높이 (200px)"
        placeholder="최소 높이가 200px"
        minHeight="200px"
        width="600px"
      />
    </div>
  )
};

// 너비 예시
export const WidthExamples: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
      <Textarea
        label="전체 너비 (100%)"
        placeholder="부모 요소의 100% 너비"
        width="100%"
      />
      <Textarea
        label="고정 너비 (400px)"
        placeholder="고정된 너비 400px"
        width="400px"
      />
      <Textarea
        label="고정 너비 (600px)"
        placeholder="고정된 너비 600px"
        width="600px"
      />
    </div>
  )
};

// 실제 사용 예시 - 피드백 폼
const FeedbackFormExample = () => {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  return (
    <div
      style={{
        maxWidth: '700px',
        padding: '24px',
        border: '1px solid #e5e7eb',
        borderRadius: '8px'
      }}>
      <h2 style={{ marginBottom: '24px', fontSize: '24px', fontWeight: 700 }}>
        피드백 보내기
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <label
            htmlFor="subject"
            style={{
              display: 'block',
              marginBottom: '8px',
              fontSize: '14px',
              fontWeight: 600,
              color: '#4b5563'
            }}>
            제목
          </label>
          <input
            id="subject"
            type="text"
            placeholder="제목을 입력해주세요"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 16px',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '14px',
              outline: 'none'
            }}
          />
        </div>

        <Textarea
          label="메시지"
          placeholder="상세한 피드백을 작성해주세요"
          description="건설적인 피드백을 부탁드립니다"
          maxlength={500}
          value={message}
          onChange={setMessage}
          minHeight="150px"
          width="100%"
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
          피드백 제출
        </button>
      </div>
    </div>
  );
};

export const FeedbackForm: Story = {
  render: () => <FeedbackFormExample />
};

// 실제 사용 예시 - 댓글 작성
const CommentBoxExample = () => {
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState<string[]>([]);

  const handleSubmit = () => {
    if (comment.trim()) {
      setComments([...comments, comment]);
      setComment('');
    }
  };

  return (
    <div
      style={{
        maxWidth: '600px',
        padding: '24px',
        border: '1px solid #e5e7eb',
        borderRadius: '8px'
      }}>
      <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: 600 }}>
        댓글 작성
      </h3>

      <Textarea
        placeholder="댓글을 작성해주세요"
        description="존중하고 배려하는 댓글 문화를 만들어주세요"
        maxlength={300}
        value={comment}
        onChange={setComment}
        minHeight="120px"
        width="100%"
      />

      <button
        onClick={handleSubmit}
        disabled={!comment.trim()}
        style={{
          marginTop: '12px',
          padding: '10px 20px',
          backgroundColor: comment.trim() ? '#3b82f6' : '#e5e7eb',
          color: comment.trim() ? 'white' : '#9ca3af',
          border: 'none',
          borderRadius: '6px',
          fontSize: '14px',
          fontWeight: 600,
          cursor: comment.trim() ? 'pointer' : 'not-allowed'
        }}>
        댓글 등록
      </button>

      {comments.length > 0 && (
        <div style={{ marginTop: '24px' }}>
          <h4
            style={{
              marginBottom: '12px',
              fontSize: '14px',
              fontWeight: 600,
              color: '#6b7280'
            }}>
            댓글 목록 ({comments.length})
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {comments.map((c, index) => (
              <div
                key={index}
                style={{
                  padding: '12px',
                  backgroundColor: '#f9fafb',
                  borderRadius: '6px',
                  fontSize: '14px'
                }}>
                {c}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export const CommentBox: Story = {
  render: () => <CommentBoxExample />
};
