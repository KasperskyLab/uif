import { version as hexaUI } from '../package.json'

const hostName = 'https://kasperskylab.github.io/uif/'
const localhost = 'localhost:6006'
export default {
  storybook: {
    versions: {
      availableVersions: [
        { id: 1, title: 'v3 (latest)', href: 'v3' },
        { id: 2, title: 'v5 (latest)', href: 'v5' },
        { id: 3, title: 'Hexa UI (LTS)', href: 'v6', semver: hexaUI }
      ],
      hostname: hostName,
      localhost
    }
  }
}
