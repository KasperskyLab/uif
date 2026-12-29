import { isGreater, pkgVersion } from '../../helpers/semver'
import { cssVarString } from '../tokens/tokens-b2c'

const tokensStyle = document.querySelector<HTMLStyleElement>('head > style.hexa-ui-tokens-b2c')

if (tokensStyle) {
  if (isGreater(pkgVersion, tokensStyle.dataset.version!)) {
    tokensStyle.dataset.version = pkgVersion
    tokensStyle.textContent = cssVarString
  }
} else {
  const style = document.createElement('style')
  style.className = 'hexa-ui-tokens-b2c'
  style.dataset.version = pkgVersion
  style.textContent = cssVarString
  document.head.appendChild(style)
}
