import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import TodoList from '../components/TodoList'

describe('TodoList', () => {
  it('renders the seeded todos', () => {
    render(<TodoList />)
    expect(screen.getByText('Set up Jenkins')).toBeInTheDocument()
    expect(screen.getByText('Create a pipeline job')).toBeInTheDocument()
  })

  it('adds a new todo', () => {
    render(<TodoList />)
    const input = screen.getByLabelText('New todo text')
    fireEvent.change(input, { target: { value: 'Ship to prod' } })
    fireEvent.click(screen.getByText('Add'))
    expect(screen.getByText('Ship to prod')).toBeInTheDocument()
  })

  it('toggles a todo as done', () => {
    render(<TodoList />)
    const checkbox = screen.getAllByRole('checkbox')[0]
    expect(checkbox).not.toBeChecked()
    fireEvent.click(checkbox)
    expect(checkbox).toBeChecked()
  })

  it('removes a todo', () => {
    render(<TodoList />)
    fireEvent.click(screen.getByLabelText('Remove Set up Jenkins'))
    expect(screen.queryByText('Set up Jenkins')).not.toBeInTheDocument()
  })
})
