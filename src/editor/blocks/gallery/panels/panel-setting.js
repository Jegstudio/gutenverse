import { __ } from '@wordpress/i18n';
import { CheckboxControl, IconSVGControl, RangeControl, SelectControl, TextControl } from 'gutenverse-core/controls';

export const settingPanel = ({ elementId, grid }) => {
    return [
        {
            id: 'zoomOptions',
            label: __('Zoom Options', 'gutenverse'),
            component: SelectControl,
            options: [
                {
                    value: 'item',
                    label: __('On Item Click', 'gutenverse')
                },
                {
                    value: 'button',
                    label: __('On Button Click', 'gutenverse')
                },
                {
                    value: 'disable',
                    label: __('Disable Zoom', 'gutenverse')
                },
            ]
        },
        {
            id: 'showed',
            label: __('Total Item to Show', 'gutenverse'),
            component: RangeControl,
            isParseFloat: true,
            min: 1,
            max: 50,
            step: 1,
        },
        {
            id: 'animationDuration',
            label: __('Animation Duration', 'gutenverse'),
            component: RangeControl,
            min: 100,
            max: 10000,
            step: 1,
            unit: 'ms',
            liveStyle: [
                {
                    'type': 'plain',
                    'id': 'animationDuration',
                    'selector': `.${elementId} .gallery-items .gallery-item-wrap .thumbnail-wrap .caption-wrap`,
                    'properties': [
                        {
                            'name': 'animation-duration',
                            'valueType': 'pattern',
                            'pattern': 'calc({value}s/1000)!important',
                            'patternValues': {
                                'value': {
                                    'type': 'direct'
                                }
                            }
                        }
                    ]
                }
            ]
        },
        {
            id: 'column',
            label: __('Column', 'gutenverse'),
            component: RangeControl,
            min: 1,
            max: 6,
            step: 1,
            allowDeviceControl: true
        },
        {
            id: 'grid',
            label: __('Grid', 'gutenverse'),
            component: SelectControl,
            options: [
                {
                    value: 'grid',
                    label: __('Grid', 'gutenverse')
                },
                {
                    value: 'masonry',
                    label: __('Masonry', 'gutenverse')
                },
            ]
        },
        {
            id: 'height',
            show: grid === 'grid',
            label: __('Height', 'gutenverse'),
            component: RangeControl,
            min: 0,
            max: 1000,
            step: 1,
            allowDeviceControl: true,
            unit: 'px',
            liveStyle: [
                {
                    'type': 'plain',
                    'id': 'height',
                    'responsive': true,
                    'selector': `.${elementId}:not([data-grid="masonry"]) .gallery-items .gallery-item-wrap .thumbnail-wrap`,
                    'properties': [
                        {
                            'name': 'height',
                            'valueType': 'pattern',
                            'pattern': '{value}px',
                            'patternValues': {
                                'value': {
                                    'type': 'direct'
                                }
                            }
                        }
                    ]
                }
            ]
        },
        {
            id: 'layout',
            label: __('Layout', 'gutenverse'),
            component: SelectControl,
            options: [
                {
                    value: 'overlay',
                    label: __('Overlay', 'gutenverse')
                },
                {
                    value: 'card',
                    label: __('Card', 'gutenverse')
                },
            ]
        },
        {
            id: 'titleHeadingType',
            label: __('Title Heading Type', 'gutenverse'),
            component: SelectControl,
            options: [
                {
                    label: __('H1', 'gutenverse'),
                    value: 'h1'
                },
                {
                    label: __('H2', 'gutenverse'),
                    value: 'h2'
                },
                {
                    label: __('H3', 'gutenverse'),
                    value: 'h3'
                },
                {
                    label: __('H4', 'gutenverse'),
                    value: 'h4'
                },
                {
                    label: __('H5', 'gutenverse'),
                    value: 'h5'
                },
                {
                    label: __('H6', 'gutenverse'),
                    value: 'h6'
                },
                {
                    label: __('SPAN', 'gutenverse'),
                    value: 'span'
                },
            ],
        },
        {
            id: 'hover',
            label: __('Hover Style', 'gutenverse'),
            component: SelectControl,
            options: [
                {
                    value: 'none',
                    label: __('None', 'gutenverse')
                },
                {
                    value: 'slide-up',
                    label: __('Slide In Up', 'gutenverse')
                },
                {
                    value: 'fade-in',
                    label: __('Fade In', 'gutenverse')
                },
                {
                    value: 'zoom-in',
                    label: __('Zoom In', 'gutenverse')
                },
            ]
        },
        {
            id: 'zoomIcon',
            label: __('Zoom Icon', 'gutenverse'),
            component: IconSVGControl,
        },
        {
            id: 'zoomText',
            label: __('Zoom Text', 'gutenverse'),
            component: TextControl,
        },
        {
            id: 'linkIcon',
            label: __('Link Icon', 'gutenverse'),
            component: IconSVGControl,
        },
        {
            id: 'linkText',
            label: __('Link Text', 'gutenverse'),
            component: TextControl,
        },
        {
            id: 'filterRemoveAnimation',
            label: __('Remove Animation', 'gutenverse'),
            component: CheckboxControl,
            description: __('If this option is enabled, the gallery items will not have any animation when the filter is applied.', 'gutenverse'),
        }
    ];
};