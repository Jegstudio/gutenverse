<?php
/** Cases loaded by shortcode-output.php; no WordPress database is modified. */
$cases = 16;
function verify_output( $label, $output, $fragments = array(), $literal = true ) {
	global $hits, $fixture, $cases;
	$before = $hits;
	if ( do_shortcode( $output ) !== $output || $hits !== $before ) {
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
	++$cases;
}
foreach ( array( 'Ordinary & readable [brackets]', '[gv_probe]', '[gv_probe value="test"]', '[gv_probe]reader text[/gv_probe]', '&#91;gv_probe&#93;', 'Quotes " and apostrophe \' <safe>' ) as $fixture ) {
	foreach ( array( false, true ) as $linked ) {
		$title = new Gutenverse\Block\Post_Title();
		$title->attributes = array( 'htmlTag' => 'h3', 'postLink' => $linked );
		verify_output( 'Post Title', $title->render_content( 1 ), $linked ? array( '<a href="https://example.test/post"', '<h3>' ) : array( '<h3>' ) );
		$archive = new Gutenverse\Block\Archive_Title();
		$archive->attributes = array( 'htmlTag' => 'h2' );
		verify_output( 'Archive Title', $archive->render_content( $fixture, $linked ? 'https://example.test/category' : false ), $linked ? array( '<a href="https://example.test/category"' ) : array( '<h2>' ) );
		$author = new Gutenverse\Block\Post_Author();
		foreach ( array( 'first_name', 'last_name', 'first_last', 'last_first', 'nick_name', 'display_name', 'user_name' ) as $type ) {
			$author->attributes = array( 'authorType' => $type, 'authorAvatar' => true, 'authorLink' => $linked, 'authorBio' => true, 'htmlTag' => 'p' );
			verify_output( 'Post Author ' . $type, $author->render_content( 1 ), array_merge( array( 'class="avatar"', 'class="author-bio"' ), $linked ? array( '<a href="https://example.test/author"' ) : array() ) );
		}
		$terms = new Gutenverse\Block\Post_Terms();
		foreach ( array( 'block', 'inline' ) as $layout ) {
			$terms->attributes = array( 'htmlTag' => 'span', 'taxonomy' => 'category', 'separator' => ', ', 'linkTo' => $linked ? 'term' : 'none', 'contentType' => $layout );
			verify_output( 'Post Terms ' . $layout, $terms->render_content( 1 ), array_merge( array( 'Second term' ), $linked ? array( 'href=' ) : array() ) );
		}
		$comment = new Gutenverse\Block\Post_Comment();
		$comment->attributes = array( 'enableCommentTitle' => true, 'enableCommentCount' => true, 'enablePostTitle' => true, 'showForm' => $linked, 'titleText' => 'Comments', 'enableSuffix' => false, 'suffixMain' => '', 'suffixReply' => '' );
		verify_output( 'Post Comment', $comment->render_content( 1 ), array_merge( array( '<ol class=', 'comment-count', '<a href="https://example.test/link">link</a>' ), $linked ? array( '<form>', '<textarea' ) : array() ) );
		$breadcrumb = new Gutenverse\Block\Breadcrumb();
		$breadcrumb->attributes = array( 'hideCurrentTitle' => $linked );
		verify_output( 'Breadcrumb', $breadcrumb->render_content( 1 ), array( 'Home', 'BreadcrumbList' ), ! $linked );
		$tax = new Gutenverse\Block\Taxonomy_List();
		$tax->attributes = array( 'taxonomyType' => array( 'value' => 'category' ), 'showCount' => $linked, 'countBracket' => 'square', 'showIcon' => true, 'icon' => 'icon-test' );
		verify_output( 'Taxonomy List', $tax->render_content(), array_merge( array( 'href="https://example.test/category"', 'test-icon' ), $linked ? array( 'taxonomy-list-count' ) : array() ) );
		$image = new Gutenverse\Block\Image();
		$image->attributes = array( 'captionType' => 'original', 'altType' => 'original', 'url' => $linked ? 'https://example.test/photo' : '', 'lazyLoad' => true, 'imgSrc' => array( 'size' => 'full', 'media' => array( 'imageId' => 1, 'sizes' => array( 'full' => array( 'url' => 'https://example.test/photo.jpg', 'width' => 640, 'height' => 480 ) ) ) ) );
		verify_output( 'Image', $image->render_content( 1 ), array( '<img', 'alt=', 'guten-caption', 'loading="lazy"', 'width="640"', 'https://example.test/photo.jpg' ) );
		$featured = new Gutenverse\Block\Post_Featured_Image();
		$featured->attributes = array( 'postLink' => $linked, 'imageLoad' => 'lazy' );
		verify_output( 'Post Featured Image', $featured->render_content( 1 ), array_merge( array( '<img', 'width="640"', 'loading="lazy"' ), $linked ? array( '<a href=' ) : array() ) );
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
if ( 'EXECUTED' !== do_shortcode( '[gv_probe]' ) ) { throw new RuntimeException( 'Ordinary shortcode control failed' ); }
echo "PASS: {$cases} rendering cases across all 13 affected blocks; normal markup and literal values preserved; ordinary shortcodes still execute.\n";
