/**
 * Score Counter – Block Registration.
 *
 * Registers the Score Counter block on the client side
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
 * Register the Score Counter block.
 *
 * Save returns null because this is a dynamic block
 * rendered server-side via render.php.
 */
registerBlockType( metadata.name, {
	edit: Edit,
	save: () => null,
} );
