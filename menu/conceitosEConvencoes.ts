import type {ItemDoMenu} from './tipos';

const conceitosEConvencoes: ItemDoMenu = {
    type: 'category',
    label: 'Conceitos e Convenções',
    link: {
        type: 'doc',
        id: 'conceitos-e-convencoes/index',
    },
    items: [
        'conceitos-e-convencoes/arquitetura',
        'conceitos-e-convencoes/referenciais',
        'conceitos-e-convencoes/alto-e-baixo',
        'conceitos-e-convencoes/trajetorias',
        'conceitos-e-convencoes/seguranca',
    ],
};

export default conceitosEConvencoes;
