
import { __ } from '@wordpress/i18n';
import { IconRadioControl, TextControl, RangeControl, SelectControl } from 'gutenverse-core/controls';
import { AlignCenter, AlignJustify, AlignLeft, AlignRight } from 'gutenverse-core/components';

export const panelRating = () => {
    return [
        {
            id: 'align',
            label: __('Alignment', 'gutenverse'),
            component: IconRadioControl,
            allowDeviceControl: true,
            options: [
                {
                    label: __('Align Left', 'gutenverse'),
                    value: 'flex-start',
                    icon: <AlignLeft/>,
                },
                {
                    label: __('Align Center', 'gutenverse'),
                    value: 'center',
                    icon: <AlignCenter/>,
                },
                {
                    label: __('Align Right', 'gutenverse'),
                    value: 'flex-end',
                    icon: <AlignRight/>,
                },
                {
                    label: __('Align Justify', 'gutenverse'),
                    value: 'space-between',
                    icon: <AlignJustify/>,
                },
            ],
        },
        {
            id: 'title',
            label: __('Title', 'gutenverse'),
            component: TextControl,
        },
        {
            id: 'starIcon',
            label: __('Star Style', 'gutenverse'),
            component: SelectControl,
            options: [
                {
                    label: __('Default', 'gutenverse'),
                    value: 'default'
                },
                {
                    label: __('Default Fill', 'gutenverse'),
                    value: 'fill'
                },
                {
                    label: __('Sharp', 'gutenverse'),
                    value: 'sharp'
                },
                {
                    label: __('Sharp Fill', 'gutenverse'),
                    value: 'sharp-fill'
                },
                {
                    label: __('Thumbs Up', 'gutenverse'),
                    value: 'thumbs'
                },
                {
                    label: __('Smiley Fill', 'gutenverse'),
                    value: 'smile-2'
                },
            ]
        },
        {
            id: 'rating',
            label: __('Rating', 'gutenverse'),
            component: RangeControl,
            isParseFloat: true,
            liveUpdate: true,
            min: 0,
            max: 10,
            step: 0.1,
        },
        {
            id: 'total',
            label: __('Total', 'gutenverse'),
            component: RangeControl,
            liveUpdate: true,
            isParseFloat: true,
            min: 0,
            max: 10,
            step: 1,
        },
    ];
};
