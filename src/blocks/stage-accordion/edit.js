/**
 * Stage Accordion – Editor Component.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 */

import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	useInnerBlocksProps,
	InspectorControls,
	RichText,
} from '@wordpress/block-editor';
import { PanelBody, ToggleControl } from '@wordpress/components';

import './editor.scss';

/**
 * Edit component for the Stage Accordion block.
 *
 * @param {Object}   props               Block props.
 * @param {Object}   props.attributes    Block attributes.
 * @param {Function} props.setAttributes Function to update attributes.
 * @return {JSX.Element} The editor markup.
 */
export default function Edit( { attributes, setAttributes } ) {
	const { title, isOpenInitially, enableSearchableFAQ } = attributes;

	const blockProps = useBlockProps( {
		className: `arcade-stage-accordion${
			isOpenInitially ? ' is-open' : ''
		}`,
	} );

	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'arcb-stage-accordion__content-inner' },
		{
			template: [
				[
					'core/paragraph',
					{
						placeholder: __(
							'Add accordion content here…',
							'arcade-builder'
						),
					},
				],
			],
			templateLock: false,
		}
	);

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Accordion Settings', 'arcade-builder' ) }
					initialOpen={ true }
				>
					<ToggleControl
						label={ __( 'Open Initially', 'arcade-builder' ) }
						checked={ isOpenInitially }
						onChange={ ( value ) =>
							setAttributes( { isOpenInitially: value } )
						}
						help={ __(
							'Should this accordion be open when the page loads?',
							'arcade-builder'
						) }
					/>
				</PanelBody>

				<PanelBody
					title={ __( 'Premium: Searchable FAQ', 'arcade-builder' ) }
					initialOpen={ false }
				>
					<ToggleControl
						label={ __( 'Enable FAQ Mode', 'arcade-builder' ) }
						checked={ enableSearchableFAQ }
						onChange={ ( value ) =>
							setAttributes( { enableSearchableFAQ: value } )
						}
						help={ __(
							'Adds FAQ schema and makes the content searchable.',
							'arcade-builder'
						) }
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<div className="arcb-stage-accordion__header">
					<RichText
						tagName="h3"
						className="arcb-stage-accordion__title"
						value={ title }
						onChange={ ( value ) =>
							setAttributes( { title: value } )
						}
						placeholder={ __( 'Accordion Title', 'arcade-builder' ) }
						allowedFormats={ [ 'core/bold', 'core/italic' ] }
					/>
					<div className="arcb-stage-accordion__icon">
						<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
						</svg>
					</div>
				</div>
				<div className="arcb-stage-accordion__content">
					<div { ...innerBlocksProps } />
				</div>
			</div>
		</>
	);
}
