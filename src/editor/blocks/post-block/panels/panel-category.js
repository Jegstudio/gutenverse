import { __ } from '@wordpress/i18n';
import { BorderControl, BorderResponsiveControl, BoxShadowControl, ColorControl, DimensionControl, TypographyControl, SelectControl, BackgroundControl, SwitchControl } from 'gutenverse-core/controls';
import { getDeviceType } from 'gutenverse-core/editor-helper';

export const categoryPanel = (props) => {
    const {
        elementId,
        postblockType,
        setAttributes,
        switcher
    } = props;

    const device = getDeviceType();

    return [
        {
            id: 'categoryVerticalAlign',
            label: __('Category Vertical Align', 'gutenverse'),
            show: 'type-5' === postblockType,
            component: SelectControl,
            allowDeviceControl: true,
            options: [
                {
                    label: __('Top', 'gutenverse'),
                    value: 'baseline'
                },
                {
                    label: __('Middle', 'gutenverse'),
                    value: 'center'
                },
                {
                    label: __('Bottom', 'gutenverse'),
                    value: 'end'
                },
            ],
        },
        {
            id: 'categoryColor',
            label: __('Color', 'gutenverse'),
            component: ColorControl,
            liveStyle: [
                {
                    'type': 'color',
                    'id': 'categoryColor',
                    'selector': `.${elementId} .guten-postblock .guten-post-category a`,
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
            id: 'categoryTypography',
            label: __('Typography', 'gutenverse'),
            component: TypographyControl,
        },
        {
            id: 'backgroundCategorySelector',
            label: __('Background Category', 'gutenverse'),
            component: SwitchControl,
            options: [
                {
                    label: __('Color', 'gutenverse'),
                    value: 'color'
                },
                {
                    label: __('Gradient', 'gutenverse'),
                    value: 'gradient'
                },
            ],
            onChange: (value) => setAttributes({ backgroundCategorySelector : value.backgroundCategorySelector }),
        },
        {
            id: 'categoryBackground',
            label: __('Background', 'gutenverse'),
            show: !switcher.backgroundCategorySelector || switcher.backgroundCategorySelector === 'color',
            component: ColorControl,
            liveStyle: [
                {
                    'type': 'color',
                    'id': 'categoryBackground',
                    'selector': `.${elementId} .guten-postblock:not(.postblock-type-5) .guten-post-category,
                        .${elementId}.postblock-type-5 .guten-post-category > span a`,
                    'properties': [
                        {
                            'name': 'background-color',
                            'valueType': 'direct'
                        }
                    ]
                }
            ]
        },
        {
            id: 'categoryGradientBackground',
            show: switcher.backgroundCategorySelector === 'gradient',
            component: BackgroundControl,
            options: ['gradient'],
            liveStyle: [
                {
                    'type': 'background',
                    'id': 'categoryGradientBackground',
                    'selector': `.${elementId} .guten-postblock .guten-post-category`,
                }
            ]
        },
        {
            id: 'categoryMargin',
            label: __('Margin', 'gutenverse'),
            component: DimensionControl,
            position: ['top', 'right', 'bottom', 'left'],
            allowDeviceControl: true,
            units: {
                px: {
                    text: 'px',
                    unit: 'px'
                },
                em: {
                    text: 'em',
                    unit: 'em'
                },
                percent: {
                    text: '%',
                    unit: '%'
                },
            },
        },
        {
            id: 'categoryPadding',
            label: __('Padding', 'gutenverse'),
            component: DimensionControl,
            position: ['top', 'right', 'bottom', 'left'],
            allowDeviceControl: true,
            units: {
                px: {
                    text: 'px',
                    unit: 'px'
                },
                em: {
                    text: 'em',
                    unit: 'em'
                },
                percent: {
                    text: '%',
                    unit: '%'
                },
            },
        },
        {
            id: 'categoryBorder',
            show: device === 'Desktop',
            label: __('Border', 'gutenverse'),
            component: BorderControl,
            liveStyle: [
                {
                    'type': 'border',
                    'id': 'categoryBorder',
                    'selector': `.${elementId} .guten-postblock:not(.postblock-type-5) .guten-post-category,
                        .${elementId}.postblock-type-5 .guten-post-category > span a`,
                }
            ]
        },
        {
            id: 'categoryBorderResponsive',
            show: device !== 'Desktop',
            label: __('Border', 'gutenverse'),
            component: BorderResponsiveControl,
            allowDeviceControl: true,
            liveStyle: [
                {
                    'type': 'borderResponsive',
                    'id': 'categoryBorderResponsive',
                    'selector': `.${elementId} .guten-postblock:not(.postblock-type-5) .guten-post-category,
                        .${elementId}.postblock-type-5 .guten-post-category > span a`,
                }
            ]
        },
        {
            id: 'categoryShadow',
            label: __('Box Shadow', 'gutenverse'),
            component: BoxShadowControl,
            liveStyle: [
                {
                    'type': 'boxShadow',
                    'id': 'categoryShadow',
                    'properties': [
                        {
                            'name': 'box-shadow',
                            'valueType': 'direct'
                        }
                    ],
                    'selector': `.${elementId} .guten-postblock:not(.postblock-type-5) .guten-post-category,
                        .${elementId}.postblock-type-5 .guten-post-category > span a`,
                }
            ]
        },
    ];
};