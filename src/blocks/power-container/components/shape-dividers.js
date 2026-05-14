/**
 * Shape Divider SVG Presets.
 *
 * Provides 5 SVG shape divider components: waves, mountains,
 * zigzag, triangle, and curved. Used in both edit.js and save.js.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 */

/**
 * Shape preset definitions.
 *
 * Each preset returns an SVG path string for a viewBox of "0 0 1200 120".
 */
const SHAPE_PRESETS = {
	waves: 'M0,0 C200,80 400,0 600,60 C800,120 1000,40 1200,80 L1200,120 L0,120 Z',
	mountains: 'M0,120 L200,40 L400,100 L600,20 L800,90 L1000,30 L1200,70 L1200,120 L0,120 Z',
	zigzag: 'M0,120 L100,40 L200,120 L300,40 L400,120 L500,40 L600,120 L700,40 L800,120 L900,40 L1000,120 L1100,40 L1200,120 Z',
	triangle: 'M0,120 L600,0 L1200,120 Z',
	curved: 'M0,120 Q600,-40 1200,120 Z',
};

/**
 * List of available shape options for select controls.
 *
 * @type {Array<{label: string, value: string}>}
 */
export const SHAPE_OPTIONS = [
	{ label: 'None', value: 'none' },
	{ label: 'Waves', value: 'waves' },
	{ label: 'Mountains', value: 'mountains' },
	{ label: 'Zigzag', value: 'zigzag' },
	{ label: 'Triangle', value: 'triangle' },
	{ label: 'Curved', value: 'curved' },
];

/**
 * Renders an SVG shape divider.
 *
 * @param {Object}  props          Component props.
 * @param {string}  props.shape    Shape preset key.
 * @param {string}  props.color    SVG fill color.
 * @param {number}  props.height   Height in pixels.
 * @param {boolean} props.flip     Whether to flip horizontally.
 * @param {string}  props.position "top" or "bottom".
 * @return {JSX.Element|null} The SVG element or null.
 */
export default function ShapeDivider( { shape, color, height, flip, position } ) {
	if ( ! shape || shape === 'none' || ! SHAPE_PRESETS[ shape ] ) {
		return null;
	}

	const style = {
		position: 'absolute',
		left: 0,
		right: 0,
		width: '100%',
		height: height + 'px',
		overflow: 'hidden',
		lineHeight: 0,
		pointerEvents: 'none',
	};

	if ( position === 'top' ) {
		style.top = 0;
		style.transform = flip ? 'rotateY(180deg)' : 'none';
	} else {
		style.bottom = 0;
		style.transform = flip
			? 'rotateX(180deg) rotateY(180deg)'
			: 'rotateX(180deg)';
	}

	return (
		<div
			className={ `arcb-shape-divider arcb-shape-divider--${ position }` }
			style={ style }
			aria-hidden="true"
		>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 1200 120"
				preserveAspectRatio="none"
				style={ {
					width: '100%',
					height: '100%',
					display: 'block',
				} }
			>
				<path d={ SHAPE_PRESETS[ shape ] } fill={ color } />
			</svg>
		</div>
	);
}
