/**
 * Stage Accordion – Block Registration.
 *
 * Registers the Stage Accordion block on the client side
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
 * Register the Stage Accordion block.
 */
registerBlockType( metadata.name, {
	edit: Edit,
	save: () => {
		// Dynamic block, handled by render.php
		return null;
	},
} );
