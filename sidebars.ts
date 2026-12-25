import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
import primeirosPassos from './menu/primeirosPassos.ts'
import conceitosEConvencoes from './menu/conceitosEConvencoes.ts'
import voandoComOHarpia from './menu/voandoComOHarpia.ts'
import interfaces from './menu/interfaces.ts'
import ferramentas from './menu/ferramentas.ts'
import hardwareReal from './menu/hardwareReal.ts'
import comoContribuir from './menu/comoContribuir.ts'


const sidebars: SidebarsConfig = {
    tutorialSidebar: [
        'intro',
        primeirosPassos,
        conceitosEConvencoes,
        voandoComOHarpia,
        interfaces,
        ferramentas,
        hardwareReal,
        comoContribuir,
    ],
};

export default sidebars;
