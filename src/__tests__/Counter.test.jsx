import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Counter from '../components/Counter'

describe('Counter', () => {
  it('starts at 0', () => {
    render(<Counter />)
    expect(screen.getByTestId('count-display')).toHaveTextContent('0')
  })

  it('increments and decrements', () => {
    render(<Counter />)
    const display = screen.getByTestId('count-display')
    fireEvent.click(screen.getByText('+'))
    fireEvent.click(screen.getByText('+'))
    expect(display).toHaveTextContent('2')
    fireEvent.click(screen.getByText('-'))
    expect(display).toHaveTextContent('1')
  })

  it('resets to 0', () => {
    render(<Counter />)
    fireEvent.click(screen.getByText('+'))
    fireEvent.click(screen.getByText('reset'))
    expect(screen.getByTestId('count-display')).toHaveTextContent('0')
  })
})
