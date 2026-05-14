<?php
/**
 * Score Counter – Server-Side Render.
 *
 * Renders the Score Counter block on the front end using
 * the WordPress Interactivity API directives.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Block inner content (empty for this block).
 * @var WP_Block $block      Block instance.
 */

// Security: Prevent direct file access.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Extract attributes with defaults.
$start_value        = isset( $attributes['startValue'] ) ? absint( $attributes['startValue'] ) : 0;
$end_value          = isset( $attributes['endValue'] ) ? absint( $attributes['endValue'] ) : 100;
$duration           = isset( $attributes['duration'] ) ? absint( $attributes['duration'] ) : 2000;
$prefix             = isset( $attributes['prefix'] ) ? $attributes['prefix'] : '';
$suffix             = isset( $attributes['suffix'] ) ? $attributes['suffix'] : '';
$separator          = isset( $attributes['separator'] ) ? $attributes['separator'] : ',';
$show_health_bar    = ! empty( $attributes['showHealthBar'] );
$health_bar_color   = isset( $attributes['healthBarColor'] ) ? $attributes['healthBarColor'] : '#00ff88';
$health_bar_bg      = isset( $attributes['healthBarBgColor'] ) ? $attributes['healthBarBgColor'] : '#e0e0e0';
$health_bar_height  = isset( $attributes['healthBarHeight'] ) ? absint( $attributes['healthBarHeight'] ) : 8;
$enable_slot        = ! empty( $attributes['enableSlotMachine'] );

// Format the start value with thousands separator.
$formatted_start = number_format( $start_value, 0, '.', $separator );

// Build the Interactivity API context.
$context = array(
	'startValue'  => $start_value,
	'endValue'    => $end_value,
	'duration'    => $duration,
	'separator'   => $separator,
	'slotMachine' => $enable_slot,
	'hasStarted'  => false,
);

// CSS classes.
$classes = 'arcade-score-counter';
if ( $enable_slot ) {
	$classes .= ' arcb-slot-machine';
}

// Wrapper attributes.
$wrapper_attributes = get_block_wrapper_attributes(
	array(
		'class'               => $classes,
		'data-wp-interactive' => 'arcb/score-counter',
		'data-wp-init'        => 'callbacks.init',
	)
);

// Sanitize context output.
$context_attr = wp_json_encode( $context );
?>

<div
	<?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- get_block_wrapper_attributes is pre-escaped. ?>
	data-wp-context='<?php echo esc_attr( $context_attr ); ?>'
>
	<div class="arcb-score-counter__display">
		<?php if ( ! empty( $prefix ) ) : ?>
			<span class="arcb-score-counter__prefix"><?php echo esc_html( $prefix ); ?></span>
		<?php endif; ?>

		<span
			class="arcb-score-counter__value"
			data-wp-text="state.displayValue"
		>
			<?php echo esc_html( $formatted_start ); ?>
		</span>

		<?php if ( ! empty( $suffix ) ) : ?>
			<span class="arcb-score-counter__suffix"><?php echo esc_html( $suffix ); ?></span>
		<?php endif; ?>
	</div>

	<?php if ( $show_health_bar ) : ?>
		<div
			class="arcb-score-counter__healthbar"
			style="background-color: <?php echo esc_attr( $health_bar_bg ); ?>; height: <?php echo esc_attr( $health_bar_height ); ?>px;"
		>
			<div
				class="arcb-score-counter__healthbar-fill"
				style="background-color: <?php echo esc_attr( $health_bar_color ); ?>;"
				data-wp-style--width="state.healthBarWidth"
			></div>
		</div>
	<?php endif; ?>
</div>
