import { __ } from '@wordpress/i18n';

import { ColorControl, IconRadioControl, SwitchControl, TextShadowControl, TextStrokeControl, TypographyControl } from 'gutenverse-core/controls';
import { AlignCenter, AlignJustify, AlignLeft, AlignRight } from 'gutenverse-core/components';

export const stylePanel = (props) => {
    const {
        elementId,
        switcher,
        setSwitcher
    } = props;

    return [
        {
            id: 'alignment',
            label: __('Alignment', 'gutenverse'),
            component: IconRadioControl,
            allowDeviceControl: true,
            options: [
                {
                    label: __('Align Left', 'gutenverse'),
                    value: 'flex-start',
                    icon: <AlignLeft />,
                },
                {
                    label: __('Align Center', 'gutenverse'),
                    value: 'center',
                    icon: <AlignCenter />,
                },
                {
                    label: __('Align Right', 'gutenverse'),
                    value: 'flex-end',
                    icon: <AlignRight />,
                },
                {
                    label: __('Align Right', 'gutenverse'),
                    value: 'space-between',
                    icon: <AlignJustify />,
                },
            ],
        },
        {
            id: 'typography',
            label: __('Typography', 'gutenverse'),
            component: TypographyControl,
        },
        {
            id: '__styleHover',
            component: SwitchControl,
            options: [
                {
                    value: 'normal',
                    label: __('Normal', 'gutenverse')
                },
                {
                    value: 'hover',
                    label: __('Hover', 'gutenverse')
                }
            ],
            onChange: ({__styleHover}) => setSwitcher({...switcher, styleHover: __styleHover})
        },
        {
            id: 'color',
            show: !switcher.styleHover || switcher.styleHover === 'normal',
            label: __('Text color', 'gutenverse'),
            component: ColorControl,
            liveStyle: [
                {
                    'type': 'color',
                    'id': 'color',
                    'selector': `.${elementId} h1, .${elementId} h2, .${elementId} h3, .${elementId} h4, .${elementId} h5, .${elementId} h6, .${elementId} span, .${elementId} a`,
                    'properties': [
                        {
                            'name': 'color',
                            'valueType': 'direct'
                        }
                    ]
                }
            ]
        },
        {
            id: 'textShadow',
            show: !switcher.styleHover || switcher.styleHover === 'normal',
            label: __('Text Shadow', 'gutenverse'),
            component: TextShadowControl,
            liveStyle: [
                {
                    'type': 'textShadow',
                    'id': 'textShadow',
                    'properties': [
                        {
                            'name': 'text-shadow',
                            'valueType': 'direct'
                        }
                    ],
                    'selector': `.${elementId} h1, .${elementId} h2, .${elementId} h3, .${elementId} h4, .${elementId} h5, .${elementId} h6, .${elementId} span, .${elementId} a`,
                }
            ]
        },
        {
            id: 'textStroke',
            show: !switcher.styleHover || switcher.styleHover === 'normal',
            label: __('Text Stroke', 'gutenverse'),
            component: TextStrokeControl,
            liveStyle: [
                {
                    'type': 'textStroke',
                    'id': 'textStroke',
                    'selector': `.${elementId} h1, .${elementId} h2, .${elementId} h3, .${elementId} h4, .${elementId} h5, .${elementId} h6, .${elementId} span, .${elementId} a`,
                }
            ]
        },
        {
            id: 'colorHover',
            show: switcher.styleHover === 'hover',
            label: __('Hover Text color', 'gutenverse'),
            component: ColorControl,
            liveStyle: [
                {
                    'type': 'color',
                    'id': 'colorHover',
                    'selector': `.${elementId}:hover h1, .${elementId}:hover h2, .${elementId}:hover h3, .${elementId}:hover h4, .${elementId}:hover h5, .${elementId}:hover h6, .${elementId}:hover span, .${elementId}:hover a`,
                    'properties': [
                        {
                            'name': 'color',
                            'valueType': 'direct'
                        }
                    ],
                }
            ]
        },
        {
            id: 'textShadowHover',
            show: switcher.styleHover === 'hover',
            label: __('Hover Text Shadow', 'gutenverse'),
            component: TextShadowControl,
            liveStyle: [
                {
                    'type': 'textShadow',
                    'id': 'textShadowHover',
                    'properties': [
                        {
                            'name': 'text-shadow',
                            'valueType': 'direct'
                        }
                    ],
                    'selector': `.${elementId}:hover h1 , .${elementId}:hover h2 , .${elementId}:hover h3 , .${elementId}:hover h4 , .${elementId}:hover h5 , .${elementId}:hover h6`,
                }
            ]
        },
        {
            id: 'textStrokeHover',
            show: switcher.styleHover === 'hover',
            label: __('Hover Text Stroke', 'gutenverse'),
            component: TextStrokeControl,
            liveStyle: [
                {
                    'type': 'textStroke',
                    'id': 'textStrokeHover',
                    'selector': `.${elementId}:hover h1 , .${elementId}:hover h2 , .${elementId}:hover h3 , .${elementId}:hover h4 , .${elementId}:hover h5 , .${elementId}:hover h6`,
                }
            ]
        },
        {
            id: 'searchTextColor',
            show: !switcher.styleHover || switcher.styleHover === 'normal',
            label: __('Search Text color', 'gutenverse'),
            component: ColorControl,
            liveStyle: [
                {
                    'type': 'color',
                    'id': 'searchTextColor',
                    'selector': `.${elementId} h1 .search-input-text, .${elementId} h2 .search-input-text, .${elementId} h3 .search-input-text, .${elementId} h4 .search-input-text, .${elementId} h5 .search-input-text, .${elementId} h6 .search-input-text`,
                    'properties': [
                        {
                            'name': 'color',
                            'valueType': 'direct'
                        }
                    ]
                }
            ]
        },
        {
            id: 'searchTextShadow',
            show: !switcher.styleHover || switcher.styleHover === 'normal',
            label: __('Search Text Shadow', 'gutenverse'),
            component: TextShadowControl,
            liveStyle: [
                {
                    'type': 'textShadow',
                    'id': 'searchTextShadow',
                    'properties': [
                        {
                            'name': 'text-shadow',
                            'valueType': 'direct'
                        }
                    ],
                    'selector': `.${elementId} h1 .search-input-text, .${elementId} h2 .search-input-text, .${elementId} h3 .search-input-text, .${elementId} h4 .search-input-text, .${elementId} h5 .search-input-text, .${elementId} h6 .search-input-text`,
                }
            ]
        },
        {
            id: 'searchTextStroke',
            show: !switcher.styleHover || switcher.styleHover === 'normal',
            label: __('Search Text Stroke', 'gutenverse'),
            component: TextStrokeControl,
            liveStyle: [
                {
                    'type': 'textStroke',
                    'id': 'searchTextStroke',
                    'selector': `.${elementId} h1 .search-input-text, .${elementId} h2 .search-input-text, .${elementId} h3 .search-input-text, .${elementId} h4 .search-input-text, .${elementId} h5 .search-input-text, .${elementId} h6 .search-input-text`,
                }
            ]
        },
        {
            id: 'searchTextColorHover',
            show: switcher.styleHover === 'hover',
            label: __('Hover Search Text color', 'gutenverse'),
            component: ColorControl,
            liveStyle: [
                {
                    'type': 'color',
                    'id': 'searchTextColorHover',
                    'selector': `.${elementId}:hover h1 .search-input-text, .${elementId}:hover h2 .search-input-text, .${elementId}:hover h3 .search-input-text, .${elementId}:hover h4 .search-input-text, .${elementId}:hover h5 .search-input-text, .${elementId}:hover h6 .search-input-text`,
                    'properties': [
                        {
                            'name': 'color',
                            'valueType': 'direct'
                        }
                    ],
                }
            ]
        },
        {
            id: 'searchTextShadowHover',
            show: switcher.styleHover === 'hover',
            label: __('Hover Search Text Shadow', 'gutenverse'),
            component: TextShadowControl,
            liveStyle: [
                {
                    'type': 'textShadow',
                    'id': 'searchTextShadowHover',
                    'properties': [
                        {
                            'name': 'text-shadow',
                            'valueType': 'direct'
                        }
                    ],
                    'selector': `.${elementId}:hover h1 .search-input-text, .${elementId}:hover h2 .search-input-text, .${elementId}:hover h3 .search-input-text, .${elementId}:hover h4 .search-input-text, .${elementId}:hover h5 .search-input-text, .${elementId}:hover h6 .search-input-text`,
                }
            ]
        },
        {
            id: 'searchTextStrokeHover',
            show: switcher.styleHover === 'hover',
            label: __('Hover Search Text Stroke', 'gutenverse'),
            component: TextStrokeControl,
            liveStyle: [
                {
                    'type': 'textStroke',
                    'id': 'searchTextStrokeHover',
                    'selector': `.${elementId}:hover h1 .search-input-text, .${elementId}:hover h2 .search-input-text, .${elementId}:hover h3 .search-input-text, .${elementId}:hover h4 .search-input-text, .${elementId}:hover h5 .search-input-text, .${elementId}:hover h6 .search-input-text`,
                }
            ]
        },
    ];
};

