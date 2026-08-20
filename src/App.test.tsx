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

  it('renders the Orbit Nav brand lockup', () => {
    render(<App />)
    expect(screen.getAllByRole('img', { name: 'Orbit Nav logo' })).toHaveLength(3)
    expect(screen.getAllByText('轨迹')).toHaveLength(2)
  })

  it('renders a live local clock in the hero', () => {
    render(<App />)
    expect(screen.getByRole('timer', { name: '当前本地时间' })).toBeInTheDocument()
    expect(screen.getByText(Intl.DateTimeFormat().resolvedOptions().timeZone)).toBeInTheDocument()
  })
})
