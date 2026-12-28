import { SelectControl } from 'gutenverse-core/controls';
import { __ } from '@wordpress/i18n';

export const contentPanel = () => {
    return [
        {
            id: 'orientation',
            label: __('Tab Orientation', 'gutenverse'),
            component: SelectControl,
            options: [
                {
                    label: __('Horizontal', 'gutenverse'),
                    value: 'horizontal'
                },
                {
                    label: __('Vertical', 'gutenverse'),
                    value: 'vertical'
                },
                {
                    label: __('Horizontal Center Align', 'gutenverse'),
                    value: 'horizontal-center'
                },
                {
                    label: __('Horizontal Right Align', 'gutenverse'),
                    value: 'horizontal-right'
                },

            ],
        },
    ];
};