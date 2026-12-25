import type {ItemDoMenu} from './tipos';

const comoContribuir: ItemDoMenu = {
    type: 'category',
    label: 'Como Contribuir',
    link: {
        type: 'doc',
        id: 'como-contribuir/index',
    },
    items: [
        'como-contribuir/issues-e-pull-requests',
        'como-contribuir/codigo/index',
        {
            type: 'category',
            label: 'Documentação',
            link: {
                type: 'doc',
                id: 'como-contribuir/documentacao/index',
            },
            items: [
                'como-contribuir/documentacao/primeiros-passos',
                'como-contribuir/documentacao/sintaxe-markdown',
                'como-contribuir/documentacao/adicionando-paginas',
                'como-contribuir/documentacao/boas-praticas',
                'como-contribuir/documentacao/comecando-do-zero',
            ],
        },
    ],
};

export default comoContribuir;
