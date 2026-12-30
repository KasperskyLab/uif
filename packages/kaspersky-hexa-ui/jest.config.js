module.exports = {
  testEnvironment: 'jest-environment-jsdom',
  transform: { '^.+\\.tsx?$': 'ts-jest', '^.+\\.jsx?$': 'babel-jest' },
  clearMocks: true,
  // Jest enables verbose for a single-file run, which prints console output immediately and bypasses the reporter below.
  verbose: false,
  // Replaces the default reporter (it extends DefaultReporter); "summary" restores the final summary.
  reporters: [
    [
      'jest-clean-console-reporter',
      {
        rules: [
          {
            // rc-overflow (antd Menu/Dropdown) applies state updates from a requestAnimationFrame callback, so React 17
            // logs this when a menu closes or the tree unmounts before that frame. The update is dropped: a third-party no-op.
            match: (message, level, origin) => {
              if (message.includes("Can't perform a React state update on an unmounted component") &&
              /node_modules\/rc-overflow\//.test(`${message}\n${origin}`)) {
                return true
              }

              return [
                'Hexa UI: set dynamic global styles',
                "External filters wasn't set, because group",
                "Filters wasn't reset, because group nonExistentGroup wasn't found",
                "state with key test-key wasn't found",
                "state with key table-persistence-test wasn't found",
                "state with key resizable-columns-storage-test wasn't found",
                "state with key presets-system-preset wasn't found",
                'Enum label is ReactNode. Can not filter by regex',
                '`columns.render` return cell props is deprecated with perf issue, please use `onCell` instead',
                'Not implemented: HTMLFormElement.prototype.requestSubmit', // update jsdom
                '`onSearch` should work with `showSearch` instead of use alone'
              ].some(x => message.includes(x))
            },
            group: null
          }
        ]
      }
    ],
    'summary'
  ],
  collectCoverage: false,
  coverageDirectory: 'coverage',
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/*Docs.tsx',
    '!src/**/stories/**',
    '!src/**/*.stories.{ts,tsx}',
    '!src/**/*.test.{js,jsx,ts,tsx}'
  ],
  coverageProvider: 'v8',
  coverageReporters: ['cobertura'],
  moduleDirectories: ['node_modules'],
  moduleNameMapper: {
    '\\.css$': '<rootDir>/helpers/style-mock.ts',
    '\\.module\\.scss$': 'identity-obj-proxy',
    '^src$': '<rootDir>/src',
    '^src/(.*)$': '<rootDir>/src/$1',
    '^@src(.*)$': '<rootDir>/src/$1',
    '^@design-system(.*)$': '<rootDir>/design-system/$1',
    '^@helpers(.*)$': '<rootDir>/helpers/$1',
    '^@sb(.*)$': '<rootDir>/.storybook/$1',
    '^minisearch$': '<rootDir>/node_modules/minisearch/dist/cjs/index.cjs'
  },
  preset: 'ts-jest',
  roots: [
    '<rootDir>/src',
    '<rootDir>/helpers',
    '<rootDir>/.storybook/components/Documentation',
    '<rootDir>/.storybook/docsSearch',
    '<rootDir>/.storybook/manifest'
  ],
  setupFilesAfterEnv: ['<rootDir>/setupTests.ts'],
  testPathIgnorePatterns: ['/src/table/__tests__/Filters/helpers.ts'],
  transformIgnorePatterns: ['/node_modules/(?!@xtem/xtem|other-module)', '/node_modules/', '\\.pnp\\.[^\\/]+$'],
  modulePathIgnorePatterns: ['<rootDir>/.*/__mocks__'],
  workerIdleMemoryLimit: '1GB'
}
