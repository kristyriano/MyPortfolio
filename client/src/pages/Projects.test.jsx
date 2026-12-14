// Unit tests for the Projects page: reads the projects from the API (mocked here)
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { screen } from '@testing-library/react'
import Projects from './Projects.jsx'
import { list } from '../project/api-project.js'
import { renderWithProviders, adminSession, userSession } from '../test/renderWithProviders.jsx'

vi.mock('../project/api-project.js', () => ({ list: vi.fn(), remove: vi.fn(), removeAll: vi.fn() }))

const projects = [
  { _id: 'p1', title: 'Repose Wellness', firstname: 'Kristy', lastname: 'Riano', email: 'nataripa@gmail.com', description: 'Client website.' },
  { _id: 'p2', title: 'Delivery App', firstname: 'Kristy', lastname: 'Riano', email: 'nataripa@gmail.com', completion: '2023-03-15T00:00:00.000Z', description: 'React Native app.' },
]

describe('Projects page', () => {
  beforeEach(() => {
    vi.mocked(list).mockResolvedValue(projects)
  })

  it('shows the projects returned by the API', async () => {
    renderWithProviders(<Projects />)

    expect(await screen.findByText('Repose Wellness')).toBeInTheDocument()
    expect(screen.getByText('Delivery App')).toBeInTheDocument()
    expect(screen.getByText('Completed Mar 2023')).toBeInTheDocument()
  })

  it('does not show admin buttons to a user', async () => {
    renderWithProviders(<Projects />, { session: userSession })

    await screen.findByText('Repose Wellness')
    expect(screen.queryByRole('link', { name: 'Add project' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Delete' })).not.toBeInTheDocument()
  })

  it('shows Add, Edit and Delete to the admin', async () => {
    renderWithProviders(<Projects />, { session: adminSession })

    await screen.findByText('Repose Wellness')
    expect(screen.getByRole('link', { name: 'Add project' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Edit' })).toHaveLength(2)
    expect(screen.getAllByRole('button', { name: 'Delete' })).toHaveLength(2)
  })

  it('shows a message when the API fails', async () => {
    vi.mocked(list).mockImplementation(async () => {
      throw new Error('Server not available')
    })
    renderWithProviders(<Projects />)

    expect(await screen.findByText('Server not available')).toBeInTheDocument()
  })
})
