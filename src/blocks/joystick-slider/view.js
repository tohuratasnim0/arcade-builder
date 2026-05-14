/**
 * Joystick Slider – Interactivity API View Module.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 */

import { store, getContext, getElement } from '@wordpress/interactivity';

const SWIPE_THRESHOLD = 50; // pixels

store( 'arcb/joystick-slider', {
	state: {
		get trackTransform() {
			const ctx = getContext();
			return `translateX(-${ ctx.currentIndex * 100 }%)`;
		},
		get isFirstSlide() {
			const ctx = getContext();
			return ctx.currentIndex === 0;
		},
		get isLastSlide() {
			const ctx = getContext();
			return ctx.currentIndex === ctx.totalSlides - 1;
		},
	},

	actions: {
		next() {
			const ctx = getContext();
			if ( ctx.currentIndex < ctx.totalSlides - 1 ) {
				ctx.currentIndex++;
			} else if ( ctx.autoPlay ) {
				// Loop back if autoplaying
				ctx.currentIndex = 0;
			}
			resetAutoPlay( ctx );
		},
		prev() {
			const ctx = getContext();
			if ( ctx.currentIndex > 0 ) {
				ctx.currentIndex--;
			}
			resetAutoPlay( ctx );
		},
		goToSlide( event ) {
			const ctx = getContext();
			// Get index from the button's data attribute
			const index = parseInt( event.target.getAttribute( 'data-slide-index' ), 10 );
			if ( ! isNaN( index ) ) {
				ctx.currentIndex = index;
			}
			resetAutoPlay( ctx );
		},
		handleTouchStart( event ) {
			const ctx = getContext();
			ctx.touchStartX = event.changedTouches[0].screenX;
			ctx.isPaused = true;
		},
		handleTouchEnd( event ) {
			const ctx = getContext();
			const touchEndX = event.changedTouches[0].screenX;
			const deltaX = ctx.touchStartX - touchEndX;

			if ( deltaX > SWIPE_THRESHOLD ) {
				// Swipe left -> next slide
				store( 'arcb/joystick-slider' ).actions.next();
			} else if ( deltaX < -SWIPE_THRESHOLD ) {
				// Swipe right -> prev slide
				store( 'arcb/joystick-slider' ).actions.prev();
			}
			ctx.isPaused = false;
			resetAutoPlay( ctx );
		},
		pauseAutoPlay() {
			const ctx = getContext();
			ctx.isPaused = true;
		},
		resumeAutoPlay() {
			const ctx = getContext();
			ctx.isPaused = false;
			resetAutoPlay( ctx );
		}
	},

	callbacks: {
		init() {
			const ctx = getContext();
			
			// Dynamically register state properties for each dot so they can be bound
			const state = store( 'arcb/joystick-slider' ).state;
			for ( let i = 0; i < ctx.totalSlides; i++ ) {
				Object.defineProperty( state, `isActiveDot_${ i }`, {
					get: () => getContext().currentIndex === i,
					configurable: true,
					enumerable: true
				} );
			}

			// Apply coverflow active classes manually since Interactivity API 
			// doesn't have an easy way to map array indices to class names recursively yet.
			updateCoverflowClasses();

			if ( ctx.autoPlay ) {
				startAutoPlay( ctx );
			}
		},
	},
} );

let autoPlayTimer = null;

function startAutoPlay( ctx ) {
	if ( ! ctx.autoPlay || ctx.isPaused ) return;
	
	clearInterval( autoPlayTimer );
	autoPlayTimer = setInterval( () => {
		if ( ! ctx.isPaused ) {
			store( 'arcb/joystick-slider' ).actions.next();
			updateCoverflowClasses();
		}
	}, ctx.autoPlayDelay );
}

function resetAutoPlay( ctx ) {
	clearInterval( autoPlayTimer );
	updateCoverflowClasses();
	if ( ctx.autoPlay && ! ctx.isPaused ) {
		startAutoPlay( ctx );
	}
}

/**
 * Utility to add/remove classes for the 3D coverflow effect.
 * The Interactivity API directive `data-wp-class` is somewhat limited 
 * for iterating over children, so we assist it here.
 */
function updateCoverflowClasses() {
	// Slight delay to ensure DOM is ready and state is updated
	setTimeout( () => {
		const sliders = document.querySelectorAll( '.arcb-coverflow .arcb-joystick-slider__track' );
		sliders.forEach( track => {
			// Find the parent's context to get the current index
			// In a real WP 6.5 setup, we would use getContext() but this utility function 
			// might run outside the reactive context if we're not careful.
			// Instead, we use the fact that the transform is `translateX(-100%)` etc.
			const transform = track.style.transform;
			let activeIndex = 0;
			
			if ( transform ) {
				const match = transform.match( /translateX\(-(\d+)%\)/ );
				if ( match && match[1] ) {
					activeIndex = parseInt( match[1], 10 ) / 100;
				}
			}

			const slides = track.querySelectorAll( '.arcb-joystick-slide' );
			slides.forEach( ( slide, i ) => {
				slide.classList.remove( 'is-active', 'is-prev', 'is-next' );
				if ( i === activeIndex ) {
					slide.classList.add( 'is-active' );
				} else if ( i < activeIndex ) {
					slide.classList.add( 'is-prev' );
				} else {
					slide.classList.add( 'is-next' );
				}
			} );
		} );
	}, 10 );
}
