/**
 * Score Counter – Editor Component.
 *
 * Provides inspector controls for the counter settings
 * and a live preview of the final value in the editor.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 */

import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	InspectorControls,
} from '@wordpress/block-editor';
import {
	PanelBody,
	TextControl,
	RangeControl,
	ToggleControl,
	ColorPalette,
	__experimentalNumberControl as NumberControl,
} from '@wordpress/components';

import './editor.scss';

/**
 * Formats a number with a thousands separator.
 *
 * @param {number} value     The number to format.
 * @param {string} separator The thousands separator character.
 * @return {string} Formatted number string.
 */
function formatNumber( value, separator ) {
	if ( ! separator ) {
		return String( value );
	}
	return String( value ).replace( /\B(?=(\d{3})+(?!\d))/g, separator );
}

/**
 * Edit component for the Score Counter block.
 *
 * @param {Object}   props               Block props.
 * @param {Object}   props.attributes    Block attributes.
 * @param {Function} props.setAttributes Function to update attributes.
 * @return {JSX.Element} The editor markup.
 */
export default function Edit( { attributes, setAttributes } ) {
	const {
		startValue,
		endValue,
		duration,
		prefix,
		suffix,
		separator,
		showHealthBar,
		healthBarColor,
		healthBarBgColor,
		healthBarHeight,
		enableSlotMachine,
	} = attributes;

	const blockProps = useBlockProps( {
		className: `arcade-score-counter${
			enableSlotMachine ? ' arcb-slot-machine' : ''
		}`,
	} );

	const formattedValue = formatNumber( endValue, separator );

	return (
		<>
			<InspectorControls>
				{ /* ── Counter Values ── */ }
				<PanelBody
					title={ __( 'Counter Settings', 'arcade-builder' ) }
					initialOpen={ true }
				>
					<NumberControl
						label={ __( 'Start Value', 'arcade-builder' ) }
						value={ startValue }
						onChange={ ( value ) =>
							setAttributes( {
								startValue: parseInt( value, 10 ) || 0,
							} )
						}
						min={ 0 }
					/>
					<NumberControl
						label={ __( 'End Value', 'arcade-builder' ) }
						value={ endValue }
						onChange={ ( value ) =>
							setAttributes( {
								endValue: parseInt( value, 10 ) || 0,
							} )
						}
						min={ 0 }
					/>
					<RangeControl
						label={ __( 'Duration (ms)', 'arcade-builder' ) }
						value={ duration }
						onChange={ ( value ) =>
							setAttributes( { duration: value } )
						}
						min={ 200 }
						max={ 10000 }
						step={ 100 }
						help={ __(
							'How long the count-up animation takes.',
							'arcade-builder'
						) }
					/>
				</PanelBody>

				{ /* ── Display Options ── */ }
				<PanelBody
					title={ __( 'Display Options', 'arcade-builder' ) }
					initialOpen={ false }
				>
					<TextControl
						label={ __( 'Prefix', 'arcade-builder' ) }
						value={ prefix }
						onChange={ ( value ) =>
							setAttributes( { prefix: value } )
						}
						placeholder={ __( 'e.g. $', 'arcade-builder' ) }
					/>
					<TextControl
						label={ __( 'Suffix', 'arcade-builder' ) }
						value={ suffix }
						onChange={ ( value ) =>
							setAttributes( { suffix: value } )
						}
						placeholder={ __( 'e.g. +, %, K', 'arcade-builder' ) }
					/>
					<TextControl
						label={ __(
							'Thousands Separator',
							'arcade-builder'
						) }
						value={ separator }
						onChange={ ( value ) =>
							setAttributes( { separator: value } )
						}
						help={ __(
							'Character used to separate thousands (e.g. comma, period, space).',
							'arcade-builder'
						) }
					/>
				</PanelBody>

				{ /* ── Health Bar ── */ }
				<PanelBody
					title={ __( 'Health Bar', 'arcade-builder' ) }
					initialOpen={ false }
				>
					<ToggleControl
						label={ __(
							'Show Health Bar',
							'arcade-builder'
						) }
						checked={ showHealthBar }
						onChange={ ( value ) =>
							setAttributes( { showHealthBar: value } )
						}
						help={ __(
							'Display a progress bar synced with the counter.',
							'arcade-builder'
						) }
					/>
					{ showHealthBar && (
						<>
							<p className="components-base-control__label">
								{ __(
									'Bar Fill Color',
									'arcade-builder'
								) }
							</p>
							<ColorPalette
								value={ healthBarColor }
								onChange={ ( value ) =>
									setAttributes( {
										healthBarColor: value || '#00ff88',
									} )
								}
							/>
							<p className="components-base-control__label">
								{ __(
									'Bar Background Color',
									'arcade-builder'
								) }
							</p>
							<ColorPalette
								value={ healthBarBgColor }
								onChange={ ( value ) =>
									setAttributes( {
										healthBarBgColor: value || '#e0e0e0',
									} )
								}
							/>
							<RangeControl
								label={ __(
									'Bar Height (px)',
									'arcade-builder'
								) }
								value={ healthBarHeight }
								onChange={ ( value ) =>
									setAttributes( { healthBarHeight: value } )
								}
								min={ 2 }
								max={ 40 }
							/>
						</>
					) }
				</PanelBody>

				{ /* ── Premium: Slot Machine ── */ }
				<PanelBody
					title={ __( 'Animation Style', 'arcade-builder' ) }
					initialOpen={ false }
				>
					<ToggleControl
						label={ __(
							'Slot Machine Effect',
							'arcade-builder'
						) }
						checked={ enableSlotMachine }
						onChange={ ( value ) =>
							setAttributes( { enableSlotMachine: value } )
						}
						help={ __(
							'Premium: Digits roll like a slot machine instead of counting up.',
							'arcade-builder'
						) }
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<div className="arcb-score-counter__display">
					{ prefix && (
						<span className="arcb-score-counter__prefix">
							{ prefix }
						</span>
					) }
					<span className="arcb-score-counter__value">
						{ formattedValue }
					</span>
					{ suffix && (
						<span className="arcb-score-counter__suffix">
							{ suffix }
						</span>
					) }
				</div>

				{ showHealthBar && (
					<div
						className="arcb-score-counter__healthbar"
						style={ {
							backgroundColor: healthBarBgColor,
							height: healthBarHeight + 'px',
						} }
					>
						<div
							className="arcb-score-counter__healthbar-fill"
							style={ {
								backgroundColor: healthBarColor,
								width: '100%',
							} }
						/>
					</div>
				) }
			</div>
		</>
	);
}
