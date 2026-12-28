import { __ } from '@wordpress/i18n';
import { getDeviceType } from 'gutenverse-core/editor-helper';
import { ImageControl, RangeControl, SelectControl, TextControl, IconSVGControl } from 'gutenverse-core/controls';
import { getDefaultImageLoad } from "../../../helper";

export const panelIcon = (props) => {
    const {
        elementId,
        iconType,
        altType,
        imageLoad,
        lazyLoad,
    } = props;
    const defaultImageLoad = getDefaultImageLoad(imageLoad, lazyLoad);


    const deviceType = getDeviceType();

    return [
        {
            id: 'iconType',
            label: __('Icon Type', 'gutenverse'),
            component: SelectControl,
            options: [
                {
                    value: 'none',
                    label: __('None', 'gutenverse')
                },
                {
                    value: 'icon',
                    label: __('Icon', 'gutenverse')
                },
                {
                    value: 'image',
                    label: __('Image', 'gutenverse')
                },
                {
                    value: 'svg',
                    label: 'SVG'
                },
            ],
        },
        {
            id: 'icon',
            label: __('Icon', 'gutenverse'),
            component: IconSVGControl,
            show: iconType && (iconType === 'icon' || iconType === 'svg'),
        },
        {
            id: 'iconSize',
            show: iconType && (iconType === 'icon' || iconType === 'svg'),
            label: __('Icon Size', 'gutenverse'),
            component: RangeControl,
            allowDeviceControl: true,
            unit: 'px',
            min: 1,
            max: 200,
            step: 1,
            liveStyle: [
                {
                    'type': 'plain',
                    'id': 'iconSize',
                    'responsive': true,
                    'selector': `.${elementId} .guten-icon-box-wrapper .icon-box-header.icon-box .icon i`,
                    'properties': [
                        {
                            'name': 'font-size',
                            'valueType': 'pattern',
                            'pattern': '{value}px',
                            'patternValues': {
                                'value': {
                                    'type': 'direct',
                                },

                            }
                        }
                    ],
                },
                {
                    'type': 'plain',
                    'id': 'iconSize',
                    'responsive': true,
                    'selector': `.${elementId} .guten-icon-box-wrapper .icon-box-header.icon-box .icon svg`,
                    'properties': [
                        {
                            'name': 'font-size',
                            'valueType': 'pattern',
                            'pattern': '{value}px',
                            'patternValues': {
                                'value': {
                                    'type': 'direct',
                                },

                            }
                        }
                    ],
                }
            ],
        },
        {
            id: 'image',
            show: iconType && iconType === 'image',
            label: __('Icon Type', 'gutenverse'),
            component: ImageControl,
        },
        {
            id: 'imageLoad',
            label: __('Image Load', 'gutenverse'),
            component: SelectControl,
            defaultValue: defaultImageLoad,
            show: iconType && iconType === 'image',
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
            id: 'altType',
            label: __('Alt Type', 'gutenverse'),
            component: SelectControl,
            options: [
                {
                    label: __('None', 'gutenverse'),
                    value: 'none'
                },
                {
                    label: __('Alt from Image', 'gutenverse'),
                    value: 'original'
                },
                {
                    label: __('Custom Alt', 'gutenverse'),
                    value: 'custom'
                },
            ]
        },
        {
            id: 'imageAlt',
            show: iconType && iconType === 'image' && altType === 'custom',
            label: __('Image Alt', 'gutenverse'),
            component: TextControl,
        },
        {
            id: 'imageFit',
            show: iconType && iconType === 'image',
            label: __('Image Fit Content', 'gutenverse'),
            component: SelectControl,
            options: [
                {
                    value: 'fill',
                    label: __('Default', 'gutenverse')
                },
                {
                    value: 'contain',
                    label: __('Contain', 'gutenverse')
                },
                {
                    value: 'cover',
                    label: __('Cover', 'gutenverse')
                },
                {
                    value: 'none',
                    label: __('None', 'gutenverse')
                },
                {
                    value: 'scale-down',
                    label: __('Scale Down', 'gutenverse')
                },
            ],
        },
        {
            id: 'imageWidthResponsive',
            show: iconType && iconType === 'image' && deviceType !== 'Desktop',
            label: __('Image Width', 'gutenverse'),
            component: RangeControl,
            allowDeviceControl: true,
            unit: 'px',
            min: 1,
            max: 400,
            step: 1,
            isParseFloat: true,
            liveStyle: [
                {
                    'type': 'plain',
                    'id': 'imageWidthResponsive',
                    'selector': `.${elementId} .guten-icon-box-wrapper .icon-box .icon`,
                    'responsive': true,
                    'properties': [
                        {
                            'name': 'width',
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
            ],
        },
        {
            id: 'imageHeightResponsive',
            show: iconType && iconType === 'image' && deviceType !== 'Desktop',
            label: __('Image Height', 'gutenverse'),
            component: RangeControl,
            allowDeviceControl: true,
            unit: 'px',
            min: 1,
            max: 400,
            step: 1,
            isParseFloat: true,
            liveStyle: [
                {
                    'type': 'plain',
                    'id': 'imageHeightResponsive',
                    'selector': `.${elementId} .guten-icon-box-wrapper .icon-box .icon`,
                    'responsive': true,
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
            ],
        },
        {
            id: 'imageWidth',
            show: iconType && iconType === 'image' && deviceType === 'Desktop',
            label: __('Image Width', 'gutenverse'),
            showDeviceControl: true,
            component: RangeControl,
            unit: 'px',
            min: 1,
            max: 400,
            step: 1,
            isParseFloat: true,
            liveStyle: [
                {
                    'type': 'plain',
                    'id': 'imageWidth',
                    'selector': `.${elementId} .guten-icon-box-wrapper .icon-box .icon`,
                    'properties': [
                        {
                            'name': 'width',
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
            ],
        },
        {
            id: 'imageHeight',
            show: iconType && iconType === 'image' && deviceType === 'Desktop',
            label: __('Image Height', 'gutenverse'),
            showDeviceControl: true,
            component: RangeControl,
            unit: 'px',
            min: 1,
            max: 400,
            step: 1,
            isParseFloat: true,
            liveStyle: [
                {
                    'type': 'plain',
                    'id': 'imageHeight',
                    'selector': `.${elementId} .guten-icon-box-wrapper .icon-box .icon`,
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
            ],
        },
    ];
};

