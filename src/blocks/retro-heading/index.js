/**
 * Retro Heading – Block Registration.
 *
 * Registers the Retro Heading block on the client side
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
 * Register the Retro Heading block.
 */
registerBlockType( metadata.name, {
	edit: Edit,
	save: Save,
} );
