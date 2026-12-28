import { __ } from '@wordpress/i18n';
import { CheckboxControl, SelectControl, TextControl } from 'gutenverse-core/controls';

export const settingPanel = (props) => {
    const {
        postLink
    } = props;

    return [
        {
            id: 'htmlTag',
            label: __('HTML Tag', 'gutenverse'),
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
                    label: __('P', 'gutenverse'),
                    value: 'p'
                },
            ],
        },
        {
            id: 'postLink',
            label: __('Make Title a Link', 'gutenverse'),
            component: CheckboxControl,
        },
        {
            id: 'postLinkTarget',
            show: !!postLink,
            label: __('Open in A New Tab', 'gutenverse'),
            component: CheckboxControl,
        },
        {
            id: 'postLinkRel',
            show: !!postLink,
            label: __('Link Rel', 'gutenverse'),
            component: TextControl,
        },
    ];
};