import { __ } from '@wordpress/i18n';
import { BackgroundControl, SelectControl} from 'gutenverse-core/controls';

export const panelOverlay = (props) => {
    const {
        elementId,
    } = props;

    return [
        {
            id: 'iconBoxHoverOverlay',
            component: BackgroundControl,
            allowDeviceControl: true,
            options: ['default', 'gradient'],
            liveStyle: [
                {
                    'type': 'background',
                    'id': 'iconBoxHoverOverlay',
                    'selector': `.${elementId}.guten-icon-box .guten-icon-box-wrapper::before`,
                }
            ],
        },
        {
            id: 'iconBoxOverlayDirection',
            label: __('Overlay Direction', 'gutenverse'),
            component: SelectControl,
            options: [
                {
                    label: __('Left', 'gutenverse'),
                    value: 'left'
                },
                {
                    label: __('Right', 'gutenverse'),
                    value: 'right'
                },
                {
                    label: __('Top', 'gutenverse'),
                    value: 'top'
                },
                {
                    label: __('Bottom', 'gutenverse'),
                    value: 'bottom'
                },
                {
                    label: __('Arise', 'gutenverse'),
                    value: 'arise'
                },
            ]
        },
    ];
};

