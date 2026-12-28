import { __ } from '@wordpress/i18n';

import { AlignCenter, AlignLeft, AlignRight } from 'gutenverse-core/components';
import { CheckboxControl, IconRadioControl, RangeControl, RepeaterControl, SelectControl, SizeControl, TextControl } from 'gutenverse-core/controls';

export const settingPanel = (props) => {
    const {
        elementId,
        textType,
        style,
    } = props;

    const showLetterSpeed = () => {
        return ['typing', 'swirl', 'blinds', 'wave'].includes(style);
    };

    const animationStyles = () => {
        const styles = [
            { value: 'bend', label: __('Bend', 'gutenverse') },
            { value: 'blinds', label: __('Blinds', 'gutenverse') },
            { value: 'bounce', label: __('Bounce', 'gutenverse') },
            { value: 'drop', label: __('Drop', 'gutenverse') },
            { value: 'fade', label: __('Fade', 'gutenverse') },
            { value: 'fall', label: __('Fall', 'gutenverse') },
            { value: 'flip', label: __('Flip', 'gutenverse') },
            { value: 'jump', label: __('Jump', 'gutenverse') },
            { value: 'pop', label: __('Pop', 'gutenverse') },
            { value: 'rising', label: __('Rising', 'gutenverse') },
            { value: 'rubber-band', label: __('Rubber Band', 'gutenverse') },
            { value: 'slide-down', label: __('Slide Down', 'gutenverse') },
            { value: 'slide-left', label: __('Slide Left', 'gutenverse') },
            { value: 'slide-right', label: __('Slide Right', 'gutenverse') },
            { value: 'slide-up', label: __('Slide Up', 'gutenverse') },
            { value: 'swing', label: __('Swing', 'gutenverse') },
            { value: 'swirl', label: __('Swirl', 'gutenverse') },
            { value: 'wave', label: __('Wave', 'gutenverse') },
            { value: 'zoom', label: __('Zoom', 'gutenverse') },
            { value: 'typing', label: __('Typing', 'gutenverse')},
            // { value: 'clip', label: __('Typing')},
        ];
        if (textType == 'default') {
            styles.unshift({ value: 'none', label: __('None', 'gutenverse') });
        }
        return styles;
    };

    return [
        {
            id: 'textType',
            label: __('Text Type', 'gutenverse'),
            component: SelectControl,
            options: [
                {
                    label: __('Default', 'gutenverse'),
                    value: 'default',
                },
                {
                    label: __('Rotation', 'gutenverse'),
                    value: 'rotation',
                },
                {
                    label: __('Highlighted', 'gutenverse'),
                    value: 'highlighted',
                },
            ]
        },
        {
            id: 'titleTag',
            label: __('Title Tag', 'gutenverse'),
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
                    label: __('SPAN', 'gutenverse'),
                    value: 'span'
                },
            ],
        },
        {
            id: 'style',
            show: textType !== 'highlighted',
            label: __('Animation Style', 'gutenverse'),
            component: SelectControl,
            options: animationStyles()
        },
        {
            id: 'highlightedStyle',
            show: textType === 'highlighted',
            label: __('Highlighted Style', 'gutenverse'),
            component: SelectControl,
            options: [
                { label: __('Circle', 'gutenverse'), value: 'circle' },
                { label: __('Curly', 'gutenverse'), value: 'curly' },
                { label: __('Underline', 'gutenverse'), value: 'underline' },
                { label: __('Double', 'gutenverse'), value: 'double' },
                { label: __('Double Underline', 'gutenverse'), value: 'double-underline' },
                { label: __('Underline Zigzag', 'gutenverse'), value: 'underline-zigzag' },
                { label: __('Diagonal', 'gutenverse'), value: 'diagonal' },
                { label: __('Strikethrough', 'gutenverse'), value: 'strikethrough' },
                { label: __('X', 'gutenverse'), value: 'x' },
            ]

        },
        {
            id: 'beforeTextAnimated',
            label: __('Before Text Animated', 'gutenverse'),
            component: TextControl,
        },
        {
            id: 'text',
            show: (textType === 'default') || textType === 'highlighted',
            label: __('Animated Text', 'gutenverse'),
            component: TextControl
        },
        {
            id: 'rotationTexts',
            show: textType === 'rotation',
            label: __('Text Rotation', 'gutenverse'),
            component: RepeaterControl,
            titleFormat: '<strong><%= value.rotationText%></strong>',
            options: [
                {
                    id: 'rotationText',
                    label: __('Title', 'gutenverse'),
                    component: TextControl,
                }
            ]
        },
        {
            id: 'afterTextAnimated',
            label: __('After Text Animated', 'gutenverse'),
            component: TextControl,
        },
        {
            id: 'alignText',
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
            ],
        },
        {
            id: 'displayDuration',
            show: style !== 'none',
            label: __('Display Duration', 'gutenverse'),
            component: RangeControl,
            min: 0,
            max: 10000,
            step: 100,
            unit: 'ms',
        },
        {
            id: 'animationDuration',
            show: style !== 'none',
            label: showLetterSpeed() && textType !== 'highlighted'? __('Letter Speed In', 'gutenverse') : __('Animation Duration', 'gutenverse'),
            component: RangeControl,
            min: 0,
            max: 10000,
            step: 100,
            unit: 'ms',
        },
        {
            id: 'transitionDuration',
            show: style !== 'none',
            label: showLetterSpeed() && textType !== 'highlighted'? __('Letter Speed Out', 'gutenverse') : __('Transition Duration', 'gutenverse'),
            component: RangeControl,
            min: 0,
            max: 10000,
            step: 100,
            unit: 'ms',
        },
        {
            id: 'splitByWord',
            show: textType !== 'highlighted' && style !== 'typing',
            label: __('Split By Word', 'gutenverse'),
            component: CheckboxControl
        },
        {
            id: 'loop',
            label: __('Loop', 'gutenverse'),
            component: CheckboxControl
        },
        {
            id: 'height',
            label: __('Height', 'gutenverse'),
            component: SizeControl,
            allowDeviceControl: true,
            units: {
                px: {
                    text: 'px',
                    min: 1,
                    max: 500,
                    step: 1
                },
                vh: {
                    text: 'vh',
                    min: 1,
                    max: 100,
                    step: 1
                },
            },
            liveStyle: [
                {
                    'type': 'unitPoint',
                    'id': 'height',
                    'properties': [
                        {
                            'name': 'min-height',
                            'valueType': 'direct'
                        }
                    ],
                    'selector': `.${elementId}`,
                    'responsive': true
                }
            ]
        },
        {
            id: 'verticalAlign',
            label: __('Vertical Align', 'gutenverse'),
            component: SelectControl,
            allowDeviceControl: true,
            options: [
                {
                    label: __('Top', 'gutenverse'),
                    value: 'flex-start'
                },
                {
                    label: __('Middle', 'gutenverse'),
                    value: 'center'
                },
                {
                    label: __('Bottom', 'gutenverse'),
                    value: 'flex-end'
                },
            ],
        },
    ];
};