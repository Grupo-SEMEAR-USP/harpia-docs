import type {ItemDoMenu} from './tipos';

const ferramentas: ItemDoMenu = {
    type: 'category',
    label: 'Ferramentas',
    link: {
        type: 'doc',
        id: 'ferramentas/index',
    },
    items: [
        'ferramentas/nvim',
        'ferramentas/tmux',
        'ferramentas/bash',
        'ferramentas/ros2',
        'ferramentas/git',
    ],
};

export default ferramentas;
