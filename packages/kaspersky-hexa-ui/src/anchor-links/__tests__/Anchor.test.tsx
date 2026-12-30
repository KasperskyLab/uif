import { AnchorLinkProps } from '@src/anchor-links/AnchorLink/types'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'

import { Anchor } from '../Anchor/Anchor'
import { AnchorProps } from '../Anchor/types'

const defaultProps: AnchorProps = {
  items: [
    { href: '#link1', title: 'Link 1' },
    { href: '#link2', title: 'Link 2' }
  ],
  klId: 'kl-id',
  testId: 'test-id'
}

describe('Anchor', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  test('should render', () => {
    render(<Anchor {...defaultProps} />)
    expect(screen.getByText('Link 1')).toBeInTheDocument()
    expect(screen.getByText('Link 2')).toBeInTheDocument()
  })

  test('should receive qa props', () => {
    const { container } = render(<Anchor {...defaultProps} />)

    expect(container.querySelector('[kl-id="kl-id"]')).toBeInTheDocument()
    expect(container.querySelector('[data-testid="test-id"]')).toBeInTheDocument()
  })

  test('should call onChange when clicked', async () => {
    const handleClick = jest.fn()
    render(
      <Anchor {...defaultProps} onChange={handleClick} />
    )
    await userEvent.click(screen.getByText('Link 1'))
    expect(handleClick).toHaveBeenCalled()
  })

  test('should show counter value within item', () => {
    const COUNTER = 25

    const itemsWithCounter: AnchorLinkProps[] = [{
      href: '#anchor-with-counter',
      title: 'with counter',
      counter: COUNTER
    }]

    const props = {
      ...defaultProps,
      items: itemsWithCounter
    }

    render(
      <Anchor {...props} />
    )

    expect(screen.getByTestId('anchor-link-counter')).toBeInTheDocument()
  })

  test('should show the indicator for a link with notification', () => {
    const itemsWithNotification: AnchorLinkProps[] = [{
      href: '#anchor-with-notification',
      title: 'with notification',
      hasNotification: true
    }]

    const props = {
      ...defaultProps,
      items: itemsWithNotification
    }

    const { container } = render(
      <Anchor {...props} />
    )

    expect(container.querySelector('.notification-container')).toBeTruthy()
  })

  // Codium AI
  it('should handle click events on anchor links and update active link state', async () => {
    const handleChange = jest.fn()
    render(<Anchor {...defaultProps} onChange={handleChange} />)
    await act(async () => { await userEvent.click(screen.getByText('Link 1')) })

    expect(handleChange).toHaveBeenCalledWith('#link1')
  })

  it('should smoothly scroll to the clicked anchor link', async () => {
    render(<Anchor {...defaultProps} />)

    const scrollIntoViewMock = jest.fn()
    jest.spyOn(document, 'querySelector').mockReturnValue({ scrollIntoView: scrollIntoViewMock } as unknown as Element)
    await act(async () => { await userEvent.click(screen.getByText('Link 1')) })

    expect(scrollIntoViewMock).toHaveBeenCalledWith({ behavior: 'smooth' })
  })

  it('should handle empty items array without errors', () => {
    const { container } = render(<Anchor {...defaultProps} items={[]} />)

    expect(container.querySelector('[kl-id="kl-id"]')).toBeInTheDocument()
    expect(container.querySelector('[data-testid="test-id"]')).toBeInTheDocument()
  })

  it('should correctly update when items array changes dynamically', () => {
    const { rerender } = render(<Anchor items={[{ href: '#link1', title: 'Link 1' }]} />)

    expect(screen.getByText('Link 1')).toBeInTheDocument()

    rerender(<Anchor items={[{ href: '#link2', title: 'Link 2' }]} />)

    expect(screen.queryByText('Link 1')).not.toBeInTheDocument()
    expect(screen.getByText('Link 2')).toBeInTheDocument()
  })
})
