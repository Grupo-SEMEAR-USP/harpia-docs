import type {ItemDoMenu} from './tipos';

const hardwareReal: ItemDoMenu = {
    type: 'category',
    label: 'Hardware Real',
    link: {
        type: 'doc',
        id: 'hardware-real/index',
    },
    items: [
        'hardware-real/instalacao-na-jetson',
        'hardware-real/preparacoes',
    ],
};

export default hardwareReal;
