<?php
/**
 * Stage Accordion – Server-Side Render.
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

$title           = isset( $attributes['title'] ) ? $attributes['title'] : '';
$is_open         = ! empty( $attributes['isOpenInitially'] );
$is_faq          = ! empty( $attributes['enableSearchableFAQ'] );
$anchor          = isset( $attributes['anchor'] ) ? $attributes['anchor'] : '';

// Build the Interactivity API context.
$context = array(
	'isOpen' => $is_open,
	'anchor' => $anchor,
);

// Wrapper attributes.
$wrapper_attributes = get_block_wrapper_attributes(
	array(
		'class'               => 'arcade-stage-accordion',
		'data-wp-interactive' => 'arcb/stage-accordion',
		'data-wp-context'     => wp_json_encode( $context ),
		'data-wp-class--is-open' => 'state.isOpen',
		'data-wp-init'        => 'callbacks.init',
	)
);

// Add ID for deep linking if anchor is provided
if ( ! empty( $anchor ) ) {
	$wrapper_attributes = str_replace( 'class="', 'id="' . esc_attr( $anchor ) . '" class="', $wrapper_attributes );
}

?>

<div <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<button
		class="arcb-stage-accordion__header"
		data-wp-on--click="actions.toggle"
		aria-expanded="<?php echo $is_open ? 'true' : 'false'; ?>"
		data-wp-bind--aria-expanded="state.isOpen"
	>
		<h3 class="arcb-stage-accordion__title">
			<?php echo wp_kses_post( $title ); ?>
		</h3>
		<div class="arcb-stage-accordion__icon" data-wp-class--is-open="state.isOpen">
			<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
			</svg>
		</div>
	</button>
	<div 
		class="arcb-stage-accordion__content"
		data-wp-bind--hidden="!state.isOpen"
		<?php echo ! $is_open ? 'hidden' : ''; ?>
	>
		<div class="arcb-stage-accordion__content-inner">
			<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		</div>
	</div>
</div>
