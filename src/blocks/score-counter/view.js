/**
 * Score Counter – Interactivity API View Module.
 *
 * Uses IntersectionObserver to trigger a count-up animation
 * when the counter scrolls into the viewport. Manages state
 * for the displayed value and health bar width.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 */

import { store, getContext, getElement } from '@wordpress/interactivity';

/**
 * Formats a number with a thousands separator.
 *
 * @param {number} value     The number to format.
 * @param {string} separator The separator character.
 * @return {string} Formatted number string.
 */
function formatNumber( value, separator ) {
	const rounded = Math.round( value );
	if ( ! separator ) {
		return String( rounded );
	}
	return String( rounded ).replace( /\B(?=(\d{3})+(?!\d))/g, separator );
}

/**
 * Easing function: easeOutExpo.
 *
 * @param {number} t Progress (0–1).
 * @return {number} Eased value.
 */
function easeOutExpo( t ) {
	return t === 1 ? 1 : 1 - Math.pow( 2, -10 * t );
}

store( 'arcb/score-counter', {
	state: {
		get displayValue() {
			const ctx = getContext();
			return formatNumber( ctx.currentValue ?? ctx.startValue, ctx.separator );
		},
		get healthBarWidth() {
			const ctx = getContext();
			const range = ctx.endValue - ctx.startValue;
			if ( range <= 0 ) {
				return '0%';
			}
			const current = ctx.currentValue ?? ctx.startValue;
			const pct = Math.min(
				( ( current - ctx.startValue ) / range ) * 100,
				100
			);
			return pct + '%';
		},
	},

	callbacks: {
		/**
		 * Initializes the IntersectionObserver on block mount.
		 */
		init() {
			const ctx = getContext();
			const { ref } = getElement();

			// Set initial current value.
			ctx.currentValue = ctx.startValue;

			// Create the IntersectionObserver.
			const observer = new IntersectionObserver(
				( entries ) => {
					entries.forEach( ( entry ) => {
						if ( entry.isIntersecting && ! ctx.hasStarted ) {
							ctx.hasStarted = true;
							startCountUp( ctx );
							observer.unobserve( ref );
						}
					} );
				},
				{ threshold: 0.2 }
			);

			observer.observe( ref );
		},
	},
} );

/**
 * Animates the count-up using requestAnimationFrame.
 *
 * @param {Object} ctx The block context (reactive).
 */
function startCountUp( ctx ) {
	const { startValue, endValue, duration, slotMachine } = ctx;
	const startTime = performance.now();

	/**
	 * Animation frame callback.
	 *
	 * @param {number} now Current timestamp.
	 */
	function animate( now ) {
		const elapsed = now - startTime;
		const progress = Math.min( elapsed / duration, 1 );

		if ( slotMachine ) {
			// Slot machine effect: rapid random digits before settling.
			if ( progress < 0.8 ) {
				const range = endValue - startValue;
				ctx.currentValue =
					startValue + Math.floor( Math.random() * range );
			} else {
				// Settle into final value in last 20%.
				const settleProgress = ( progress - 0.8 ) / 0.2;
				const eased = easeOutExpo( settleProgress );
				ctx.currentValue =
					startValue +
					Math.round(
						( endValue - startValue ) *
							( 0.8 + 0.2 * eased )
					);
			}
		} else {
			// Standard easeOutExpo count-up.
			const eased = easeOutExpo( progress );
			ctx.currentValue =
				startValue + Math.round( ( endValue - startValue ) * eased );
		}

		if ( progress < 1 ) {
			requestAnimationFrame( animate );
		} else {
			// Ensure we land exactly on endValue.
			ctx.currentValue = endValue;
		}
	}

	requestAnimationFrame( animate );
}
