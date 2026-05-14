/**
 * Joystick Slider – Editor Component.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 */

import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	useInnerBlocksProps,
	InspectorControls,
} from '@wordpress/block-editor';
import { PanelBody, ToggleControl, RangeControl } from '@wordpress/components';

import './editor.scss';

const ALLOWED_BLOCKS = [ 'arcb/joystick-slide' ];

/**
 * Edit component for the Joystick Slider block.
 *
 * @param {Object}   props               Block props.
 * @param {Object}   props.attributes    Block attributes.
 * @param {Function} props.setAttributes Function to update attributes.
 * @return {JSX.Element} The editor markup.
 */
export default function Edit( { attributes, setAttributes, clientId } ) {
	const { enableCoverflow, autoPlay, autoPlayDelay } = attributes;

	const blockProps = useBlockProps( {
		className: `arcade-joystick-slider${
			enableCoverflow ? ' arcb-coverflow' : ''
		}`,
	} );

	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'arcb-joystick-slider__track-editor' },
		{
			allowedBlocks: ALLOWED_BLOCKS,
			template: [
				[ 'arcb/joystick-slide', {} ],
				[ 'arcb/joystick-slide', {} ],
				[ 'arcb/joystick-slide', {} ],
			],
			orientation: 'horizontal',
		}
	);

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Slider Settings', 'arcade-builder' ) }
					initialOpen={ true }
				>
					<ToggleControl
						label={ __( 'Auto Play', 'arcade-builder' ) }
						checked={ autoPlay }
						onChange={ ( value ) =>
							setAttributes( { autoPlay: value } )
						}
					/>
					{ autoPlay && (
						<RangeControl
							label={ __( 'Auto Play Delay (ms)', 'arcade-builder' ) }
							value={ autoPlayDelay }
							onChange={ ( value ) =>
								setAttributes( { autoPlayDelay: value } )
							}
							min={ 1000 }
							max={ 10000 }
							step={ 500 }
						/>
					) }
				</PanelBody>

				<PanelBody
					title={ __( 'Premium: 3D Coverflow', 'arcade-builder' ) }
					initialOpen={ false }
				>
					<ToggleControl
						label={ __( 'Enable Coverflow Effect', 'arcade-builder' ) }
						checked={ enableCoverflow }
						onChange={ ( value ) =>
							setAttributes( { enableCoverflow: value } )
						}
						help={ __(
							'Applies a 3D rotation effect to inactive slides.',
							'arcade-builder'
						) }
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<div className="arcb-joystick-slider__editor-notice">
					{ __( 'Slider Track (Scroll horizontally to edit slides)', 'arcade-builder' ) }
				</div>
				<div { ...innerBlocksProps } />
			</div>
		</>
	);
}
