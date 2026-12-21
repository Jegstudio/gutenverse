<?php
/** Cases loaded by shortcode-output.php; no WordPress database is modified. */
$cases = 16;
function verify_output( $label, $output, $fragments = array(), $literal = true, $absent = array() ) {
	global $hits, $fixture, $cases;
	$before = $hits;
	if ( apply_filters( 'the_content', $output ) !== $output || $hits !== $before ) {
		throw new RuntimeException( $label . ': shortcode executed or changed output' );
	}
	$decoded = html_entity_decode( $output, ENT_QUOTES, 'UTF-8' );
	if ( $literal && false === strpos( $decoded, html_entity_decode( $fixture, ENT_QUOTES, 'UTF-8' ) ) ) {
		throw new RuntimeException( $label . ': data did not retain its displayed value' );
	}
	foreach ( $fragments as $fragment ) {
		if ( false === strpos( $output, $fragment ) ) {
			throw new RuntimeException( $label . ': missing normal markup ' . $fragment );
		}
	}
	foreach ( $absent as $fragment ) {
		if ( false !== strpos( $output, $fragment ) ) {
			throw new RuntimeException( $label . ': disabled markup present ' . $fragment );
		}
	}
	++$cases;
}
foreach ( array( 'Ordinary & readable [brackets]', '[gv_probe]', '[gv_probe value="test"]', '[gv_probe]reader text[/gv_probe]', '&#91;gv_probe&#93;', 'Quotes " and apostrophe \' <safe>' ) as $fixture ) {
	foreach ( array( false, true ) as $linked ) {
		$title = new Gutenverse\Block\Post_Title();
		$title->attributes = array( 'htmlTag' => 'h3', 'postLink' => $linked );
		verify_output( 'Post Title', $title->render_content( 1 ), $linked ? array( '<a href="https://example.test/post"', '<h3>' ) : array( '<h3>' ), true, $linked ? array() : array( '<a ' ) );
		$archive = new Gutenverse\Block\Archive_Title();
		$archive->attributes = array( 'htmlTag' => 'h2' );
		verify_output( 'Archive Title', $archive->render_content( $fixture, $linked ? 'https://example.test/category' : false ), $linked ? array( '<a href="https://example.test/category"' ) : array( '<h2>' ), true, $linked ? array() : array( '<a ' ) );
		$author = new Gutenverse\Block\Post_Author();
		foreach ( array( 'first_name', 'last_name', 'first_last', 'last_first', 'nick_name', 'display_name', 'user_name' ) as $type ) {
			$author->attributes = array( 'authorType' => $type, 'authorAvatar' => true, 'authorLink' => $linked, 'authorBio' => true, 'htmlTag' => 'p' );
			verify_output( 'Post Author ' . $type, $author->render_content( 1 ), array_merge( array( 'class="avatar"', 'class="author-bio"' ), $linked ? array( '<a href="https://example.test/author"' ) : array() ), true, $linked ? array() : array( '<a ' ) );
		}
		$terms = new Gutenverse\Block\Post_Terms();
		foreach ( array( 'block', 'inline' ) as $layout ) {
			$terms->attributes = array( 'htmlTag' => 'span', 'taxonomy' => 'category', 'separator' => ', ', 'linkTo' => $linked ? 'term' : 'none', 'contentType' => $layout );
			verify_output( 'Post Terms ' . $layout, $terms->render_content( 1 ), array_merge( array( 'Second term' ), $linked ? array( 'href=' ) : array() ), true, $linked ? array() : array( '<a ' ) );
		}
		$comment = new Gutenverse\Block\Post_Comment();
		$comment->attributes = array( 'enableCommentTitle' => true, 'enableCommentCount' => true, 'enablePostTitle' => true, 'showForm' => $linked, 'titleText' => 'Comments', 'enableSuffix' => false, 'suffixMain' => '', 'suffixReply' => '' );
		verify_output( 'Post Comment', $comment->render_content( 1 ), array_merge( array( '<ol class=', 'comment-count', '<a href="https://example.test/link">link</a>' ), $linked ? array( '<form>', '<textarea' ) : array() ), true, $linked ? array() : array( '<form', '<textarea', 'class="comment-form"' ) );
		$breadcrumb = new Gutenverse\Block\Breadcrumb();
		$breadcrumb->attributes = array( 'hideCurrentTitle' => $linked );
		verify_output( 'Breadcrumb', $breadcrumb->render_content( 1 ), array( 'Home', 'BreadcrumbList' ), ! $linked );
		$tax = new Gutenverse\Block\Taxonomy_List();
		$tax->attributes = array( 'taxonomyType' => array( 'value' => 'category' ), 'showCount' => $linked, 'countBracket' => 'square', 'showIcon' => true, 'icon' => 'icon-test' );
		verify_output( 'Taxonomy List', $tax->render_content(), array_merge( array( 'href="https://example.test/category"', 'test-icon' ), $linked ? array( 'taxonomy-list-count' ) : array() ), true, $linked ? array() : array( 'taxonomy-list-count' ) );
		$image = new Gutenverse\Block\Image();
		$image->attributes = array( 'captionType' => 'original', 'altType' => 'original', 'url' => $linked ? 'https://example.test/photo' : '', 'lazyLoad' => true, 'imgSrc' => array( 'size' => 'full', 'media' => array( 'imageId' => 1, 'sizes' => array( 'full' => array( 'url' => 'https://example.test/photo.jpg', 'width' => 640, 'height' => 480 ) ) ) ) );
		verify_output( 'Image', $image->render_content( 1 ), array( '<img', 'alt=', 'guten-caption', 'loading="lazy"', 'width="640"', 'https://example.test/photo.jpg' ) );
		$featured = new Gutenverse\Block\Post_Featured_Image();
		$featured->attributes = array( 'postLink' => $linked, 'imageLoad' => 'lazy' );
		verify_output( 'Post Featured Image', $featured->render_content( 1 ), array_merge( array( '<img', 'width="640"', 'loading="lazy"' ), $linked ? array( '<a href=' ) : array() ), true, $linked ? array() : array( '<a ' ) );
	}
	$list = new Gutenverse\Block\Post_List();
	$list->attributes = array( 'imageEnabled' => true, 'metaEnabled' => true, 'metaDateEnabled' => false, 'metaCategoryEnabled' => true, 'metaCategoryIcon' => '', 'metaPosition' => 'top', 'backgroundImageEnabled' => false, 'iconEnabled' => false );
	verify_output( 'Post List', $list->build_column( array( get_post( 1 ) ) ), array( '<article', '<img', 'guten-postlist-title', 'meta-category', 'href="https://example.test/post"' ) );
	$grid = new Gutenverse\Block\Post_Block();
	$grid->attributes = array( 'htmlTag' => 'h3', 'postblockType' => 'type-3', 'contentOrder' => array( array( 'value' => 'title' ), array( 'value' => 'meta' ) ), 'thumbnailSize' => array( 'value' => 'full' ), 'categoryEnabled' => true, 'categoryPosition' => 'top', 'metaEnabled' => true, 'metaAuthorEnabled' => true, 'metaDateEnabled' => false, 'metaAuthorByText' => 'By', 'metaAuthorIcon' => '', 'metaAuthorIconPosition' => 'before' );
	verify_output( 'Post Block', $grid->build_column( array( get_post( 1 ) ) ), array( '<article', '<img', 'guten-post-title', 'guten-meta-author', 'href="https://example.test/post"' ) );
}
$fixture = '';
$excerpt = new Gutenverse\Block\Post_Excerpt();
$excerpt->attributes = array( 'htmlTag' => 'p', 'noContentText' => 'No excerpt' );
verify_output( 'Empty excerpt', $excerpt->render_content( 1 ), array( '<p>No excerpt</p>' ), false );
$locked = true;
if ( null !== $comment->render_content( 1 ) ) { throw new RuntimeException( 'Password protected comments leaked' ); }
$locked = false;
// Exercise the real grid renderer: both manual excerpts and content fallback are private.
$fixture = 'Public title';
$grid->attributes['contentOrder'] = array( array( 'value' => 'title' ), array( 'value' => 'excerpt' ) );
$grid->attributes['excerptEnabled'] = true;
$grid->attributes['excerptLength'] = 3;
$grid->attributes['excerptMore'] = '...';
$filter_calls = 0;
$excerpt_filter = function ( $text ) use ( &$filter_calls ) { ++$filter_calls; return $text; };
add_filter( 'gutenverse_module_excerpt', $excerpt_filter );
foreach ( array( true, false ) as $manual ) {
	$post = get_post( 1 );
	$post->post_excerpt = $manual ? 'PRIVATE manual excerpt extra words' : '';
	$post->post_content = 'PRIVATE stored body extra words';
	foreach ( array( true, false ) as $locked ) {
		$before = $filter_calls;
		$output = $grid->build_column( array( $post ) );
		if ( $locked ) {
			if ( false !== strpos( $output, 'PRIVATE' ) || false !== strpos( $output, 'guten-post-excerpt' ) || $before !== $filter_calls ) {
				throw new RuntimeException( 'Protected excerpt reached output or excerpt filter' );
			}
		} else {
			$expected = $manual ? 'PRIVATE manual excerpt...' : 'PRIVATE stored body...';
			if ( false === strpos( $output, $expected ) || $filter_calls !== $before + 1 ) {
				throw new RuntimeException( 'Unlocked excerpt rendering/trimming/filter regression' );
			}
		}
		verify_output( 'Password-aware grid excerpt', $output, array( 'Public title', '<article' ) );
	}
}
$grid->attributes['excerptEnabled'] = false;
$before = $filter_calls;
$output = $grid->build_column( array( $post ) );
if ( false !== strpos( $output, 'PRIVATE' ) || $before !== $filter_calls ) {
	throw new RuntimeException( 'Disabled excerpt rendered' );
}
verify_output( 'Disabled grid excerpt', $output, array( 'Public title' ) );
remove_filter( 'gutenverse_module_excerpt', $excerpt_filter );
require __DIR__ . '/shortcode-output-independent.php';
if ( 'EXECUTED' !== do_shortcode( '[gv_probe]' ) ) { throw new RuntimeException( 'Ordinary shortcode control failed' ); }
echo "PASS: {$cases} rendering cases across all 13 affected blocks; normal markup and literal values preserved; ordinary shortcodes still execute.\n";
