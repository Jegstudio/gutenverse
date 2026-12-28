import { __ } from '@wordpress/i18n';

import { AlignCenter, AlignLeft, AlignRight } from 'gutenverse-core/components';
import { ColorControl, IconRadioControl, RangeControl, SelectControl } from 'gutenverse-core/controls';

export const dividerPanel = ({ elementId }) => {
    return [
        {
            id: 'type',
            label: __('Type', 'gutenverse'),
            component: SelectControl,
            options: [
                {
                    label: __('Default', 'gutenverse'),
                    value: 'default'
                },
                {
                    label: __('Double', 'gutenverse'),
                    value: 'double'
                },
                {
                    label: __('Dotted', 'gutenverse'),
                    value: 'dotted'
                },
                {
                    label: __('Dashed', 'gutenverse'),
                    value: 'dashed'
                },
                {
                    label: __('Curly', 'gutenverse'),
                    value: 'curly'
                },
                {
                    label: __('Curved', 'gutenverse'),
                    value: 'curved'
                },
                {
                    label: __('Slashed', 'gutenverse'),
                    value: 'slashed'
                },
                {
                    label: __('Squared', 'gutenverse'),
                    value: 'squared'
                },
                {
                    label: __('Wavy', 'gutenverse'),
                    value: 'wavy'
                },
                {
                    label: __('Zigzag', 'gutenverse'),
                    value: 'zigzag'
                },
                {
                    label: __('Multiple', 'gutenverse'),
                    value: 'multiple'
                },
                {
                    label: __('Arrows', 'gutenverse'),
                    value: 'arrows'
                },
                {
                    label: __('Pluses', 'gutenverse'),
                    value: 'pluses'
                },
                {
                    label: __('Rhombus', 'gutenverse'),
                    value: 'rhombus'
                },
                {
                    label: __('Parallelogram', 'gutenverse'),
                    value: 'parallelogram'
                },
                {
                    label: __('Rectangles', 'gutenverse'),
                    value: 'rectangles'
                },
                {
                    label: __('Fir Trees', 'gutenverse'),
                    value: 'fir'
                },
                {
                    label: __('Half Round', 'gutenverse'),
                    value: 'halfrounds'
                },
                {
                    label: __('Leaves', 'gutenverse'),
                    value: 'leaves'
                },
                {
                    label: __('Stripes', 'gutenverse'),
                    value: 'stripes'
                },
                {
                    label: __('Squares', 'gutenverse'),
                    value: 'squares'
                },
                {
                    label: __('Trees', 'gutenverse'),
                    value: 'trees'
                },
                {
                    label: __('Tribal', 'gutenverse'),
                    value: 'tribal'
                },
                {
                    label: __('X', 'gutenverse'),
                    value: 'x'
                },
            ]
        },
        {
            id: 'width',
            label: __('Width', 'gutenverse'),
            component: RangeControl,
            allowDeviceControl: true,
            unit: '%',
            min: 10,
            max: 100,
            step: 1,
            liveStyle: [
                {
                    'type': 'plain',
                    'id': 'width',
                    'selector': `.${elementId} .guten-divider-wrapper`,
                    'responsive': true,
                    'properties': [
                        {
                            'name': 'width',
                            'valueType': 'pattern',
                            'pattern': '{value}%',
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
            id: 'size',
            label: __('Size', 'gutenverse'),
            component: RangeControl,
            allowDeviceControl: true,
            unit: 'px',
            min: 1,
            max: 100,
            step: 0.1,
            liveStyle: [
                {
                    'type': 'plain',
                    'id': 'size',
                    'selector': `.${elementId} .guten-divider-style`,
                    'responsive': true,
                    'properties': [
                        {
                            'name': '--divider-pattern-height',
                            'valueType': 'pattern',
                            'pattern': '{value}px',
                            'patternValues': {
                                'value': {
                                    'type': 'direct'
                                }
                            }
                        }
                    ]
                },
                {
                    'type': 'plain',
                    'id': 'size',
                    'selector': `.${elementId} .guten-divider-line`,
                    'responsive': true,
                    'properties': [
                        {
                            'name': 'border-width',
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
            id: 'gap',
            label: __('Gap', 'gutenverse'),
            component: RangeControl,
            allowDeviceControl: true,
            unit: 'px',
            min: 1,
            max: 50,
            step: 1,
            liveStyle: [
                {
                    'type': 'plain',
                    'id': 'gap',
                    'selector': `.${elementId} .guten-divider-wrapper`,
                    'responsive': true,
                    'properties': [
                        {
                            'name': 'padding',
                            'valueType': 'pattern',
                            'pattern': '{value}px 0',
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
            id: 'dividerColor',
            label: __('Color', 'gutenverse'),
            component: ColorControl,
            liveStyle: [
                {
                    'type': 'color',
                    'id': 'dividerColor',
                    'selector': `.${elementId} .guten-divider-line`,
                    'properties': [
                        {
                            'name': 'border-color',
                            'valueType': 'direct',
                        }
                    ]
                },
                {
                    'type': 'color',
                    'id': 'dividerColor',
                    'selector': `.${elementId} .guten-divider-style`,
                    'properties': [
                        {
                            'name': 'background-color',
                            'valueType': 'direct',
                        }
                    ]
                }
            ]
        },
        {
            id: 'dividerAlign',
            label: __('Alignment', 'gutenverse'),
            component: IconRadioControl,
            allowDeviceControl: true,
            options: [
                {
                    label: __('Align Left', 'gutenverse'),
                    value: 'left',
                    icon: <AlignLeft />,
                },
                {
                    label: __('Align Center', 'gutenverse'),
                    value: 'center',
                    icon: <AlignCenter />,
                },
                {
                    label: __('Align Right', 'gutenverse'),
                    value: 'right',
                    icon: <AlignRight />,
                },
            ],
        },
    ];
};