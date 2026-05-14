/**
 * Power Container – Block Registration.
 *
 * Registers the Power Container block on the client side
 * using metadata from block.json.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 */

import { registerBlockType } from '@wordpress/blocks';

import './style.scss';

import Edit from './edit';
import Save from './save';
import metadata from './block.json';

/**
 * Register the Power Container block.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-registration/
 */
registerBlockType( metadata.name, {
	/**
	 * @see ./edit.js
	 */
	edit: Edit,

	/**
	 * @see ./save.js
	 */
	save: Save,
} );
