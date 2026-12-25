import type {ItemDoMenu} from './tipos';

const interfaces: ItemDoMenu = {
    type: 'category',
    label: 'Interfaces',
    link: {
        type: 'doc',
        id: 'interfaces/index',
    },
    items: [
        'interfaces/actions',
        'interfaces/messages',
        'interfaces/services',
        'interfaces/topics',
        'interfaces/parametros',
        'interfaces/erros',
    ],
};

export default interfaces;
