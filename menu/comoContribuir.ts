import type {ItemDoMenu} from './tipos';

const comoContribuir: ItemDoMenu = {
    type: 'category',
    label: 'Como Contribuir',
    link: {
        type: 'doc',
        id: 'como-contribuir/index',
    },
    items: [
        'como-contribuir/primeiros-passos',
        'como-contribuir/enviando-mudancas',
        'como-contribuir/sintaxe-markdown',
        'como-contribuir/adicionando-paginas',
        'como-contribuir/boas-praticas',
        'como-contribuir/comecando-do-zero',
    ],
};

export default comoContribuir;
