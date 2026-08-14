import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from '../App'

describe('App', () => {
  it('renders the title', () => {
    render(<App />)
    expect(screen.getByText('Jenkins React Playground')).toBeInTheDocument()
  })

  it('switches between tabs', () => {
    render(<App />)
    expect(screen.getByText('Todos', { selector: 'h2' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Counter' }))
    expect(screen.getByText('Counter', { selector: 'h2' })).toBeInTheDocument()
  })
})
