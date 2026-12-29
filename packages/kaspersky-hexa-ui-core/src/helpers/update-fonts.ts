import { readFileSync, writeFileSync } from 'fs'
import { join } from 'path'

require.extensions['.woff2'] = (module, filename) => {
  module.exports = 'data:font/woff2;base64,' + readFileSync(filename).toString('base64')
}

const { fontsCssVarString }: typeof import('../fonts') = require('../fonts')
const css = fontsCssVarString.replace(/^ {4}/gm, '').replace(/^ +$/gm, '').trim()
writeFileSync(join(__dirname, '../fonts/tokens/tokens.css'), css + '\n')
