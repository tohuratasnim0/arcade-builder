/**
 * Joystick Slider – Block Registration.
 *
 * Registers the Joystick Slider block on the client side
 * using metadata from block.json.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 */

import { registerBlockType } from '@wordpress/blocks';

import './style.scss';

import Edit from './edit';
import metadata from './block.json';

/**
 * Register the Joystick Slider block.
 */
registerBlockType( metadata.name, {
	edit: Edit,
	save: () => {
		// Dynamic block, handled by render.php
		return null;
	},
} );

// We also need to register a child block for the individual slides
registerBlockType( 'arcb/joystick-slide', {
	title: 'Slide',
	parent: [ 'arcb/joystick-slider' ],
	icon: 'media-document',
	category: 'arcade-builder',
	supports: {
		html: false,
		reusable: false,
		inserter: false, // Only insertable via the parent's InnerBlocks
	},
	edit: ( { attributes, setAttributes } ) => {
		const { useBlockProps, useInnerBlocksProps } = wp.blockEditor;
		
		const blockProps = useBlockProps( {
			className: 'arcb-joystick-slide',
		} );
		
		const innerBlocksProps = useInnerBlocksProps( blockProps, {
			template: [
				[ 'core/image', {} ],
				[ 'core/heading', { level: 3, placeholder: 'Slide Title' } ],
				[ 'core/paragraph', { placeholder: 'Slide description...' } ]
			],
		} );
		
		return <div { ...innerBlocksProps } />;
	},
	save: ( { attributes } ) => {
		const { useBlockProps, useInnerBlocksProps } = wp.blockEditor;
		
		const blockProps = useBlockProps.save( {
			className: 'arcb-joystick-slide',
		} );
		
		const innerBlocksProps = useInnerBlocksProps.save( blockProps );
		
		return <div { ...innerBlocksProps } />;
	},
} );
