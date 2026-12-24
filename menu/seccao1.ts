 import type {ItemDoMenu} from './tipos';

const seccao1: ItemDoMenu = {
    type: 'category',
    label: 'Seção 1',
    link: {
        type: 'doc',
        id: 'seccao1/index',
    },
    items: [
        'seccao1/primeira-pagina',
        'seccao1/segunda-pagina',
    ],
};

export default seccao1;
