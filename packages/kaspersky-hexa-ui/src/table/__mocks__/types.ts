import { StoryObj } from '@storybook/react'
import React from 'react'

import { ITableProps, TableRecord } from '../../table'

import { cities, groups } from './constants'

export type TableMockStory = StoryObj<TableMockProps>

export type TableMockProps = ITableProps<MockRow>

export type MockRow = TableRecord & {
  _uniqueId: string,
  key: React.Key,
  group: typeof groups[number] | string,
  fullname: string,
  salary: number,
  fileSize?: number,
  isTrainee: boolean,
  dateHired: string,
  datetime: string | number | Date,
  ip: number,
  details: {
    email: string,
    city: typeof cities[number]
  }
}

