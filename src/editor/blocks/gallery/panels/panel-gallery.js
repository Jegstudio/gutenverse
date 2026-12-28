import { escapeHTML } from '@wordpress/escape-html';
import { __ } from '@wordpress/i18n';
import { CheckboxControl, ImageControl, RangeControl, RepeaterControl, SelectControl, TextareaControl, TextControl } from 'gutenverse-core/controls';
import { getDefaultImageLoadRepeater } from '../../../helper';

export const galleryPanel = () => {
    return [
        {
            id: 'images',
            component: RepeaterControl,
            titleFormat: value => '<strong>' + (value.title || escapeHTML(__('Gallery Item', 'gutenverse'))) + '</strong>',
            repeaterDefault: {
                id: '',
                title: '',
                content: '',
                lazyload: false,
            },
            options: [
                {
                    id: 'id',
                    label: __('Filter Name', 'gutenverse'),
                    component: TextControl,
                },
                {
                    id: 'src',
                    label: __('Image', 'gutenverse'),
                    component: ImageControl,
                },
                {
                    id: 'imageLoad',
                    label: __('Image Load', 'gutenverse'),
                    component: SelectControl,
                    defaultValue: getDefaultImageLoadRepeater,
                    options: [
                        {
                            label: __('Normal Load', 'gutenverse'),
                            value: 'eager'
                        },
                        {
                            label: __('Lazy Load', 'gutenverse'),
                            value: 'lazy'
                        },
                    ],
                },
                {
                    id: 'title',
                    label: __('Title', 'gutenverse'),
                    component: TextControl,
                },
                {
                    id: 'content',
                    label: __('Content', 'gutenverse'),
                    component: TextareaControl,
                },
                {
                    id: 'lightboxDescription',
                    label: __('Lightbox Description', 'gutenverse'),
                    component: CheckboxControl
                },
                {
                    id: 'showPrice',
                    label: __('Enable Price', 'gutenverse'),
                    component: CheckboxControl
                },
                {
                    id: 'price',
                    show: value => value.showPrice,
                    label: __('Price Value', 'gutenverse'),
                    component: TextControl,
                },
                {
                    id: 'showRating',
                    label: __('Enable Rating', 'gutenverse'),
                    component: CheckboxControl
                },
                {
                    id: 'ratingNumber',
                    show: value => value.showRating,
                    label: __('Rating', 'gutenverse'),
                    component: RangeControl,
                    min: 0,
                    max: 5,
                    step: 0.5,
                },
                {
                    id: 'showCategory',
                    label: __('Enable Category', 'gutenverse'),
                    component: CheckboxControl
                },
                {
                    id: 'category',
                    show: value => value.showCategory,
                    label: __('Category', 'gutenverse'),
                    component: TextControl,
                },
                {
                    id: 'printLabelCategory',
                    show: value => value.showCategory,
                    label: __('Show Label Category', 'gutenverse'),
                    component: CheckboxControl,
                },
                {
                    id: 'disableLightbox',
                    label: __('Disable Lightbox', 'gutenverse'),
                    component: CheckboxControl
                },
                {
                    id: 'disableLink',
                    label: __('Disable Link', 'gutenverse'),
                    component: CheckboxControl
                },
                {
                    id: 'link',
                    show: value => !value.disableLink,
                    label: __('Link', 'gutenverse'),
                    component: TextControl
                },
                {
                    id: 'imageAlt',
                    label: __('Alt Type', 'gutenverse'),
                    component: SelectControl,
                    options: [
                        {
                            value: '',
                            label: __('Default', 'gutenverse'),
                        },
                        {
                            value: 'none',
                            label: __('None', 'gutenverse'),
                        },
                        {
                            value: 'original',
                            label: __('Alt from Image', 'gutenverse'),
                        },
                        {
                            value: 'custom',
                            label: __('Custom Alt', 'gutenverse')
                        }
                    ],
                },
                {
                    id: 'imageCustomAlt',
                    label: __('Custom Alt', 'gutenverse'),
                    component: TextControl,
                    show: value => value?.imageAlt === 'custom',
                }
            ],
        },
    ];
};