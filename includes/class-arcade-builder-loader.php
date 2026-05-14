<?php
/**
 * Block loader and registration class.
 *
 * Handles block category registration, block registration via block.json,
 * and asset enqueueing for the Arcade Builder plugin.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 */

// Security: Prevent direct file access.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Arcade_Builder_Loader
 *
 * Registers custom block categories and all Gutenberg blocks
 * defined within the plugin's build directory.
 *
 * @since 1.0.0
 */
class Arcade_Builder_Loader {

	/**
	 * The single instance of the class.
	 *
	 * @since 1.0.0
	 * @var Arcade_Builder_Loader|null
	 */
	private static $instance = null;

	/**
	 * List of block directory names to register.
	 *
	 * Each entry corresponds to a sub-folder inside build/blocks/.
	 *
	 * @since 1.0.0
	 * @var array
	 */
	private $blocks = array(
		'power-container',
		'score-counter',
		'retro-heading',
		'stage-accordion',
		'joystick-slider',
	);

	/**
	 * Returns the single instance of this class.
	 *
	 * @since 1.0.0
	 * @return Arcade_Builder_Loader
	 */
	public static function get_instance() {
		if ( null === self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	/**
	 * Constructor. Registers WordPress hooks.
	 *
	 * @since 1.0.0
	 */
	private function __construct() {
		add_filter( 'block_categories_all', array( $this, 'register_block_categories' ), 10, 2 );
		add_action( 'init', array( $this, 'register_blocks' ) );
	}

	/**
	 * Registers the "Arcade Builder" custom block category.
	 *
	 * Places the category at the top of the block inserter
	 * for easy discoverability.
	 *
	 * @since 1.0.0
	 *
	 * @param array                    $categories Existing block categories.
	 * @param \WP_Block_Editor_Context $context    The current block editor context.
	 * @return array Modified block categories.
	 */
	public function register_block_categories( $categories, $context ) {
		$arcade_category = array(
			'slug'  => 'arcade-builder',
			'title' => esc_html__( 'Arcade Builder', 'arcade-builder' ),
			'icon'  => 'games',
		);

		// Place our category at the beginning of the list.
		array_unshift( $categories, $arcade_category );

		return $categories;
	}

	/**
	 * Registers all blocks defined in the blocks list.
	 *
	 * Each block must have a corresponding build/blocks/{block-name}/
	 * directory containing a compiled block.json and assets.
	 *
	 * @since 1.0.0
	 */
	public function register_blocks() {
		foreach ( $this->blocks as $block_name ) {
			$block_path = ARCADE_BUILDER_PLUGIN_DIR . 'build/blocks/' . $block_name;

			if ( file_exists( $block_path . '/block.json' ) ) {
				register_block_type( $block_path );
			}
		}
	}
}
