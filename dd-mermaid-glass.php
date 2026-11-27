<?php
/**
 * Plugin Name:       Mermaid Glass Diagrams
 * Description:       Write Mermaid text, see the diagram live in the editor, publish it with a glass look. Self-hosted, no tracking, SVG/PNG export for readers.
 * Version:           1.0.0
 * Requires at least: 6.3
 * Requires PHP:      7.4
 * Author:            Dulal Das
 * Author URI:        https://www.facebook.com/share/1CJkZsQtna/
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       dd-mermaid-glass
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }
define( 'DDMG_VER', '1.0.0' );
define( 'DDMG_URL', plugin_dir_url( __FILE__ ) );
define( 'DDMG_DIR', plugin_dir_path( __FILE__ ) );

add_action( 'init', function () {
	wp_register_script( 'ddmg-mermaid', DDMG_URL . 'assets/vendor/mermaid.min.js', array(), '12.3.0', true );
	wp_register_script( 'ddmg-view', DDMG_URL . 'assets/view.js', array( 'ddmg-mermaid' ), DDMG_VER, true );
	wp_register_style( 'ddmg-style', DDMG_URL . 'assets/style.css', array(), DDMG_VER );
	register_block_type( DDMG_DIR . 'block.json', array( 'render_callback' => 'ddmg_render' ) );
	add_shortcode( 'mermaid', function ( $atts, $content = '' ) {
		$content = html_entity_decode( wp_strip_all_tags( $content ), ENT_QUOTES );
		return ddmg_render( array( 'source' => $content, 'theme' => isset( $atts['theme'] ) ? $atts['theme'] : 'aurora' ) );
	} );
} );

function ddmg_render( $a ) {
	$src = isset( $a['source'] ) ? trim( (string) $a['source'] ) : '';
	if ( '' === $src ) { return ''; }
	wp_enqueue_style( 'ddmg-style' );
	wp_enqueue_script( 'ddmg-view' );
	$theme = in_array( isset( $a['theme'] ) ? $a['theme'] : 'aurora', array( 'aurora', 'sunset', 'ocean', 'mint', 'candy', 'graphite', 'glass', 'default', 'neutral', 'forest', 'dark' ), true ) ? $a['theme'] : 'aurora';
	$cap   = isset( $a['caption'] ) ? $a['caption'] : '';
	$alt   = isset( $a['alt'] ) && $a['alt'] ? $a['alt'] : __( 'Diagram', 'dd-mermaid-glass' );
	$dl    = ! isset( $a['download'] ) || $a['download'];
	ob_start(); ?>
	<figure class="wp-block-dd-mermaid-glass ddg ddg-auto ddmg" data-theme="<?php echo esc_attr( $theme ); ?>">
		<div class="ddg-card ddmg-card">
			<div class="ddmg-stage" role="img" aria-label="<?php echo esc_attr( $alt ); ?>"><pre class="ddmg-src"><?php echo esc_html( $src ); ?></pre></div>
			<?php if ( $dl ) : ?>
			<div class="ddmg-tools">
				<button type="button" class="ddg-btn" data-ddmg="svg"><?php esc_html_e( 'SVG', 'dd-mermaid-glass' ); ?></button>
				<button type="button" class="ddg-btn" data-ddmg="png"><?php esc_html_e( 'PNG', 'dd-mermaid-glass' ); ?></button>
				<button type="button" class="ddg-btn" data-ddmg="copy"><?php esc_html_e( 'Copy source', 'dd-mermaid-glass' ); ?></button>
			</div>
			<?php endif; ?>
		</div>
		<?php if ( $cap ) : ?><figcaption><?php echo wp_kses_post( $cap ); ?></figcaption><?php endif; ?>
	</figure>
	<?php
	return ob_get_clean();
}

add_action( 'admin_menu', function () {
	add_options_page( 'Mermaid Glass', 'Mermaid Glass', 'manage_options', 'dd-mermaid-glass', function () {
		echo '<div class="wrap"><h1>Mermaid Glass Diagrams</h1><p>Add the "Mermaid Diagram" block in the editor, or use <code>[mermaid]graph TD; A--&gt;B[/mermaid]</code>. Mermaid is bundled locally; nothing is loaded from a CDN and nothing is tracked.</p><p>Created by <a href="https://www.facebook.com/share/1CJkZsQtna/" target="_blank" rel="noopener">Dulal Das</a></p></div>';
	} );
} );

add_action( 'enqueue_block_editor_assets', function () {
	wp_enqueue_script( 'ddmg-mermaid' );
} );
