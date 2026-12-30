import { badges } from '@sb/badges'
import { withMeta } from '@sb/components/Meta'
import { Button } from '@src/button'
import { Placeholder as PlaceholderComponent, PlaceholderProps } from '@src/placeholder'
import { H6, P } from '@src/typography'
import { Meta } from '@storybook/react'
import React from 'react'
import styled from 'styled-components'

import { Table } from '..'
import MetaData from '../__meta__/meta.json'
import { MockRow, tableColumns } from '../__mocks__'
import { ITableProps } from '../types'

import {
  basicArgTypes,
  genArgType,
  Story,
  Wrapper
} from './_commonConstants'

const meta: Meta<ITableProps<MockRow>> = {
  title: 'Hexa UI Components/Table/Loading and Empty state',
  component: Table,
  args: {
    columns: tableColumns,
    dataSource: [],
    pagination: false
  },
  argTypes: {
    emptyText: basicArgTypes.emptyText,
    dataSource: genArgType('Empty text is shown when dataSource contains nothing')
  },
  parameters: {
    badges: [badges.stable, badges.needsDesignReview],
    docs: {
      page: withMeta(MetaData)
    },
    controls: {
      exclude: /(pagination|columns)/
    }
  },
  tags: ['!autodocs']
}
export default meta

const StyledEmptyTextWrapper = styled.div`
  padding: 20px;
  p {
    margin: 10px;
  }
`

const customEmptyText = () => (
  <StyledEmptyTextWrapper>
    <H6>Time-consuming operation</H6>
    <P>The operation of retrieving the events may take a long time.</P>
    <P>Please click the button below to start.</P>
    <Button>Retrieve latest events</Button>
  </StyledEmptyTextWrapper>
)

export const Placeholder: Story = {
  render: (args: ITableProps) => (
    <Wrapper style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <h2>Default empty message</h2>
      <Table
        {...args}
        emptyText={(
          <PlaceholderComponent
            image="noData"
            mode="filled"
            size="small"
            textAlign="center"
            title="No data"
          />
        )}
      />
      <h2>Custom empty message</h2>
      <Table {...args} emptyText={customEmptyText} />
      <h2>Narrow columns, fitLastColumn=false</h2>
      <Table
        {...args}
        columns={args.columns?.map(column => ({ ...column, width: 100 }))}
        resizingMode="scroll"
        fitLastColumn={false}
        emptyText={(
          <PlaceholderComponent
            image="noData"
            mode="filled"
            size="small"
            textAlign="center"
            title="No data"
          />
        )}
      />
      <h2>Wide columns</h2>
      <Table
        {...args}
        columns={args.columns?.map(column => ({ ...column, width: 500 }))}
        resizingMode="scroll"
      />
      <h2>Wide columns</h2>
      <Table
        {...args}
        columns={args.columns?.map(column => ({ ...column, width: 500 }))}
        resizingMode="scroll"
        emptyText={(
          <PlaceholderComponent
            image="noData"
            mode="filled"
            size="small"
            textAlign="center"
            title="No data"
          />
        )}
      />
    </Wrapper>
  )
}

const FullHeightWrapper = styled.div`
  flex: 1;
  align-self: normal;
  display: flex;
  flex-direction: column;
`
const heightFullEmptyText = () => (
  <PlaceholderComponent
    image="noData"
    title="Placeholder title"
    description="Description"
    mode="filled"
    size="medium"
    testId="placeholder-test-id"
    klId="placeholder-kl-id"
    actionButtons={[{ text: 'Button', mode: 'primary' }, { text: 'Button' }]}
    actionLinks={[{ text: 'Link' }]}
  />
)

export const EmptyHeightFull: Story = {
  render: (args: ITableProps) => (
    <FullHeightWrapper>
      <Table {...args} emptyText={heightFullEmptyText} />
    </FullHeightWrapper>
  ),
  args: {
    fullHeight: true,
    toolbar: {
      left: [
        {
          type: 'button',
          key: '1',
          label: 'Tool 1',
          disabled: true,
          onClick: () => console.log('Tool 1'),
          testId: 'item-1'
        },
        {
          type: 'divider',
          key: 'divider'
        },
        {
          type: 'button',
          key: '2',
          label: 'Tool 2',
          disabled: true,
          onClick: () => console.log('Tool 2'),
          testId: 'item-2'
        }
      ]
    }
  }
}
