import { execSync } from 'node:child_process'

import commonjs from '@rollup/plugin-commonjs'
import resolve from '@rollup/plugin-node-resolve'
import replace from '@rollup/plugin-replace'
import copy from 'rollup-plugin-copy'
import css from 'rollup-plugin-css-only'
import typescript from 'rollup-plugin-typescript2'
import url from 'rollup-plugin-url'

import pkg from './package.json' with { type: 'json' }

require('dotenv').config()

execSync('node -r ts-node/register ./src/colors/icon-tokens-build.js', { stdio: 'inherit' })

const OUTPUT_DIR = process.env.release ? process.env.deployPath ?? '.' : '.'

export default {
  input: ['./src/index.ts', './src/colors/js/icon/index.ts'],
  output: [
    {
      dir: OUTPUT_DIR,
      format: 'cjs',
      sourcemap: false,
      preserveModules: true
    },
    {
      dir: `${OUTPUT_DIR}/esm`,
      format: 'esm',
      sourcemap: false,
      preserveModules: true
    }
  ],
  plugins: [
    replace({
      __VERSION__: pkg.version,
      preventAssignment: true
    }),
    css(),
    resolve(),
    commonjs(),
    typescript({
      tsconfig: './tsconfig.json'
    }),
    url({
      include: ['**/*.woff2'],
      limit: Infinity
    }),
    copy({
      targets: [
        { src: './src/colors/tokens/tokens.css', dest: [`${OUTPUT_DIR}/colors`, `${OUTPUT_DIR}/esm/colors`] },
        { src: './src/colors/tokens/tokens-b2c.css', dest: [`${OUTPUT_DIR}/colors`, `${OUTPUT_DIR}/esm/colors`] },
        { src: './src/typography/tokens/tokens.css', dest: [`${OUTPUT_DIR}/typography`, `${OUTPUT_DIR}/esm/typography`] },
        { src: './src/fonts/tokens/tokens.css', dest: [`${OUTPUT_DIR}/fonts`, `${OUTPUT_DIR}/esm/fonts`] }
      ]
    })
  ]
}
