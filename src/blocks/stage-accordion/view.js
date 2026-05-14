/**
 * Stage Accordion – Interactivity API View Module.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 */

import { store, getContext, getElement } from '@wordpress/interactivity';

store( 'arcb/stage-accordion', {
	state: {
		get isOpen() {
			return getContext().isOpen;
		},
	},

	actions: {
		/**
		 * Toggles the accordion open/closed state.
		 */
		toggle() {
			const context = getContext();
			context.isOpen = !context.isOpen;
		},
	},

	callbacks: {
		/**
		 * Initialization callback.
		 * Checks if there's a URL hash matching the accordion's anchor.
		 * If so, opens it automatically (deep linking).
		 */
		init() {
			const context = getContext();
			if ( context.anchor && window.location.hash === `#${ context.anchor }` ) {
				context.isOpen = true;
				
				// Scroll into view with slight delay to allow rendering
				setTimeout(() => {
					const { ref } = getElement();
					if (ref) {
						ref.scrollIntoView({ behavior: 'smooth', block: 'start' });
					}
				}, 100);
			}
		},
	},
} );
