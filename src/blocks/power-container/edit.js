/**
 * Power Container – Editor Component.
 *
 * Full-featured editor with 5 InspectorControl panels:
 * Container Settings, Layout Mode, Shape Dividers,
 * Glassmorphism, and Sticky/Pin.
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
import {
	PanelBody,
	SelectControl,
	RangeControl,
	ToggleControl,
	ColorPalette,
	__experimentalNumberControl as NumberControl,
} from '@wordpress/components';

import './editor.scss';
import ShapeDivider, { SHAPE_OPTIONS } from './components/shape-dividers';

/**
 * Allowed HTML wrapper tags.
 */
const TAG_NAME_OPTIONS = [
	{ label: 'div', value: 'div' },
	{ label: 'section', value: 'section' },
	{ label: 'article', value: 'article' },
	{ label: 'aside', value: 'aside' },
	{ label: 'main', value: 'main' },
	{ label: 'header', value: 'header' },
	{ label: 'footer', value: 'footer' },
];

const LAYOUT_MODE_OPTIONS = [
	{ label: __( 'Default (Flow)', 'arcade-builder' ), value: 'default' },
	{ label: __( 'Flexbox', 'arcade-builder' ), value: 'flex' },
	{ label: __( 'CSS Grid', 'arcade-builder' ), value: 'grid' },
];

const FLEX_DIRECTION_OPTIONS = [
	{ label: __( 'Row', 'arcade-builder' ), value: 'row' },
	{ label: __( 'Row Reverse', 'arcade-builder' ), value: 'row-reverse' },
	{ label: __( 'Column', 'arcade-builder' ), value: 'column' },
	{ label: __( 'Column Reverse', 'arcade-builder' ), value: 'column-reverse' },
];

const FLEX_WRAP_OPTIONS = [
	{ label: __( 'No Wrap', 'arcade-builder' ), value: 'nowrap' },
	{ label: __( 'Wrap', 'arcade-builder' ), value: 'wrap' },
	{ label: __( 'Wrap Reverse', 'arcade-builder' ), value: 'wrap-reverse' },
];

const JUSTIFY_OPTIONS = [
	{ label: __( 'Start', 'arcade-builder' ), value: 'flex-start' },
	{ label: __( 'Center', 'arcade-builder' ), value: 'center' },
	{ label: __( 'End', 'arcade-builder' ), value: 'flex-end' },
	{ label: __( 'Space Between', 'arcade-builder' ), value: 'space-between' },
	{ label: __( 'Space Around', 'arcade-builder' ), value: 'space-around' },
	{ label: __( 'Space Evenly', 'arcade-builder' ), value: 'space-evenly' },
];

const ALIGN_ITEMS_OPTIONS = [
	{ label: __( 'Stretch', 'arcade-builder' ), value: 'stretch' },
	{ label: __( 'Start', 'arcade-builder' ), value: 'flex-start' },
	{ label: __( 'Center', 'arcade-builder' ), value: 'center' },
	{ label: __( 'End', 'arcade-builder' ), value: 'flex-end' },
	{ label: __( 'Baseline', 'arcade-builder' ), value: 'baseline' },
];

/**
 * Builds inline CSS variables from block attributes.
 *
 * @param {Object} attributes Block attributes.
 * @return {Object} Style object with CSS custom properties.
 */
function buildContainerStyles( attributes ) {
	const {
		layoutMode,
		flexDirection,
		flexWrap,
		justifyContent,
		alignItems,
		gridColumns,
		gridGap,
		enableGlassmorphism,
		glassBlur,
		glassOpacity,
		isSticky,
		stickyOffset,
	} = attributes;

	const styles = {};

	// Layout mode.
	if ( layoutMode === 'flex' ) {
		styles.display = 'flex';
		styles.flexDirection = flexDirection;
		styles.flexWrap = flexWrap;
		styles.justifyContent = justifyContent;
		styles.alignItems = alignItems;
		styles.gap = gridGap;
	} else if ( layoutMode === 'grid' ) {
		styles.display = 'grid';
		styles.gridTemplateColumns = `repeat(${ gridColumns }, 1fr)`;
		styles.gap = gridGap;
	}

	// Glassmorphism.
	if ( enableGlassmorphism ) {
		styles.backdropFilter = `blur(${ glassBlur }px)`;
		styles.WebkitBackdropFilter = `blur(${ glassBlur }px)`;
		styles.backgroundColor = `rgba(255, 255, 255, ${ glassOpacity / 100 })`;
		styles.border = '1px solid rgba(255, 255, 255, 0.18)';
	}

	// Sticky.
	if ( isSticky ) {
		styles.position = 'sticky';
		styles.top = stickyOffset + 'px';
		styles.zIndex = 100;
	}

	return styles;
}

/**
 * Edit component for the Power Container block.
 *
 * @param {Object}   props               Block props.
 * @param {Object}   props.attributes    Block attributes.
 * @param {Function} props.setAttributes Function to update attributes.
 * @return {JSX.Element} The editor markup.
 */
export default function Edit( { attributes, setAttributes } ) {
	const {
		tagName,
		layoutMode,
		flexDirection,
		flexWrap,
		justifyContent,
		alignItems,
		gridColumns,
		gridGap,
		shapeDividerTop,
		shapeDividerBottom,
		shapeDividerTopColor,
		shapeDividerBottomColor,
		shapeDividerTopHeight,
		shapeDividerBottomHeight,
		shapeDividerTopFlip,
		shapeDividerBottomFlip,
		enableGlassmorphism,
		glassBlur,
		glassOpacity,
		isSticky,
		stickyOffset,
	} = attributes;

	const containerStyles = buildContainerStyles( attributes );

	const blockProps = useBlockProps( {
		className: `arcade-power-container arcb-layout--${ layoutMode }${
			enableGlassmorphism ? ' arcb-glass' : ''
		}${ isSticky ? ' arcb-sticky' : '' }`,
		style: containerStyles,
	} );

	const innerBlocksProps = useInnerBlocksProps( blockProps, {
		template: [
			[
				'core/paragraph',
				{
					placeholder: __(
						'Add content inside the Power Container…',
						'arcade-builder'
					),
				},
			],
		],
		templateLock: false,
	} );

	return (
		<>
			<InspectorControls>
				{ /* ── Panel 1: Container Settings ── */ }
				<PanelBody
					title={ __( 'Container Settings', 'arcade-builder' ) }
					initialOpen={ true }
				>
					<SelectControl
						label={ __( 'HTML Tag', 'arcade-builder' ) }
						value={ tagName }
						options={ TAG_NAME_OPTIONS }
						onChange={ ( value ) =>
							setAttributes( { tagName: value } )
						}
						help={ __(
							'Choose the semantic HTML element.',
							'arcade-builder'
						) }
					/>
				</PanelBody>

				{ /* ── Panel 2: Layout Mode ── */ }
				<PanelBody
					title={ __( 'Layout Mode', 'arcade-builder' ) }
					initialOpen={ false }
				>
					<SelectControl
						label={ __( 'Display Mode', 'arcade-builder' ) }
						value={ layoutMode }
						options={ LAYOUT_MODE_OPTIONS }
						onChange={ ( value ) =>
							setAttributes( { layoutMode: value } )
						}
					/>

					{ layoutMode === 'flex' && (
						<>
							<SelectControl
								label={ __( 'Direction', 'arcade-builder' ) }
								value={ flexDirection }
								options={ FLEX_DIRECTION_OPTIONS }
								onChange={ ( value ) =>
									setAttributes( { flexDirection: value } )
								}
							/>
							<SelectControl
								label={ __( 'Wrap', 'arcade-builder' ) }
								value={ flexWrap }
								options={ FLEX_WRAP_OPTIONS }
								onChange={ ( value ) =>
									setAttributes( { flexWrap: value } )
								}
							/>
							<SelectControl
								label={ __(
									'Justify Content',
									'arcade-builder'
								) }
								value={ justifyContent }
								options={ JUSTIFY_OPTIONS }
								onChange={ ( value ) =>
									setAttributes( {
										justifyContent: value,
									} )
								}
							/>
							<SelectControl
								label={ __(
									'Align Items',
									'arcade-builder'
								) }
								value={ alignItems }
								options={ ALIGN_ITEMS_OPTIONS }
								onChange={ ( value ) =>
									setAttributes( { alignItems: value } )
								}
							/>
						</>
					) }

					{ layoutMode === 'grid' && (
						<RangeControl
							label={ __( 'Columns', 'arcade-builder' ) }
							value={ gridColumns }
							onChange={ ( value ) =>
								setAttributes( { gridColumns: value } )
							}
							min={ 1 }
							max={ 12 }
						/>
					) }

					{ ( layoutMode === 'flex' || layoutMode === 'grid' ) && (
						<NumberControl
							label={ __( 'Gap', 'arcade-builder' ) }
							value={ parseInt( gridGap, 10 ) || 16 }
							onChange={ ( value ) =>
								setAttributes( { gridGap: value + 'px' } )
							}
							min={ 0 }
							max={ 200 }
							suffix="px"
						/>
					) }
				</PanelBody>

				{ /* ── Panel 3: Shape Dividers ── */ }
				<PanelBody
					title={ __( 'Shape Dividers', 'arcade-builder' ) }
					initialOpen={ false }
				>
					<p className="components-base-control__label">
						{ __( 'Top Divider', 'arcade-builder' ) }
					</p>
					<SelectControl
						value={ shapeDividerTop }
						options={ SHAPE_OPTIONS }
						onChange={ ( value ) =>
							setAttributes( { shapeDividerTop: value } )
						}
					/>
					{ shapeDividerTop !== 'none' && (
						<>
							<p className="components-base-control__label">
								{ __(
									'Top Divider Color',
									'arcade-builder'
								) }
							</p>
							<ColorPalette
								value={ shapeDividerTopColor }
								onChange={ ( value ) =>
									setAttributes( {
										shapeDividerTopColor:
											value || '#ffffff',
									} )
								}
							/>
							<RangeControl
								label={ __(
									'Top Height (px)',
									'arcade-builder'
								) }
								value={ shapeDividerTopHeight }
								onChange={ ( value ) =>
									setAttributes( {
										shapeDividerTopHeight: value,
									} )
								}
								min={ 10 }
								max={ 300 }
							/>
							<ToggleControl
								label={ __(
									'Flip Top Horizontally',
									'arcade-builder'
								) }
								checked={ shapeDividerTopFlip }
								onChange={ ( value ) =>
									setAttributes( {
										shapeDividerTopFlip: value,
									} )
								}
							/>
						</>
					) }

					<hr />

					<p className="components-base-control__label">
						{ __( 'Bottom Divider', 'arcade-builder' ) }
					</p>
					<SelectControl
						value={ shapeDividerBottom }
						options={ SHAPE_OPTIONS }
						onChange={ ( value ) =>
							setAttributes( { shapeDividerBottom: value } )
						}
					/>
					{ shapeDividerBottom !== 'none' && (
						<>
							<p className="components-base-control__label">
								{ __(
									'Bottom Divider Color',
									'arcade-builder'
								) }
							</p>
							<ColorPalette
								value={ shapeDividerBottomColor }
								onChange={ ( value ) =>
									setAttributes( {
										shapeDividerBottomColor:
											value || '#ffffff',
									} )
								}
							/>
							<RangeControl
								label={ __(
									'Bottom Height (px)',
									'arcade-builder'
								) }
								value={ shapeDividerBottomHeight }
								onChange={ ( value ) =>
									setAttributes( {
										shapeDividerBottomHeight: value,
									} )
								}
								min={ 10 }
								max={ 300 }
							/>
							<ToggleControl
								label={ __(
									'Flip Bottom Horizontally',
									'arcade-builder'
								) }
								checked={ shapeDividerBottomFlip }
								onChange={ ( value ) =>
									setAttributes( {
										shapeDividerBottomFlip: value,
									} )
								}
							/>
						</>
					) }
				</PanelBody>

				{ /* ── Panel 4: Glassmorphism ── */ }
				<PanelBody
					title={ __( 'Glassmorphism', 'arcade-builder' ) }
					initialOpen={ false }
				>
					<ToggleControl
						label={ __(
							'Enable Glass Effect',
							'arcade-builder'
						) }
						checked={ enableGlassmorphism }
						onChange={ ( value ) =>
							setAttributes( { enableGlassmorphism: value } )
						}
						help={ __(
							'Applies a frosted-glass backdrop-filter effect.',
							'arcade-builder'
						) }
					/>
					{ enableGlassmorphism && (
						<>
							<RangeControl
								label={ __(
									'Blur Intensity (px)',
									'arcade-builder'
								) }
								value={ glassBlur }
								onChange={ ( value ) =>
									setAttributes( { glassBlur: value } )
								}
								min={ 1 }
								max={ 40 }
							/>
							<RangeControl
								label={ __(
									'Background Opacity (%)',
									'arcade-builder'
								) }
								value={ glassOpacity }
								onChange={ ( value ) =>
									setAttributes( { glassOpacity: value } )
								}
								min={ 0 }
								max={ 100 }
							/>
						</>
					) }
				</PanelBody>

				{ /* ── Panel 5: Sticky / Pin ── */ }
				<PanelBody
					title={ __( 'Sticky / Pin', 'arcade-builder' ) }
					initialOpen={ false }
				>
					<ToggleControl
						label={ __(
							'Enable Sticky Position',
							'arcade-builder'
						) }
						checked={ isSticky }
						onChange={ ( value ) =>
							setAttributes( { isSticky: value } )
						}
						help={ __(
							'Pin this container when scrolling past it.',
							'arcade-builder'
						) }
					/>
					{ isSticky && (
						<NumberControl
							label={ __(
								'Top Offset (px)',
								'arcade-builder'
							) }
							value={ stickyOffset }
							onChange={ ( value ) =>
								setAttributes( {
									stickyOffset: parseInt( value, 10 ) || 0,
								} )
							}
							min={ 0 }
							max={ 500 }
						/>
					) }
				</PanelBody>
			</InspectorControls>

			<div { ...innerBlocksProps }>
				<ShapeDivider
					shape={ shapeDividerTop }
					color={ shapeDividerTopColor }
					height={ shapeDividerTopHeight }
					flip={ shapeDividerTopFlip }
					position="top"
				/>
				{ innerBlocksProps.children }
				<ShapeDivider
					shape={ shapeDividerBottom }
					color={ shapeDividerBottomColor }
					height={ shapeDividerBottomHeight }
					flip={ shapeDividerBottomFlip }
					position="bottom"
				/>
			</div>
		</>
	);
}
