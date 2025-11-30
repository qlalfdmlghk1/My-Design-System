import type { Meta, StoryObj } from '@storybook/react';
import { Toast } from './Toast';
import { ToastProvider, useToast } from '../../shared/contexts/ToastContext';
import { ToastContainer } from './ToastContainer';
import { Button } from '../Button/Button';

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof Toast>;

// Individual Toast component stories
export const Success: Story = {
  args: {
    id: '1',
    type: 'success',
    title: 'Success',
    description: 'Your action was completed successfully!',
    onClose: () => console.log('Toast closed')
  }
};

export const Error: Story = {
  args: {
    id: '2',
    type: 'error',
    title: 'Error',
    description: 'Something went wrong. Please try again.',
    onClose: () => console.log('Toast closed')
  }
};

export const Warning: Story = {
  args: {
    id: '3',
    type: 'warning',
    title: 'Warning',
    description: 'Please check your input before proceeding.',
    onClose: () => console.log('Toast closed')
  }
};

export const Info: Story = {
  args: {
    id: '4',
    type: 'info',
    title: 'Information',
    description: 'Here is some helpful information for you.',
    onClose: () => console.log('Toast closed')
  }
};

// Interactive example with ToastProvider and ToastContainer
const ToastExample = () => {
  const { showToast } = useToast();

  return (
    <div style={{ display: 'flex', gap: '12px', flexDirection: 'column' }}>
      <h3>Click buttons to show toasts:</h3>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <Button
          label="Show Success"
          color="primary"
          onClick={() =>
            showToast('success', 'Success!', 'Your action was completed successfully.')
          }
        />
        <Button
          label="Show Error"
          color="red"
          onClick={() => showToast('error', 'Error!', 'Something went wrong. Please try again.')}
        />
        <Button
          label="Show Warning"
          color="gray"
          onClick={() =>
            showToast('warning', 'Warning!', 'Please check your input before proceeding.')
          }
        />
        <Button
          label="Show Info"
          color="primary"
          onClick={() => showToast('info', 'Info', 'Here is some helpful information.')}
        />
      </div>
      <ToastContainer />
    </div>
  );
};

export const Interactive: Story = {
  render: () => (
    <ToastProvider>
      <ToastExample />
    </ToastProvider>
  ),
  parameters: {
    layout: 'centered'
  }
};

// Long text example
export const LongText: Story = {
  args: {
    id: '5',
    type: 'info',
    title: 'Very Long Title That Might Wrap to Multiple Lines',
    description:
      'This is a very long description that demonstrates how the toast component handles lengthy text content. It should wrap properly and maintain good readability even with lots of content.',
    onClose: () => console.log('Toast closed')
  }
};
