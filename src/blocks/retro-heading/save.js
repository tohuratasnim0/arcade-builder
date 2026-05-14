/**
 * Retro Heading – Save Component.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 */

import { useBlockProps, RichText } from '@wordpress/block-editor';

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
 * Save component for the Retro Heading block.
 *
 * @param {Object} props            Block props.
 * @param {Object} props.attributes Block attributes.
 * @return {JSX.Element} The saved markup.
 */
export default function Save( { attributes } ) {
	const {
		primaryText,
		secondaryText,
		headingLevel,
		enableAnimatedGradient,
	} = attributes;

	const TagName = `h${ headingLevel }`;

	const blockProps = useBlockProps.save( {
		className: `arcade-retro-heading${
			enableAnimatedGradient ? ' arcb-animated-gradient' : ''
		}`,
		style: buildStyles( attributes ),
	} );

	return (
		<TagName { ...blockProps }>
			<span className="arcb-retro-heading__primary">
				<RichText.Content tagName="span" value={ primaryText } />
			</span>
			{ ' ' }
			<span className="arcb-retro-heading__secondary">
				<RichText.Content tagName="span" value={ secondaryText } />
			</span>
		</TagName>
	);
}
