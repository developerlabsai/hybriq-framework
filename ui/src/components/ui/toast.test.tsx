import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import { ToastProvider, useToast } from './toast'

// Test component that uses the toast hook
function TestComponent() {
  const { success, error, warning, info } = useToast()

  return (
    <div>
      <button onClick={() => success('Success Title', 'Success description')}>
        Show Success
      </button>
      <button onClick={() => error('Error Title', 'Error description')}>
        Show Error
      </button>
      <button onClick={() => warning('Warning Title')}>Show Warning</button>
      <button onClick={() => info('Info Title')}>Show Info</button>
    </div>
  )
}

describe('Toast Component', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('should render children within ToastProvider', () => {
    render(
      <ToastProvider>
        <div data-testid="child">Child content</div>
      </ToastProvider>
    )

    expect(screen.getByTestId('child')).toBeInTheDocument()
  })

  it('should show success toast when triggered', async () => {
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    )

    fireEvent.click(screen.getByText('Show Success'))

    expect(screen.getByText('Success Title')).toBeInTheDocument()
    expect(screen.getByText('Success description')).toBeInTheDocument()
  })

  it('should show error toast when triggered', async () => {
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    )

    fireEvent.click(screen.getByText('Show Error'))

    expect(screen.getByText('Error Title')).toBeInTheDocument()
  })

  it('should show warning toast when triggered', async () => {
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    )

    fireEvent.click(screen.getByText('Show Warning'))

    expect(screen.getByText('Warning Title')).toBeInTheDocument()
  })

  it('should show info toast when triggered', async () => {
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    )

    fireEvent.click(screen.getByText('Show Info'))

    expect(screen.getByText('Info Title')).toBeInTheDocument()
  })

  it('should auto-dismiss toast after 4 seconds', async () => {
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    )

    fireEvent.click(screen.getByText('Show Success'))

    expect(screen.getByText('Success Title')).toBeInTheDocument()

    // Fast-forward 4 seconds
    act(() => {
      vi.advanceTimersByTime(4000)
    })

    expect(screen.queryByText('Success Title')).not.toBeInTheDocument()
  })

  it('should allow manual dismissal of toast', async () => {
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    )

    fireEvent.click(screen.getByText('Show Success'))

    expect(screen.getByText('Success Title')).toBeInTheDocument()

    // Find and click the close button
    const closeButtons = screen.getAllByRole('button')
    const closeButton = closeButtons.find(btn =>
      btn.querySelector('svg') && !btn.textContent?.includes('Show')
    )
    if (closeButton) {
      fireEvent.click(closeButton)
    }

    expect(screen.queryByText('Success Title')).not.toBeInTheDocument()
  })

  it('should show multiple toasts', async () => {
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    )

    fireEvent.click(screen.getByText('Show Success'))
    fireEvent.click(screen.getByText('Show Error'))

    expect(screen.getByText('Success Title')).toBeInTheDocument()
    expect(screen.getByText('Error Title')).toBeInTheDocument()
  })

  it('should throw error when useToast is used outside ToastProvider', () => {
    // Suppress console.error for this test
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    expect(() => {
      render(<TestComponent />)
    }).toThrow('useToast must be used within ToastProvider')

    consoleSpy.mockRestore()
  })
})
