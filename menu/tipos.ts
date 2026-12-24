import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// Um item do menu: página, seção ou link
export type ItemDoMenu = Extract<SidebarsConfig[string], readonly unknown[]>[number];
