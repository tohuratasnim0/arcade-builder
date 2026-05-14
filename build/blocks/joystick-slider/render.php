<?php
/**
 * Joystick Slider – Server-Side Render.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Block inner content.
 * @var WP_Block $block      Block instance.
 */

// Security: Prevent direct file access.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$enable_coverflow = ! empty( $attributes['enableCoverflow'] );
$auto_play        = ! empty( $attributes['autoPlay'] );
$auto_play_delay  = isset( $attributes['autoPlayDelay'] ) ? absint( $attributes['autoPlayDelay'] ) : 3000;

// Count the number of slides to generate pagination dots
$parsed_blocks = $block->parsed_block;
$inner_blocks  = $parsed_blocks['innerBlocks'] ?? array();
$slide_count   = count( $inner_blocks );

// Only render if there are slides
if ( $slide_count === 0 ) {
	return;
}

// Build the Interactivity API context.
$context = array(
	'currentIndex'  => 0,
	'totalSlides'   => $slide_count,
	'autoPlay'      => $auto_play,
	'autoPlayDelay' => $auto_play_delay,
	'touchStartX'   => 0,
);

// CSS classes.
$classes = 'arcade-joystick-slider';
if ( $enable_coverflow ) {
	$classes .= ' arcb-coverflow';
}

// Wrapper attributes.
$wrapper_attributes = get_block_wrapper_attributes(
	array(
		'class'               => $classes,
		'data-wp-interactive' => 'arcb/joystick-slider',
		'data-wp-context'     => wp_json_encode( $context ),
		'data-wp-init'        => 'callbacks.init',
	)
);
?>

<div <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	
	<!-- Slider Track -->
	<div 
		class="arcb-joystick-slider__viewport"
		data-wp-on--touchstart="actions.handleTouchStart"
		data-wp-on--touchend="actions.handleTouchEnd"
		data-wp-on--mouseenter="actions.pauseAutoPlay"
		data-wp-on--mouseleave="actions.resumeAutoPlay"
	>
		<div 
			class="arcb-joystick-slider__track"
			data-wp-style--transform="state.trackTransform"
		>
			<?php 
			// Render inner blocks (slides). We need to inject an index to each slide for the coverflow math, 
			// but we can just use CSS nth-child or calculate it in JS.
			// The simplest way is to output the content as is, and let CSS handle the flex layout.
			echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped 
			?>
		</div>
	</div>

	<!-- Navigation Arrows -->
	<?php if ( $slide_count > 1 ) : ?>
		<button 
			class="arcb-joystick-slider__arrow arcb-joystick-slider__arrow--prev"
			data-wp-on--click="actions.prev"
			data-wp-bind--disabled="state.isFirstSlide"
			aria-label="<?php esc_attr_e( 'Previous Slide', 'arcade-builder' ); ?>"
		>
			<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
			</svg>
		</button>
		
		<button 
			class="arcb-joystick-slider__arrow arcb-joystick-slider__arrow--next"
			data-wp-on--click="actions.next"
			data-wp-bind--disabled="state.isLastSlide"
			aria-label="<?php esc_attr_e( 'Next Slide', 'arcade-builder' ); ?>"
		>
			<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
			</svg>
		</button>

		<!-- Pagination Dots (Pixel style) -->
		<div class="arcb-joystick-slider__pagination">
			<?php for ( $i = 0; $i < $slide_count; $i++ ) : ?>
				<button 
					class="arcb-joystick-slider__dot"
					data-wp-on--click="actions.goToSlide"
					data-slide-index="<?php echo esc_attr( $i ); ?>"
					data-wp-class--is-active="state.isActiveDot_<?php echo esc_attr( $i ); ?>"
					aria-label="<?php printf( esc_attr__( 'Go to slide %d', 'arcade-builder' ), $i + 1 ); ?>"
				></button>
			<?php endfor; ?>
		</div>
	<?php endif; ?>

</div>
