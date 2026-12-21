<?php
/**
 * Post Comment Block class
 *
 * @author Jegstudio
 * @since 1.0.0
 * @package gutenverse\block
 */

namespace Gutenverse\Block;

use Gutenverse\Framework\Block\Block_Abstract;

/**
 * Class Post Comment Block
 *
 * @package gutenverse\block
 */
class Post_Comment extends Block_Abstract {
	/** @var array Request-local form script/style placeholders. */
	private static $form_raw_text = array();

	/** Register after core do_blocks (9), before core formatting (10). */
	public function __construct() {
		add_filter( 'the_content', array( __CLASS__, 'protect_form_raw_text' ), 9 );
		add_filter( 'the_content', array( __CLASS__, 'restore_form_raw_text' ), 12 );
	}

	/** Protect registered form raw text immediately before core's shortcode pass. */
	public static function protect_form_raw_text( $content ) {
		return str_replace( array_values( self::$form_raw_text ), array_keys( self::$form_raw_text ), $content );
	}

	/** Restore raw text after shortcode processing, without changing its syntax. */
	public static function restore_form_raw_text( $content ) {
		return str_replace( array_keys( self::$form_raw_text ), array_values( self::$form_raw_text ), $content );
	}

	/**
	 * $attributes, $content
	 *
	 * @param int $post_id .
	 *
	 * @return string
	 */
	public function render_content( $post_id ) {
		if ( ! empty( $post_id ) ) {
			if ( post_password_required( $post_id ) ) {
				// render nothing if still locked.
				return null;
			}

			$comments = get_comments(
				array(
					'post_id' => $post_id,
					'status'  => 'approve',
				)
			);

			$comment_list = wp_list_comments(
				array(
					'per_page'          => 10,
					'reverse_top_level' => false,
					'echo'              => false,
				),
				$comments
			);

			$enable_comment_title = ! empty( $this->attributes['enableCommentTitle'] );
			$enable_comment_count = $this->attributes['enableCommentCount'];
			$enable_post_title    = $this->attributes['enablePostTitle'];
			$show_form            = ! empty( $this->attributes['showForm'] );
			$text_title           = esc_html( $this->attributes['titleText'] );

			$post_title     = $enable_post_title ? '"' . esc_html( get_the_title( $post_id ) ) . '"' : '';
			$comments_count = $enable_comment_count ? count( $comments ) : '';

			$show_suffix   = $this->attributes['enableSuffix'];
			$suffix_main   = $this->attributes['suffixMain'];
			$suffix_reply  = $this->attributes['suffixReply'];
			$data_settings = array(
				'enableSuffix' => "{$show_suffix}",
				'suffixMain'   => "{$suffix_main}",
				'suffixReply'  => "{$suffix_reply}",
			);

			$json_data     = esc_attr( wp_json_encode( $data_settings ) );
			$comment_title = '';

			if ( $enable_comment_title ) {
				$comment_title .= "
				<div class='guten-post-comment-title comment-title'>
					<p class='title-text'>
						<span class='comment-count'>{$comments_count}</span>
						{$text_title}
						<span class='comment-post-title'>{$post_title}</span>
					</p>
				</div>";
			}

			if ( ! empty( $comment_list ) ) {
				$comment_list = $comment_title . "<ol class='commentlist' data-settings='{$json_data}' >" . $comment_list . '</ol>';
			}

			if ( $show_form ) {
				// Neutralise the visitor-derived list before adding trusted form scripts.
				$comment_list = str_replace( array( '[', ']' ), array( '&#91;', '&#93;' ), $comment_list );
				ob_start();
				comment_form( array(), $post_id );
				$content = ob_get_clean();

				// Form hooks may print inline JS/CSS. Entities are not decoded in raw text.
				$parts = preg_split( '/(<script\b[^>]*>.*?<\/script\s*>|<style\b[^>]*>.*?<\/style\s*>)/is', $content, -1, PREG_SPLIT_DELIM_CAPTURE );
				foreach ( $parts as $index => $part ) {
					if ( 0 === $index % 2 ) {
						$parts[ $index ] = str_replace( array( '[', ']' ), array( '&#91;', '&#93;' ), $part );
					} else {
						$token = '<!-- gutenverse-form-' . wp_generate_uuid4() . ' -->';
						self::$form_raw_text[ $token ] = $part;
					}
				}

				return $comment_list . '<div class="comment-form">' . implode( '', $parts ) . '</div>';
			}

			// Blocks render before do_shortcode; keep comment and form text literal.
			return str_replace( array( '[', ']' ), array( '&#91;', '&#93;' ), $comment_list );
		}

		return $this->empty_content();
	}

	/**
	 * Render view in editor
	 */
	public function render_gutenberg() {
		return null;
	}

	/**
	 * Enqueue comment reply script
	 */
	private function enqueue_comment_reply_script() {
		if ( ! empty( $this->attributes['showForm'] ) && is_singular() && comments_open() ) {
			wp_enqueue_script( 'comment-reply' );
		}
	}

	/**
	 * Render view in frontend
	 */
	public function render_frontend() {
		$this->enqueue_comment_reply_script();

		$post_id         = ! empty( $this->context['postId'] ) ? esc_html( $this->context['postId'] ) : get_the_ID();
		$element_id      = $this->get_element_id();
		$display_classes = $this->set_display_classes();
		$animation_class = $this->set_animation_classes();
		$custom_classes  = $this->get_custom_classes();
		$anchor          = isset( $this->attributes['anchor'] ) ? $this->attributes['anchor'] : '';
		$id_attr         = ! empty( $anchor ) ? ' id="' . esc_attr( $anchor ) . '"' : '';

		return '<div' . $id_attr . ' class="' . $element_id . $display_classes . $animation_class . $custom_classes . ' guten-post-comment guten-element">' . $this->render_content( $post_id ) . '</div>';
	}
}
