// Unit tests for the Contact form (react-hook-form + Material UI)
import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactForm from './ContactForm.jsx'

describe('ContactForm', () => {
  it('shows the required messages and does not submit an empty form', async () => {
    const onSubmit = vi.fn()
    render(<ContactForm onSubmit={onSubmit} />)

    await userEvent.click(screen.getByRole('button', { name: /send message/i }))

    expect(await screen.findByText('First name is required')).toBeInTheDocument()
    expect(screen.getByText('Last name is required')).toBeInTheDocument()
    expect(screen.getByText('Email is required')).toBeInTheDocument()
    expect(screen.getByText('Message is required')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('rejects an invalid email address', async () => {
    render(<ContactForm onSubmit={vi.fn()} />)

    await userEvent.type(screen.getByLabelText(/email/i), 'not-an-email')
    await userEvent.click(screen.getByRole('button', { name: /send message/i }))

    expect(await screen.findByText('Please enter a valid email address')).toBeInTheDocument()
  })

  it('sends every field when the form is valid', async () => {
    const onSubmit = vi.fn()
    render(<ContactForm onSubmit={onSubmit} />)

    await userEvent.type(screen.getByLabelText(/first name/i), 'Ana')
    await userEvent.type(screen.getByLabelText(/last name/i), 'Perez')
    await userEvent.type(screen.getByLabelText(/contact number/i), '4165551234')
    await userEvent.type(screen.getByLabelText(/email/i), 'ana@test.com')
    await userEvent.type(screen.getByLabelText(/message/i), 'I need a website.')
    await userEvent.click(screen.getByRole('button', { name: /send message/i }))

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1))
    expect(onSubmit.mock.calls[0][0]).toEqual({
      firstname: 'Ana',
      lastname: 'Perez',
      contactNumber: '4165551234',
      email: 'ana@test.com',
      message: 'I need a website.',
    })
  })
})
