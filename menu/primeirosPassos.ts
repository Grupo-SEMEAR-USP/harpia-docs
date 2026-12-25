import type {ItemDoMenu} from './tipos';

const primeirosPassos: ItemDoMenu = {
    type: 'category',
    label: 'Primeiros Passos',
    link: {
        type: 'doc',
        id: 'primeiros-passos/index',
    },
    items: [
        'primeiros-passos/preparacao-do-ambiente',
        'primeiros-passos/primeira-simulacao',
    ],
};

export default primeirosPassos;
