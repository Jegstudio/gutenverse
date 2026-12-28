import { __ } from '@wordpress/i18n';
import { getBlockType, registerBlockType } from '@wordpress/blocks';
import { isBlockActive } from 'gutenverse-core/helper';
import { getBlockRegistrationSettings, updateBlockList } from 'gutenverse-core/editor-helper';
import { addFilter } from '@wordpress/hooks';
import { IconAdvanceButtonSVG, IconAdvanceTabsSVG, IconImageMarqueeSVG, IconLottieSVG, IconMegaMenuSVG, IconPostCarouselSVG, IconTextMarqueSVG } from '../assets/icon';
import { plainGeneratorFunction } from './components/styling/generate-css';


addFilter(
    'gutenverse.blocklist.locked',
    'gutenverse/blocklist/locked',
    (list) => {

        return [
            {
                name: 'gutenverse/lottie',
                title: __('Lottie', 'gutenverse'),
                category: 'gutenverse-element',
                icon: <IconLottieSVG />,
                pro: true,
                locked: true,
                tier: ['professional', 'personal'],
                min_tier: 'professional'
            },
            {
                name: 'gutenverse/mega-menu',
                title: __('Mega Menu', 'gutenverse'),
                category: 'gutenverse-element',
                icon: <IconMegaMenuSVG />,
                pro: true,
                locked: true,
                tier: ['professional', 'personal', 'jnews'],
                min_tier: 'professional'
            },
            {
                name: 'gutenverse/advance-button',
                title: __('Advance Button', 'gutenverse'),
                category: 'gutenverse-element',
                icon: <IconAdvanceButtonSVG />,
                pro: true,
                locked: true,
                tier: ['basic', 'professional', 'personal'],
                min_tier: 'basic'
            },
            {
                name: 'gutenverse-pro/advance-tabs',
                title: __('Advance Tabs', 'gutenverse'),
                category: 'gutenverse-element',
                icon: <IconAdvanceTabsSVG />,
                pro: true,
                locked: true,
                tier: ['basic', 'professional', 'personal'],
                min_tier: 'basic'
            },
            {
                name: 'gutenverse/text-marque',
                title: __('Text Marque', 'gutenverse'),
                category: 'gutenverse-element',
                icon: <IconTextMarqueSVG />,
                pro: true,
                locked: true,
                tier: ['professional', 'personal'],
                min_tier: 'professional'
            },
            {
                name: 'gutenverse/image-marque',
                title: __('Image Marque', 'gutenverse'),
                category: 'gutenverse-element',
                icon: <IconImageMarqueeSVG />,
                pro: true,
                locked: true,
                tier: ['professional', 'personal'],
                min_tier: 'professional'
            },
            {
                name: 'gutenverse/post-carousel',
                title: __('Post Carousel', 'gutenverse'),
                category: 'gutenverse-post',
                icon: <IconPostCarouselSVG />,
                pro: true,
                locked: true,
                tier: ['professional', 'personal'],
                min_tier: 'professional'
            },
            ...list,
        ];
    }
);

addFilter(
    'gutenverse-css-generator-plain-function',
    'gutenverse/css/generator/plain/function',
    (value, props) => plainGeneratorFunction(value, props)
);

const registerBlocks = () => {
    const general = require.context('./blocks', true, /index\.js$/);
    const socials = require.context('./blocks/social-share-item', true, /social-share-.+\.js$/);
    const blocks = [general, socials];

    blocks.forEach(block => {
        block.keys().forEach(key => {
            const { settings, metadata, name } = block(key);

            name && updateBlockList({ name, settings, metadata });

            if (window?.GutenverseConfig && name && !getBlockType(name) && isBlockActive(name)) {
                registerBlockType(name, getBlockRegistrationSettings?.(name, settings, metadata) ?? {
                    ...settings,
                    ...metadata
                });
            }
        });
    });
};


(() => {
    registerBlocks();
})();
