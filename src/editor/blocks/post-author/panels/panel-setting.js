import { __ } from '@wordpress/i18n';
import { CheckboxControl, SelectControl, TextControl, IconRadioControl } from 'gutenverse-core/controls';
import { AlignCenter, AlignJustify, AlignLeft, AlignRight } from 'gutenverse-core/components';

export const settingPanel = (props) => {
    const {
        authorLink
    } = props;

    return [
        {
            id: 'authorType',
            label: __('Author Type', 'gutenverse'),
            component: SelectControl,
            options: [
                {
                    label: __('First Name', 'gutenverse'),
                    value: 'first_name'
                },
                {
                    label: __('Last Name', 'gutenverse'),
                    value: 'last_name'
                },
                {
                    label: __('First + Last Name', 'gutenverse'),
                    value: 'first_last'
                },
                {
                    label: __('Last + First Name', 'gutenverse'),
                    value: 'last_first'
                },
                {
                    label: __('Nick Name', 'gutenverse'),
                    value: 'nick_name'
                },
                {
                    label: __('Display Name', 'gutenverse'),
                    value: 'display_name'
                },
                {
                    label: __('User Name', 'gutenverse'),
                    value: 'user_name'
                },
                {
                    label: __('None', 'gutenverse'),
                    value: 'none'
                },
            ],
        },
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
            id: 'verticalAlignment',
            label: __('Vertical Alignment', 'gutenverse'),
            component: SelectControl,
            allowDeviceControl: true,
            options: [
                {
                    label: __('Top', 'gutenverse'),
                    value: 'start',
                },
                {
                    label: __('Middle', 'gutenverse'),
                    value: 'center',
                },
                {
                    label: __('Bottom', 'gutenverse'),
                    value: 'end',
                },
            ],
        },
        {
            id: 'authorAvatar',
            label: __('Show Avatar', 'gutenverse'),
            component: CheckboxControl,
        },
        {
            id: 'authorLink',
            label: __('Make Author a Link', 'gutenverse'),
            component: CheckboxControl,
        },
        {
            id: 'authorBio',
            label: __('Show Biography', 'gutenverse'),
            component: CheckboxControl,
        },
        {
            id: 'authorLinkTarget',
            show: !!authorLink,
            label: __('Open in A New Tab', 'gutenverse'),
            component: CheckboxControl,
        },
        {
            id: 'authorLinkRel',
            show: !!authorLink,
            label: __('Link Rel', 'gutenverse'),
            component: TextControl,
        },
    ];
};