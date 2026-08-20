import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'

describe('Orbit Nav', () => {
  beforeEach(() => localStorage.clear())
  it('renders the workbench, search and curated tools', () => {
    render(<App />)
    expect(screen.getByText('工具轨道')).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: '搜索工具、书签和灵感' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '打开 GitHub' })).toBeInTheDocument()
    expect(screen.queryByText('今天值得看')).not.toBeInTheDocument()
  })
})
