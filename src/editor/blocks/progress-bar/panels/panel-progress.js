import { __ } from '@wordpress/i18n';
import { IconSVGControl, RangeControl, SelectControl, TextControl } from 'gutenverse-core/controls';

export const progressPanel = (props) => {
    const { style } = props;

    return [
        {
            id: 'style',
            label: __('Style', 'gutenverse'),
            component: SelectControl,
            options: [
                {
                    label: __('Default', 'gutenverse'),
                    value: 'default'
                },
                {
                    label: __('Inner Content', 'gutenverse'),
                    value: 'inner-content'
                },
                {
                    label: __('Bar Shadow', 'gutenverse'),
                    value: 'bar-shadow'
                },
                {
                    label: __('Tooltip', 'gutenverse'),
                    value: 'tooltip-style'
                },
                {
                    label: __('Tooltip Box', 'gutenverse'),
                    value: 'tooltip-box'
                },
                {
                    label: __('Tooltip Rounded', 'gutenverse'),
                    value: 'tooltip-rounded'
                },
                {
                    label: __('Tooltip Circle', 'gutenverse'),
                    value: 'tooltip-circle'
                },
                {
                    label: __('Switch', 'gutenverse'),
                    value: 'switch'
                },
                {
                    label: __('Ribbon', 'gutenverse'),
                    value: 'ribbon'
                },
            ]
        },
        {
            id: 'title',
            label: __('Title', 'gutenverse'),
            component: TextControl,
        },
        {
            id: 'arrowIcon',
            label: __('Progress Icon', 'gutenverse'),
            component: IconSVGControl,
            show: style === 'inner-content'
        },
        {
            id: 'percentage',
            label: __('Percentage', 'gutenverse'),
            component: RangeControl,
            min: 0,
            max: 100,
            step: 1,
            isParseFloat: true,
            unit: '%',
        },
        {
            id: 'duration',
            label: __('Duration', 'gutenverse'),
            component: RangeControl,
            min: 100,
            max: 10000,
            step: 1,
            isParseFloat: true,
            unit: 'ms',
        },
    ];
};

