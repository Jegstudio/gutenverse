import { __ } from '@wordpress/i18n';
import { NumberControl, SelectControl } from 'gutenverse-core/controls';

export const exitAnimationPanel = () => {
    return [
        {
            id: 'exitAnimation',
            label: __('Animation', 'gutenverse'),
            component: SelectControl,
            options: [
                {
                    label: __('None', 'gutenverse'),
                    value: ''
                },
                {
                    label: __('Fade Out', 'gutenverse'),
                    value: 'fadeIn'
                },
                {
                    label: __('Fade Out Left', 'gutenverse'),
                    value: 'fadeInLeft'
                },
                {
                    label: __('Fade Out Up', 'gutenverse'),
                    value: 'fadeInDown'
                },
                {
                    label: __('Fade Out Right', 'gutenverse'),
                    value: 'fadeInRight'
                },
                {
                    label: __('Fade Out Down', 'gutenverse'),
                    value: 'fadeInUp'
                },
                {
                    label: __('Slide Out Left', 'gutenverse'),
                    value: 'slideInLeft'
                },
                {
                    label: __('Slide Out Up', 'gutenverse'),
                    value: 'slideInDown'
                },
                {
                    label: __('Slide Out Right', 'gutenverse'),
                    value: 'slideInRight'
                },
                {
                    label: __('Slide Out Down', 'gutenverse'),
                    value: 'slideInUp'
                },
            ],
        },
        {
            id: 'exitAnimationDuration',
            label: __('Duration', 'gutenverse'),
            component: SelectControl,
            options: [
                {
                    label: __('Normal', 'gutenverse'),
                    value: '1000'
                },
                {
                    label: __('Slow', 'gutenverse'),
                    value: '2000'
                },
                {
                    label: __('Fast', 'gutenverse'),
                    value: '700'
                },
            ]
        },
        {
            id: 'exitAnimationDelay',
            label: __('Delay (ms)', 'gutenverse'),
            component: NumberControl,
            description: __('Input in miliseconds (ms). Later will be converted into second (s)', 'gutenverse'),
            min: 0,
            step: 100
        }
    ];
};
