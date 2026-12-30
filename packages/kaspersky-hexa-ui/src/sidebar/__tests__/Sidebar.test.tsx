import { Button } from '@src/button'
import { Modal } from '@src/modal'
import { fireEvent, render, screen } from '@testing-library/react'
import React from 'react'

import { Sidebar } from '../Sidebar'
import styles from '../Sidebar.module.scss'
import { SidebarProps } from '../types'

const defaultProps = {
  klId: 'test-sidebar'
}

const getSidebar = (klId: string = defaultProps.klId) => screen.getByTestId(klId)

const DefaultSidebar = (props: SidebarProps) => <Sidebar visible {...defaultProps} {...props} />

describe('Sidebar', () => {
  test('should render', () => {
    const { baseElement } = render(<DefaultSidebar testId="test-id" />)

    expect(getSidebar()).toBeInTheDocument()
    expect(baseElement.querySelector('[data-testid="test-id"]')).toBeInTheDocument()
  })

  test('should render title', () => {
    const testTitle = 'Test title'
    render(<DefaultSidebar title={testTitle} />)
    expect(screen.getByText(testTitle)).toBeInTheDocument()
  })

  test('should pass className prop', () => {
    const className = 'sidebar-test-class'
    const { container } = render(<Sidebar visible className={className} />)
    expect(container.parentElement?.querySelector(`.${className}`)).toBeInTheDocument()
  })

  test('should render close button', () => {
    const klId = 'close-icon'
    render(<DefaultSidebar />)
    expect(screen.getByTestId(klId)).toBeInTheDocument()
  })

  test('should render subtitle', () => {
    const klId = 'title-test-id'
    render(<DefaultSidebar subtitle={<div kl-id={klId} />} />)
    expect(screen.getByTestId(klId)).toBeInTheDocument()
  })

  test('should render title postfix', () => {
    const klId = 'title-postfix-test-id'
    render(<DefaultSidebar titlePostfix={<div kl-id={klId} />} />)
    expect(screen.getByTestId(klId)).toBeInTheDocument()
  })

  test('should render title prefix', () => {
    const klId = 'title-prefix-test-id'
    render(<DefaultSidebar titlePrefix={<div kl-id={klId} />} />)
    expect(screen.getByTestId(klId)).toBeInTheDocument()
  })

  test('should render footer', () => {
    const klId = 'test-footer-element'
    const footer = <><Button klId={klId} /></>
    render(<DefaultSidebar footer={footer} />)
    expect(screen.getByTestId(klId)).toBeInTheDocument()
  })

  describe('header border', () => {
    const getBorder = (root: Element) => root.querySelector(`.${styles.border}`)

    test('should draw the line under the header by default', () => {
      const { baseElement } = render(<DefaultSidebar title="Title" />)
      expect(getBorder(baseElement)).toBeInTheDocument()
    })

    test('should hide the line under the header with hideHeaderBorder', () => {
      const { baseElement } = render(<DefaultSidebar title="Title" hideHeaderBorder />)
      expect(getBorder(baseElement)).not.toBeInTheDocument()
    })

    test('should render subHeader instead of the line', () => {
      const klId = 'sub-header-test-id'
      const { baseElement } = render(<DefaultSidebar subHeader={<div kl-id={klId} />} />)
      expect(screen.getByTestId(klId)).toBeInTheDocument()
      expect(getBorder(baseElement)).not.toBeInTheDocument()
    })
  })

  test('should render mask with mask prop', () => {
    const { container } = render(<DefaultSidebar mask />)
    expect(container.parentElement?.querySelector('.ant-drawer-mask')).toBeInTheDocument()
  })

  describe('mounting', () => {
    test('should render into body portal by default', () => {
      const { container } = render(<DefaultSidebar />)

      expect(container.querySelector('.ant-drawer')).not.toBeInTheDocument()
      expect(getSidebar()).toBeInTheDocument()
    })

    test('should render in place when getContainer is false', () => {
      const { container } = render(<DefaultSidebar getContainer={false} />)

      expect(container.querySelector('.ant-drawer')).toBeInTheDocument()
    })

    test('should render into a custom container selected by id', () => {
      const { container } = render(<div id="custom-sidebar-container" />)
      render(<DefaultSidebar getContainer="#custom-sidebar-container" />)

      expect(container.querySelector('#custom-sidebar-container .ant-drawer')).toBeInTheDocument()
    })

    test('should not build its content until it is opened for the first time', () => {
      const { rerender } = render(<Sidebar visible={false} {...defaultProps}><p>содержимое</p></Sidebar>)

      expect(screen.queryByText('содержимое')).not.toBeInTheDocument()

      rerender(<Sidebar visible {...defaultProps}><p>содержимое</p></Sidebar>)

      expect(screen.getByText('содержимое')).toBeInTheDocument()
    })

    test('should mark the wrapper once opened, so stacking and styling still find it', () => {
      const { baseElement, rerender } = render(<Sidebar visible={false} {...defaultProps} />)

      rerender(<Sidebar visible {...defaultProps} />)

      expect(baseElement.querySelector('.antd-sidebar-wrapper_last')).toBeInTheDocument()
    })

    test('should keep the given zIndex for the first sidebar and lift only the one above it', () => {
      render(<Sidebar visible zIndex={2000} klId="lower" />)
      render(<Sidebar visible zIndex={2000} klId="upper" />)

      expect(screen.getByTestId('lower')).toHaveStyle({ 'z-index': 2000 })
      expect(screen.getByTestId('upper')).toHaveStyle({ 'z-index': 2001 })
    })
  })

  describe('Esc', () => {
    const pressEsc = (target: Element | Document) => fireEvent.keyDown(target, { key: 'Escape' })

    const renderWithModal = (onClose: jest.Mock, modalVisible = true) => render(
      <DefaultSidebar onClose={onClose}>
        <p>Sidebar content</p>
        <Modal visible={modalVisible} header="Modal header" content="Modal content" />
      </DefaultSidebar>
    )

    test('should close the sidebar', () => {
      const onClose = jest.fn()
      render(<DefaultSidebar onClose={onClose} />)

      pressEsc(document)

      expect(onClose).toHaveBeenCalledTimes(1)
    })

    test.each([
      ['the modal content', () => screen.getByText('Modal content')],
      ['the modal wrap', () => document.querySelector('.ant-modal-wrap')!],
      ['the sidebar content', () => screen.getByText('Sidebar content')],
      ['body', () => document.body],
      ['document', () => document]
    ])('should not close the sidebar on Esc pressed on %s while a modal is open', (_, getTarget) => {
      const onClose = jest.fn()
      renderWithModal(onClose)

      pressEsc(getTarget())

      expect(onClose).not.toHaveBeenCalled()
    })

    test('should not close the modal on Esc', () => {
      renderWithModal(jest.fn())

      pressEsc(screen.getByText('Modal content'))

      expect(screen.getByText('Modal content')).toBeVisible()
    })

    test('should still close the sidebar with its close button while a modal is open', () => {
      const onClose = jest.fn()
      renderWithModal(onClose)

      fireEvent.click(screen.getAllByTestId('close-icon')[0])

      expect(onClose).toHaveBeenCalledTimes(1)
    })

    test('should close the sidebar again once the modal is closed', () => {
      const onClose = jest.fn()
      const { rerender } = renderWithModal(onClose)

      rerender(
        <DefaultSidebar onClose={onClose}>
          <Modal visible={false} header="Modal header" content="Modal content" />
        </DefaultSidebar>
      )
      pressEsc(document)

      expect(onClose).toHaveBeenCalledTimes(1)
    })

    test('should close the sidebar again once the modal is unmounted while open', () => {
      const onClose = jest.fn()
      const { rerender } = renderWithModal(onClose)

      rerender(<DefaultSidebar onClose={onClose} />)
      pressEsc(document)

      expect(onClose).toHaveBeenCalledTimes(1)
    })

    test('should keep the sidebar open until every open modal is closed', () => {
      const onClose = jest.fn()
      const { rerender } = render(
        <DefaultSidebar onClose={onClose}>
          <Modal visible header="First" content="First content" />
          <Modal visible header="Second" content="Second content" />
        </DefaultSidebar>
      )

      rerender(
        <DefaultSidebar onClose={onClose}>
          <Modal visible={false} header="First" content="First content" />
          <Modal visible header="Second" content="Second content" />
        </DefaultSidebar>
      )
      pressEsc(document)
      expect(onClose).not.toHaveBeenCalled()

      rerender(
        <DefaultSidebar onClose={onClose}>
          <Modal visible={false} header="First" content="First content" />
          <Modal visible={false} header="Second" content="Second content" />
        </DefaultSidebar>
      )
      pressEsc(document)
      expect(onClose).toHaveBeenCalledTimes(1)
    })
  })

  test('should pass zIndex prop as style', () => {
    const zIndex = 2000
    render(<DefaultSidebar zIndex={zIndex} />)
    expect(getSidebar()).toHaveStyle({ 'z-index': zIndex })
  })

  // Codium AI
  it('should display both title and subtitle when provided', () => {
    const title = 'Test Title'
    const subtitle = 'Test Subtitle'
    render(<Sidebar visible title={title} subtitle={subtitle} />)
    expect(screen.getByText(title)).toBeInTheDocument()
    expect(screen.getByText(subtitle)).toBeInTheDocument()
  })

  it('should render children content correctly', () => {
    const childContent = <div>Child Content</div>
    render(<DefaultSidebar visible>{childContent}</DefaultSidebar>)
    expect(screen.getByText('Child Content')).toBeInTheDocument()
  })

  it('should handle rapid visibility toggling without errors', () => {
    const { rerender } = render(<DefaultSidebar visible={false} testId="test-id" />)
    rerender(<DefaultSidebar visible={true} />)
    rerender(<DefaultSidebar visible={false} />)
    rerender(<DefaultSidebar visible={true} />)
    expect(getSidebar()).toBeInTheDocument()
  })
})
