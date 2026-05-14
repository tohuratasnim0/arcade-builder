/**
 * Retro Heading – Editor Component.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 */

import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	InspectorControls,
	RichText,
} from '@wordpress/block-editor';
import {
	PanelBody,
	ToggleControl,
	RangeControl,
	ColorPalette,
} from '@wordpress/components';
import HeadingLevelDropdown from './components/heading-level-dropdown';

import './editor.scss';

/**
 * Builds inline styles for the block based on attributes.
 *
 * @param {Object} attributes Block attributes.
 * @return {Object} CSS style object.
 */
function buildStyles( attributes ) {
	const { strokeWidth, strokeColor, enableAnimatedGradient, gradientSpeed } = attributes;
	const styles = {};

	if ( strokeWidth > 0 ) {
		styles.WebkitTextStrokeWidth = `${ strokeWidth }px`;
		styles.WebkitTextStrokeColor = strokeColor;
	}

	if ( enableAnimatedGradient ) {
		styles.animationDuration = `${ gradientSpeed }s`;
	}

	return styles;
}

/**
 * Edit component for the Retro Heading block.
 *
 * @param {Object}   props               Block props.
 * @param {Object}   props.attributes    Block attributes.
 * @param {Function} props.setAttributes Function to update attributes.
 * @return {JSX.Element} The editor markup.
 */
export default function Edit( { attributes, setAttributes } ) {
	const {
		primaryText,
		secondaryText,
		headingLevel,
		strokeWidth,
		strokeColor,
		enableAnimatedGradient,
		gradientSpeed,
	} = attributes;

	const TagName = `h${ headingLevel }`;

	const blockProps = useBlockProps( {
		className: `arcade-retro-heading${
			enableAnimatedGradient ? ' arcb-animated-gradient' : ''
		}`,
		style: buildStyles( attributes ),
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Heading Settings', 'arcade-builder' ) }
					initialOpen={ true }
				>
					<HeadingLevelDropdown
						selectedLevel={ headingLevel }
						onChange={ ( newLevel ) =>
							setAttributes( { headingLevel: newLevel } )
						}
					/>
				</PanelBody>

				<PanelBody
					title={ __( 'Text Stroke (Outline)', 'arcade-builder' ) }
					initialOpen={ false }
				>
					<RangeControl
						label={ __( 'Stroke Width (px)', 'arcade-builder' ) }
						value={ strokeWidth }
						onChange={ ( value ) =>
							setAttributes( { strokeWidth: value } )
						}
						min={ 0 }
						max={ 10 }
					/>
					{ strokeWidth > 0 && (
						<>
							<p className="components-base-control__label">
								{ __( 'Stroke Color', 'arcade-builder' ) }
							</p>
							<ColorPalette
								value={ strokeColor }
								onChange={ ( value ) =>
									setAttributes( {
										strokeColor: value || '#000000',
									} )
								}
							/>
						</>
					) }
				</PanelBody>

				<PanelBody
					title={ __( 'Premium: Animated Gradient', 'arcade-builder' ) }
					initialOpen={ false }
				>
					<ToggleControl
						label={ __( 'Enable Animated Gradient', 'arcade-builder' ) }
						checked={ enableAnimatedGradient }
						onChange={ ( value ) =>
							setAttributes( { enableAnimatedGradient: value } )
						}
						help={ __(
							'Applies a scrolling gradient effect to the text.',
							'arcade-builder'
						) }
					/>
					{ enableAnimatedGradient && (
						<RangeControl
							label={ __( 'Animation Speed (s)', 'arcade-builder' ) }
							value={ gradientSpeed }
							onChange={ ( value ) =>
								setAttributes( { gradientSpeed: value } )
							}
							min={ 1 }
							max={ 15 }
							help={ __( 'Lower is faster.', 'arcade-builder' ) }
						/>
					) }
				</PanelBody>
			</InspectorControls>

			<TagName { ...blockProps }>
				<span className="arcb-retro-heading__primary">
					<RichText
						tagName="span"
						value={ primaryText }
						allowedFormats={ [ 'core/bold', 'core/italic' ] }
						onChange={ ( value ) =>
							setAttributes( { primaryText: value } )
						}
						placeholder={ __( 'Primary Text', 'arcade-builder' ) }
						preserveWhiteSpace
					/>
				</span>
				{ ' ' }
				<span className="arcb-retro-heading__secondary">
					<RichText
						tagName="span"
						value={ secondaryText }
						allowedFormats={ [ 'core/bold', 'core/italic' ] }
						onChange={ ( value ) =>
							setAttributes( { secondaryText: value } )
						}
						placeholder={ __( 'Secondary Text', 'arcade-builder' ) }
						preserveWhiteSpace
					/>
				</span>
			</TagName>
		</>
	);
}
