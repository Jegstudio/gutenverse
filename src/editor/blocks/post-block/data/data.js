import { __ } from '@wordpress/i18n';
export const paginationSwitcher = (paginationMode) => {
    switch (paginationMode) {
        case 'prevnext':
        case 'normal-prevnext':
            return [
                { value: 'normal', label: __('Normal', 'gutenverse') },
                { value: 'hover', label: __('Hover', 'gutenverse') },
                { value: 'disabled', label: __('Disabled', 'gutenverse') }
            ];
        case 'number':
        case 'normal-number':
            return [
                { value: 'normal', label: __('Normal', 'gutenverse') },
                { value: 'hover', label: __('Hover', 'gutenverse') },
                { value: 'current', label: __('Active', 'gutenverse') }
            ];
        default:
            return [
                { value: 'normal', label: __('Normal', 'gutenverse') },
                { value: 'hover', label: __('Hover', 'gutenverse') }
            ];
    }
};