import { ITableProps, Table } from '@src/table'
import { StoryObj } from '@storybook/react'
import React from 'react'

import { basicTwoColumns, genArgType, generateDataSource, Wrapper } from './_commonConstants'

type DashRowControls = {
  nameEmptyDash: boolean,
  descriptionEmptyDash: boolean
}

type EmptyDashStory = StoryObj<ITableProps & DashRowControls>

const dataSource = generateDataSource(20)

export const EmptyCellDash: EmptyDashStory = {
  render: (args) => (
    <Wrapper>
      <Table
        {...args}
        columns={[
          {
            ...basicTwoColumns[0],
            hasEmptyCellDash: args.nameEmptyDash
          },
          {
            ...basicTwoColumns[1],
            hasEmptyCellDash: args.descriptionEmptyDash
          }
        ]}
      />
    </Wrapper>
  ),
  argTypes: {
    nameEmptyDash: genArgType('Empty Dash in name column', 'boolean'),
    descriptionEmptyDash: genArgType('Empty Dash in description column', 'boolean')
  },
  args: {
    dataSource: dataSource.map((row, i) => {
      return {
        name: i % 5 === 0 ? '' : row.name,
        description: i % 3 === 0 ? '' : row.description,
        key: row.key
      }
    }),
    descriptionEmptyDash: true
  }
}
