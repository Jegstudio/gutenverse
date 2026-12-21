<?php
/**
 * Post Featured Image Block class
 *
 * @author Jegstudio
 * @since 1.0.0
 * @package gutenverse\block
 */

namespace Gutenverse\Block;

use Gutenverse\Framework\Block\Block_Abstract;
use Gutenverse\Framework\Options;

/**
 * Class Post Featured Image Block
 *
 * @package gutenverse\block
 */
class Post_Featured_Image extends Block_Abstract {
	/**
	 * Render content
	 *
	 * @param int $post_id .
	 *
	 * @return string
	 */
	public function render_content( $post_id ) {
		$element_id              = esc_html( $this->get_element_id() );
		$post_link               = ! empty( $this->attributes['postLink'] ) ? $this->attributes['postLink'] : false;
		$placeholder_img         = ! empty( $this->attributes['placeholderImg'] ) ? $this->attributes['placeholderImg'] : false;
		$display_classes         = $this->set_display_classes();
		$animation_class         = $this->set_animation_classes();
		$post_url                = get_permalink( $post_id );
		$image_size              = ! empty( $this->attributes['imageSize'] ) ? $this->attributes['imageSize'] : array(
			'label' => 'full',
			'value' => 'full',
		);
		$post_featured           = get_the_post_thumbnail_url( $post_id, $image_size['value'] );
		$custom_classes          = $this->get_custom_classes();
		$content                 = '';
		$lazy_load               = isset( $this->attributes['lazyLoad'] ) ? $this->attributes['lazyLoad'] : false;
		$image_load              = Options::get_instance()->get_image_load( 'lazy', $lazy_load, $this->attributes['imageLoad'] );
		$override_featured_image = apply_filters( 'gutenverse_featured_image_override', false, $post_id, $this->attributes );
		if ( $override_featured_image ) {
			$content = apply_filters( 'gutenverse_featured_image_content', $content, $post_id, $this->attributes );
		} elseif ( ! empty( $post_featured ) ) {
			$content = str_replace( array( '[', ']' ), array( '&#91;', '&#93;' ), get_the_post_thumbnail( $post_id, $image_size['value'], array( 'loading' => $image_load ) ) );
		} elseif ( ! empty( $placeholder_img ) ) {
			$content = '<img loading="' . esc_attr( $image_load ) . '" alt="post thumbnail placeholder" src="' . esc_url( GUTENVERSE_URL . '/assets/img/img-placeholder.jpg' ) . '"/>';
		}

		if ( ! empty( $post_link ) && ! empty( $post_url ) && ! $override_featured_image ) {
			$content = '<a href="' . esc_url( $post_url ) . '" class="' . $element_id . $display_classes . $animation_class . $custom_classes . ' guten-element guten-post-featured-image">' . $content . '</a>';
		} else {
			$content = '<div class="' . $element_id . $display_classes . $animation_class . $custom_classes . ' guten-element guten-post-featured-image">' . $content . '</div>';
		}

		return $content;
	}

	/**
	 * Render view in editor
	 */
	public function render_gutenberg() {
		return null;
	}

	/**
	 * Render view in frontend
	 */
	public function render_frontend() {
		$post_id = ! empty( $this->context['postId'] ) ? esc_html( $this->context['postId'] ) : get_the_ID();
		$anchor  = isset( $this->attributes['anchor'] ) ? $this->attributes['anchor'] : '';
		$id_attr = ! empty( $anchor ) ? ' id="' . esc_attr( $anchor ) . '"' : '';

		$content = $this->render_content( $post_id );

		if ( ! empty( $id_attr ) ) {
			$content = preg_replace( '/^<(a|div)/', '<$1' . $id_attr, $content, 1 );
		}

		return $content;
	}
}
