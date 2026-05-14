/**
 * Power Container – Save Component.
 *
 * Renders the front-end markup with shape dividers,
 * CSS variable inline styles, glassmorphism, and sticky.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 */

import { useBlockProps, useInnerBlocksProps } from '@wordpress/block-editor';
import ShapeDivider from './components/shape-dividers';

/**
 * Builds inline styles from block attributes.
 *
 * @param {Object} attributes Block attributes.
 * @return {Object} Style object.
 */
function buildSaveStyles( attributes ) {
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

	if ( enableGlassmorphism ) {
		styles.backdropFilter = `blur(${ glassBlur }px)`;
		styles.WebkitBackdropFilter = `blur(${ glassBlur }px)`;
		styles.backgroundColor = `rgba(255, 255, 255, ${ glassOpacity / 100 })`;
		styles.border = '1px solid rgba(255, 255, 255, 0.18)';
	}

	if ( isSticky ) {
		styles.position = 'sticky';
		styles.top = stickyOffset + 'px';
		styles.zIndex = 100;
	}

	return styles;
}

/**
 * Save component for the Power Container block.
 *
 * @param {Object} props            Block props.
 * @param {Object} props.attributes Block attributes.
 * @return {JSX.Element} The saved markup.
 */
export default function Save( { attributes } ) {
	const {
		tagName: TagName = 'div',
		layoutMode,
		enableGlassmorphism,
		isSticky,
		shapeDividerTop,
		shapeDividerBottom,
		shapeDividerTopColor,
		shapeDividerBottomColor,
		shapeDividerTopHeight,
		shapeDividerBottomHeight,
		shapeDividerTopFlip,
		shapeDividerBottomFlip,
	} = attributes;

	const saveStyles = buildSaveStyles( attributes );

	const blockProps = useBlockProps.save( {
		className: `arcade-power-container arcb-layout--${ layoutMode }${
			enableGlassmorphism ? ' arcb-glass' : ''
		}${ isSticky ? ' arcb-sticky' : '' }`,
		style: saveStyles,
	} );

	const innerBlocksProps = useInnerBlocksProps.save( blockProps );

	return (
		<TagName { ...innerBlocksProps }>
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
		</TagName>
	);
}
