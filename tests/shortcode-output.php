<?php
/** Standalone rendering regression test: php tests/shortcode-output.php /path/to/wordpress */
namespace Gutenverse\Framework\Block {
	class Block_Abstract {
		public $attributes = array();
		public function get_element_id() { return 'guten-test'; }
		public function set_display_classes() { return ''; }
		public function set_animation_classes() { return ''; }
		public function get_custom_classes() { return ''; }
		public function empty_content() { return ''; }
		public function attr_is_true( $value ) { return (bool) $value; }
		public function render_icon( $type, $icon, $svg ) { return '<i class="test-icon"></i>'; }
		public function check_tag( $tag, $fallback ) { return $tag ?: $fallback; }
	}
	class Post_Abstract extends Block_Abstract {
		public function get_thumbnail( $id, $size ) { return \get_the_post_thumbnail( $id, $size ); }
	}
}
namespace Gutenverse\Framework {
	class Options {
		public static function get_instance() { return new self(); }
		public function get_image_load( ...$args ) { return 'lazy'; }
	}
}
namespace {
	$wordpress = $argv[1] ?? '';
	if ( ! is_file( $wordpress . '/wp-includes/shortcodes.php' ) ) {
		fwrite( STDERR, "Pass a WordPress installation directory.\n" );
		exit( 1 );
	}
	define( 'ABSPATH', rtrim( $wordpress, '/\\' ) . '/' );
	define( 'WPINC', 'wp-includes' );
	require $wordpress . '/wp-includes/compat.php';
	require $wordpress . '/wp-includes/shortcodes.php';
	require $wordpress . '/wp-includes/formatting.php';
	require $wordpress . '/wp-includes/kses.php';
	if ( is_file( $wordpress . '/wp-includes/utf8.php' ) ) {
		require $wordpress . '/wp-includes/utf8.php';
	}
	require $wordpress . '/wp-includes/plugin.php';
	function is_utf8_charset( $charset = null ) { return true; }
	function _canonical_charset( $charset ) { return 'UTF-8'; }
	function get_query_var( $key ) { return $GLOBALS['fixture']; }
	function get_search_query( $escaped = true ) { return $escaped ? esc_attr( $GLOBALS['fixture'] ) : $GLOBALS['fixture']; }
	function get_the_title( $id ) { return $GLOBALS['fixture']; }
	function get_the_excerpt( $id ) { return $GLOBALS['fixture']; }
	function get_option( $key ) { return 'UTF-8'; }
	function gutenverse_get_link_attributes( $args ) {
		$out = '';
		foreach ( $args as $key => $value ) { $out .= ' ' . $key . '="' . esc_attr( $value ) . '"'; }
		return $out;
	}
	function get_permalink( $id ) { return 'https://example.test/post'; }
	function esc_html__( $text, $domain ) { return esc_html( $text ); }
	// Core installs do_blocks before plugin block instances are registered.
	add_filter( 'the_content', function ( $content ) {
		return isset( $GLOBALS['test_block_renderer'] ) ? ( $GLOBALS['test_block_renderer'] )( $content ) : $content;
	}, 9 );
	foreach ( array( 'search-result-title', 'post-title', 'post-excerpt', 'archive-title', 'post-author', 'post-comment', 'post-terms', 'taxonomy-list', 'breadcrumb', 'post-block', 'post-list', 'image', 'post-featured-image' ) as $file ) {
		require dirname( __DIR__ ) . '/gutenverse/includes/block/class-' . $file . '.php';
	}
	// Storage and request boundaries are fixtures; the block renderers and WP parser are real.
	set_error_handler( function ( $severity, $message, $file, $line ) { throw new \ErrorException( $message, 0, $severity, $file, $line ); } );
	function get_post( $id ) { return (object) array( 'ID' => 1, 'post_author' => 1, 'post_title' => $GLOBALS['fixture'] ); }
	function get_the_author_meta( $field, $id ) { return $GLOBALS['author_fields'][ $field ] ?? $GLOBALS['fixture']; }
	function get_author_posts_url( $id ) { return 'https://example.test/author'; }
	function get_avatar( ...$args ) { return '<img class="avatar" src="https://example.test/avatar.png">'; }
	function post_password_required( $id ) { return ! empty( $GLOBALS['locked'] ); }
	function get_comments( $args ) { return array( (object) array( 'comment_author' => $GLOBALS['fixture'] ) ); }
	function wp_list_comments( $args, $comments ) { return '<li><b class="fn">' . esc_html( $GLOBALS['comment_author'] ?? $GLOBALS['fixture'] ) . '</b><p>' . esc_html( $GLOBALS['comment_body'] ?? 'Comment' ) . ' <a href="https://example.test/link">link</a></p></li>'; }
	function comment_form( $args, $id ) { echo $GLOBALS['form_extension'] ?? ''; echo '<form><input name="author" value="' . esc_attr( $GLOBALS['fixture'] ) . '"><textarea name="comment"></textarea></form>'; }
	function get_the_terms( $id, $taxonomy ) { return get_terms( array() ); }
	function get_terms( $args ) { return array( (object) array( 'name' => $GLOBALS['fixture'], 'count' => 3 ), (object) array( 'name' => 'Second term ' . $GLOBALS['fixture'], 'count' => 2 ) ); }
	function get_term_link( $term ) { return 'https://example.test/category'; }
	function get_the_permalink( $post ) { return get_permalink( 1 ); }
	function get_post_type( $id ) { return 'post'; }
	function get_the_category( $id = null ) { return array( (object) array( 'term_id' => 1, 'name' => $GLOBALS['fixture'], 'slug' => 'news' ) ); }
	function get_term( $id ) { return null; }
	function get_category( $id ) { return (object) array( 'name' => $GLOBALS['fixture'], 'slug' => 'news' ); }
	function get_category_link( $id ) { return 'https://example.test/category'; }
	function current_user_can( $cap ) { return false; }
	function gutenverse_post_class( $class, $id ) { return 'class="' . esc_attr( $class ) . '"'; }
	function gutenverse_home_url_multilang() { return 'https://example.test/'; }
	function is_single() { return true; }
	function is_404() { return false; }
	function is_search() { return false; }
	function is_category() { return false; }
	function is_tax() { return false; }
	function is_tag() { return false; }
	function is_page() { return false; }
	function is_attachment() { return false; }
	function is_author() { return false; }
	function get_post_meta( $id, $key, $single ) { return $GLOBALS['fixture']; }
	function get_post_field( $key, $id ) { return $GLOBALS['fixture']; }
	function get_the_post_thumbnail_url( ...$args ) { return 'https://example.test/photo.jpg'; }
	function get_the_post_thumbnail( ...$args ) { return '<img src="https://example.test/photo.jpg" alt="' . esc_attr( $GLOBALS['fixture'] ) . '" width="640" height="480" loading="lazy">'; }
	function absint( $value ) { return abs( (int) $value ); }
	function wp_json_encode( $value ) { return json_encode( $value ); }
	function wp_allowed_protocols() { return array( 'https', 'http' ); }
	function wp_generate_uuid4() { return bin2hex( random_bytes( 16 ) ); }
	function wp_get_word_count_type() { return 'words'; }
	function _x( $text, $context, $domain = 'default' ) { return $text; }
	function __( $text, $domain ) { return $text; }
	add_filter( 'the_content', 'do_shortcode', 11 );
	$hits = 0;
	add_shortcode( 'gv_probe', function () use ( &$hits ) { ++$hits; return 'EXECUTED'; } );
	$classes = array( 'Search_Result_Title', 'Post_Title', 'Post_Excerpt', 'Archive_Title' );
	foreach ( array( 'Ordinary & readable [brackets]', '[gv_probe]', '[gv_probe value="test"]', '&#91;gv_probe&#93;' ) as $fixture ) {
		foreach ( $classes as $class ) {
			$name = 'Gutenverse\\Block\\' . $class;
			$block = new $name();
			$block->attributes = array( 'htmlTag' => 'h2', 'staticText' => 'Results:', 'noContentText' => 'Empty' );
			$output = 'Archive_Title' === $class ? $block->render_content( $fixture, false ) : $block->render_content( 1 );
			$before = $hits;
			$rendered = do_shortcode( $output );
			if ( $hits !== $before || $rendered !== $output || false === strpos( html_entity_decode( strip_tags( $output ), ENT_QUOTES, 'UTF-8' ), html_entity_decode( $fixture, ENT_QUOTES, 'UTF-8' ) ) ) {
				throw new \RuntimeException( 'Rendering regression: ' . $class );
			}
		}
	}
	if ( 'EXECUTED' !== do_shortcode( '[gv_probe]' ) || 1 !== $hits ) {
		throw new \RuntimeException( 'Shortcode control failed' );
	}
	require __DIR__ . '/shortcode-output-cases.php';
}
