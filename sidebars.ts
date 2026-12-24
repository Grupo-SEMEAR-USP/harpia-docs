import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
import seccao1 from './menu/seccao1.ts'
import comoContribuir from './menu/comoContribuir.ts'

const sidebars: SidebarsConfig = {
    tutorialSidebar: [
        'intro',
        seccao1,
        comoContribuir,
    ],
};

export default sidebars;
