import { Size } from '@design-system/types'
import { Button } from '@src/button'
import { Modal } from '@src/modal'
import { configure, fireEvent, render, waitFor } from '@testing-library/react'
import React, { useState } from 'react'

import { Sidebar } from '../Sidebar'

configure({ testIdAttribute: 'data-testid' })

describe('z-indexes in sidebars with modal', () => {
  test('should give increasing z-indexes to nested sidebars with modal', async () => {
    const Wrapper = () => {
      const [s1, setS1] = useState(false)
      const [s2, setS2] = useState(false)
      const [m, setM] = useState(false)
      return (
        <>
          <Button onClick={() => setS1(true)}>Open 1</Button>
          <Sidebar size={Size.Large} visible={s1} onClose={() => setS1(false)} title="1" testId="s1">
            <Button onClick={() => setS2(true)}>Open 2</Button>
            <Sidebar size={Size.Medium} visible={s2} onClose={() => setS2(false)} title="2" testId="s2">
              <Button onClick={() => setM(true)}>Open modal</Button>
              <Modal
                visible={m}
                header="Modal header"
                content="Modal content"
                onCancel={() => setM(false)}
                actions={{ FIRST_ACTION: { text: 'OK', onClick: () => setM(false) } }}
              />
            </Sidebar>
          </Sidebar>
        </>
      )
    }

    const { baseElement, getByText, getByTestId } = render(<Wrapper />)

    fireEvent.click(getByText('Open 1'))
    await waitFor(() => {
      expect(getByTestId('s1').style.zIndex).toBe('1000')
    })

    fireEvent.click(getByText('Open 2'))
    await waitFor(() => {
      expect(getByTestId('s2').style.zIndex).toBe('1001')
    })

    fireEvent.click(getByText('Open modal'))
    await waitFor(() => {
      const modalWrap = baseElement.querySelector<HTMLElement>('.ant-modal-wrap')
      expect(modalWrap?.style.zIndex).toBe('1002')
    })
  })

  test('should give increasing z-indexes to stacked sidebars with modal', async () => {
    const Wrapper = () => {
      const [s1, setS1] = useState(false)
      const [s2, setS2] = useState(false)
      const [m, setM] = useState(false)
      return (
        <>
          <Button onClick={() => setS1(true)}>Open 1</Button>
          <Sidebar size={Size.Large} visible={s1} onClose={() => setS1(false)} title="1" testId="s1">
            <Button onClick={() => setS2(true)}>Open 2</Button>
          </Sidebar>
          <Sidebar size={Size.Medium} visible={s2} onClose={() => setS2(false)} title="2" testId="s2">
            <Button onClick={() => setM(true)}>Open modal</Button>
          </Sidebar>
          <Modal
            visible={m}
            header="Modal header"
            content="Modal content"
            onCancel={() => setM(false)}
            actions={{ FIRST_ACTION: { text: 'OK', onClick: () => setM(false) } }}
          />
        </>
      )
    }

    const { baseElement, getByText, getByTestId } = render(<Wrapper />)

    fireEvent.click(getByText('Open 1'))
    await waitFor(() => {
      expect(getByTestId('s1').style.zIndex).toBe('1000')
    })

    fireEvent.click(getByText('Open 2'))
    await waitFor(() => {
      expect(getByTestId('s2').style.zIndex).toBe('1001')
    })

    fireEvent.click(getByText('Open modal'))
    await waitFor(() => {
      const modalWrap = baseElement.querySelector<HTMLElement>('.ant-modal-wrap')
      expect(modalWrap?.style.zIndex).toBe('1002')
    })
  })
})
