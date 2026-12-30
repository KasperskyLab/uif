import '@testing-library/jest-dom'

import { render } from '@testing-library/react'
import React from 'react'

import {
  H1,
  H2,
  H3,
  H4,
  H5,
  H6,
  Text
} from '../Typography'

describe('Typography - Text', () => {
  const klId = 'test-text-id'

  test('should render', () => {
    const { container, getByTestId } = render(
      <Text klId={klId} testId="test-id">hello</Text>
    )

    expect(getByTestId(klId)).toBeInTheDocument()
    expect(container.querySelector('[data-testid="test-id"]')).toBeInTheDocument()
  })

  test('render without passing any props', () => {
    const { getByTestId } = render(
      <Text klId={klId}>hello</Text>
    )

    expect(getByTestId(klId)).toHaveTextContent('hello')
  })

  test('render with color secondary', () => {
    const { getByTestId } = render(
      <Text color="secondary" klId={klId}>
        hello
      </Text>
    )

    expect(getByTestId(klId)).toHaveTextContent('hello')
    expect(getByTestId(klId)).toHaveClass('secondary')
  })

  test('render with theme color', () => {
    const { getByTestId } = render(
      <Text themedColor="primary" klId={klId}>
        hello
      </Text>
    )

    expect(getByTestId(klId)).toHaveClass('themed-primary')
  })

  test('render with color and theme color', () => {
    const { getByTestId } = render(
      <Text color="secondary" themedColor="primary" klId={klId}>
        hello
      </Text>
    )

    expect(getByTestId(klId)).toHaveClass('secondary')
    expect(getByTestId(klId)).not.toHaveClass('themed-primary')
  })

  test('render with correctly font family', () => {
    const { getByTestId } = render(
      <Text color="primary" klId={klId}>
        hello
      </Text>
    )

    expect(getByTestId(klId)).toHaveClass('btr3')
  })
})

describe('Typography - Heading', () => {
  const klId = 'h1-test-id'
  test('should receive kl-id prop', () => {
    const { getByTestId } = render(
      <H1 klId={klId}>hello</H1>
    )
    expect(getByTestId(klId)).toBeInTheDocument()
  })

  test('render without passing any props', () => {
    const { getByTestId } = render(
      <H1 klId={klId}>hello</H1>
    )

    expect(getByTestId(klId)).toHaveTextContent('hello')
  })

  test('render with color primary', () => {
    const { getByTestId } = render(
      <H1 color="primary" klId={klId}>
        hello
      </H1>
    )

    expect(getByTestId(klId)).toHaveTextContent('hello')
    expect(getByTestId(klId)).toHaveClass('primary')
  })

  test('render with theme color', () => {
    const { getByTestId } = render(
      <H1 themedColor="primary" klId={klId}>
        hello
      </H1>
    )

    expect(getByTestId(klId)).toHaveClass('themed-primary')
  })

  test('render with correctly font family', () => {
    const { getByTestId } = render(
      <H1 color="primary" klId={klId}>
        hello
      </H1>
    )

    expect(getByTestId(klId)).toHaveClass('h1')
  })

  test('render with custom tag', () => {
    const { getByRole } = render(
      <H2 as="h1" klId={klId}>hello</H2>
    )

    expect(getByRole('heading', { level: 1 })).toHaveClass('h2')
  })

  test('render H1 with correctly semantic tag', () => {
    const { getByRole } = render(
      <H1 color="primary" klId={klId}>
        hello
      </H1>
    )

    expect(getByRole('heading', { level: 1 })).toBeInTheDocument()
  })

  test('render H2 with correctly semantic tag', () => {
    const { getByRole } = render(
      <H2 color="primary" klId={klId}>
        hello
      </H2>
    )

    expect(getByRole('heading', { level: 2 })).toBeInTheDocument()
  })

  test('render H3 with correctly semantic tag', () => {
    const { getByRole } = render(
      <H3 color="primary" klId={klId}>
        hello
      </H3>
    )

    expect(getByRole('heading', { level: 3 })).toBeInTheDocument()
  })

  test('render H4 with correctly semantic tag', () => {
    const { getByRole } = render(
      <H4 color="primary" klId={klId}>
        hello
      </H4>
    )

    expect(getByRole('heading', { level: 4 })).toBeInTheDocument()
  })

  test('render H5 with correctly semantic tag', () => {
    const { getByRole } = render(
      <H5 color="primary" klId={klId}>
        hello
      </H5>
    )

    expect(getByRole('heading', { level: 5 })).toBeInTheDocument()
  })

  test('render H6 with correctly semantic tag', () => {
    const { getByRole } = render(
      <H6 color="primary" klId={klId}>
        hello
      </H6>
    )

    expect(getByRole('heading', { level: 6 })).toBeInTheDocument()
  })
})
