<?php
/**
 * Plugin Name:       Arcade Builder
 * Plugin URI:        https://example.com/arcade-builder
 * Description:       A professional Gutenberg block toolkit for building stunning, interactive layouts. Start with the Power Container and expand your creative arsenal.
 * Version:           1.0.0
 * Requires at least: 6.5
 * Requires PHP:      7.2
 * Author:            Arcade Builder Team
 * Author URI:        https://example.com
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       arcade-builder
 * Domain Path:       /languages
 *
 * @package ArcadeBuilder
 */

// Security: Prevent direct file access.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Main plugin class for Arcade Builder.
 *
 * Uses the singleton pattern to ensure only one instance
 * of the plugin is loaded at any time.
 *
 * @since 1.0.0
 */
final class Arcade_Builder {

	/**
	 * Plugin version.
	 *
	 * @since 1.0.0
	 * @var string
	 */
	const VERSION = '1.0.0';

	/**
	 * Minimum PHP version required.
	 *
	 * @since 1.0.0
	 * @var string
	 */
	const MIN_PHP_VERSION = '7.2';

	/**
	 * Minimum WordPress version required.
	 *
	 * @since 1.0.0
	 * @var string
	 */
	const MIN_WP_VERSION = '6.5';

	/**
	 * The single instance of the class.
	 *
	 * @since 1.0.0
	 * @var Arcade_Builder|null
	 */
	private static $instance = null;

	/**
	 * Plugin directory path.
	 *
	 * @since 1.0.0
	 * @var string
	 */
	private $plugin_path;

	/**
	 * Plugin directory URL.
	 *
	 * @since 1.0.0
	 * @var string
	 */
	private $plugin_url;

	/**
	 * Returns the single instance of this class.
	 *
	 * @since 1.0.0
	 * @return Arcade_Builder
	 */
	public static function get_instance() {
		if ( null === self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	/**
	 * Constructor. Sets up the plugin.
	 *
	 * @since 1.0.0
	 */
	private function __construct() {
		$this->plugin_path = plugin_dir_path( __FILE__ );
		$this->plugin_url  = plugin_dir_url( __FILE__ );

		$this->define_constants();
		$this->check_requirements();
		$this->load_dependencies();
		$this->init_hooks();
	}

	/**
	 * Prevent cloning of the instance.
	 *
	 * @since 1.0.0
	 */
	private function __clone() {}

	/**
	 * Prevent unserializing of the instance.
	 *
	 * @since 1.0.0
	 * @throws \Exception If attempting to unserialize.
	 */
	public function __wakeup() {
		throw new \Exception(
			esc_html__( 'Cannot unserialize a singleton.', 'arcade-builder' )
		);
	}

	/**
	 * Define plugin constants.
	 *
	 * @since 1.0.0
	 */
	private function define_constants() {
		if ( ! defined( 'ARCADE_BUILDER_VERSION' ) ) {
			define( 'ARCADE_BUILDER_VERSION', self::VERSION );
		}
		if ( ! defined( 'ARCADE_BUILDER_PLUGIN_DIR' ) ) {
			define( 'ARCADE_BUILDER_PLUGIN_DIR', $this->plugin_path );
		}
		if ( ! defined( 'ARCADE_BUILDER_PLUGIN_URL' ) ) {
			define( 'ARCADE_BUILDER_PLUGIN_URL', $this->plugin_url );
		}
		if ( ! defined( 'ARCADE_BUILDER_PLUGIN_FILE' ) ) {
			define( 'ARCADE_BUILDER_PLUGIN_FILE', __FILE__ );
		}
	}

	/**
	 * Check minimum requirements for the plugin.
	 *
	 * @since 1.0.0
	 */
	private function check_requirements() {
		if ( version_compare( PHP_VERSION, self::MIN_PHP_VERSION, '<' ) ) {
			add_action( 'admin_notices', array( $this, 'php_version_notice' ) );
			return;
		}
	}

	/**
	 * Display admin notice for PHP version incompatibility.
	 *
	 * @since 1.0.0
	 */
	public function php_version_notice() {
		$message = sprintf(
			/* translators: 1: Required PHP version, 2: Current PHP version. */
			esc_html__(
				'Arcade Builder requires PHP version %1$s or higher. You are running version %2$s. Please upgrade PHP to use this plugin.',
				'arcade-builder'
			),
			esc_html( self::MIN_PHP_VERSION ),
			esc_html( PHP_VERSION )
		);

		printf(
			'<div class="notice notice-error"><p>%s</p></div>',
			wp_kses( $message, array( 'strong' => array() ) )
		);
	}

	/**
	 * Load required files.
	 *
	 * @since 1.0.0
	 */
	private function load_dependencies() {
		require_once $this->plugin_path . 'includes/class-arcade-builder-loader.php';
	}

	/**
	 * Initialize hooks.
	 *
	 * @since 1.0.0
	 */
	private function init_hooks() {
		add_action( 'plugins_loaded', array( $this, 'on_plugins_loaded' ) );
		register_activation_hook( __FILE__, array( $this, 'activate' ) );
		register_deactivation_hook( __FILE__, array( $this, 'deactivate' ) );
	}

	/**
	 * Runs after all plugins have loaded.
	 *
	 * @since 1.0.0
	 */
	public function on_plugins_loaded() {
		load_plugin_textdomain(
			'arcade-builder',
			false,
			dirname( plugin_basename( __FILE__ ) ) . '/languages'
		);

		// Initialize the block loader.
		Arcade_Builder_Loader::get_instance();
	}

	/**
	 * Plugin activation callback.
	 *
	 * @since 1.0.0
	 */
	public function activate() {
		// Verify minimum WordPress version on activation.
		if ( version_compare( get_bloginfo( 'version' ), self::MIN_WP_VERSION, '<' ) ) {
			deactivate_plugins( plugin_basename( __FILE__ ) );

			wp_die(
				sprintf(
					/* translators: %s: Required WordPress version. */
					esc_html__(
						'Arcade Builder requires WordPress %s or higher. Please upgrade WordPress to activate this plugin.',
						'arcade-builder'
					),
					esc_html( self::MIN_WP_VERSION )
				),
				esc_html__( 'Plugin Activation Error', 'arcade-builder' ),
				array( 'back_link' => true )
			);
		}

		// Flush rewrite rules on activation.
		flush_rewrite_rules();
	}

	/**
	 * Plugin deactivation callback.
	 *
	 * @since 1.0.0
	 */
	public function deactivate() {
		flush_rewrite_rules();
	}

	/**
	 * Get the plugin path.
	 *
	 * @since 1.0.0
	 * @return string
	 */
	public function get_plugin_path() {
		return $this->plugin_path;
	}

	/**
	 * Get the plugin URL.
	 *
	 * @since 1.0.0
	 * @return string
	 */
	public function get_plugin_url() {
		return $this->plugin_url;
	}
}

/**
 * Returns the main instance of Arcade_Builder.
 *
 * @since  1.0.0
 * @return Arcade_Builder
 */
function arcade_builder() {
	return Arcade_Builder::get_instance();
}

// Initialize the plugin.
arcade_builder();
