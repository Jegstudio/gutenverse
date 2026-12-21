<?php
/** Independent field fixtures prevent another protected field masking a failure. */
$fixture = 'Ordinary reader';
$author->attributes = array( 'authorType' => 'display_name', 'authorBio' => true, 'authorLink' => false, 'htmlTag' => 'p' );
foreach ( array( 'display_name', 'description' ) as $field ) {
	$author_fields = array( 'display_name' => 'Ordinary author', 'description' => 'Ordinary biography' );
	$author_fields[ $field ] = '[gv_probe]';
	$output = $author->render_content( 1 );
	verify_output( 'Independent author ' . $field, $output, array( '&#91;gv_probe&#93;' ), false );
}
$author_fields = array( 'display_name' => 'Ordinary author', 'description' => 'Ordinary biography' );
$author->attributes['authorBio'] = false;
$author->attributes['authorAvatar'] = false;
verify_output( 'Disabled author bio/avatar', $author->render_content( 1 ), array( 'Ordinary author' ), false, array( 'author-bio', 'avatar', '<a ' ) );
unset( $author_fields );
$comment->attributes['enablePostTitle'] = false;
$comment->attributes['enableCommentTitle'] = false;
foreach ( array( false, true ) as $show_form ) {
	$comment->attributes['showForm'] = $show_form;
	foreach ( array( 'author', 'body' ) as $field ) {
		$comment_author = 'Ordinary author';
		$comment_body = 'Ordinary body';
		${'comment_' . $field} = '[gv_probe]';
		verify_output( 'Independent comment ' . $field, $comment->render_content( 1 ), array( '&#91;gv_probe&#93;', 'href="https://example.test/link"' ), false, array( 'comment-title', 'comment-count', 'comment-post-title' ) );
	}
}
unset( $comment_author, $comment_body );
// Extension JS and CSS raw text must stay byte-for-byte intact, including arrays,
// selectors, comparisons, and strings mentioning the other raw-text element.
$form_extension = '<script>window.commentFields = ["author"]; if (1 < 2) { window.commentFields[0] = "</style>"; }</script><style>input[name="author"] { color: red; }</style>';
$comment->attributes['showForm'] = true;
$fixture = '[gv_probe]'; // Independently check reflected form values too.
$output = $comment->render_content( 1 );
verify_output( 'Comment extension scripts and reflected value', $output, array( $form_extension, 'value="&#91;gv_probe&#93;"' ) );
unset( $form_extension );

// Valid JS strings and CSS attribute selectors may contain registered shortcodes.
$form_extension = '<script>window.commentAuthor = "[gv_probe]"; window.arr = ["author"]; window.arr[0] = "ok";</script><style>input[data-label="[gv_probe]"] { color: red; }</style>';
$output = $comment->render_content( 1 );
verify_output( 'Script/style shortcode protection', $output, array( $form_extension ) );
$once = apply_filters( 'the_content', $output );
verify_output( 'Nested content shortcode protection', $once, array( $form_extension ) );
// Ordinary post shortcodes must still execute alongside protected form scripts.
$before = $hits;
$rendered = apply_filters( 'the_content', $output . '<p>[gv_probe]</p>' );
if ( $hits !== $before + 1 || false === strpos( $rendered, '<p>EXECUTED</p>' ) || false === strpos( $rendered, $form_extension ) ) {
	throw new RuntimeException( 'Form protection interfered with ordinary post shortcodes' );
}
++$cases;
unset( $form_extension );
// Standard core ordering must protect raw text before shortcode_unautop changes it.
$form_extension = '<script>window.currentAuthor = "<p>[gv_probe]</p>"; window.fields = ["author"];</script><style>input[data-label="[gv_probe]"] { color: red; }</style>';
$nested = false;
$render_at_block_priority = function ( $content ) use ( &$nested, $comment ) {
	if ( 'Render form block' !== $content ) { return $content; }
	$form = $comment->render_content( 1 );
	if ( ! $nested ) {
		$nested = true;
		$form = apply_filters( 'the_content', 'Render form block' );
		$nested = false;
	}
	return $form;
};
// Match core's standard order: do_blocks at 9, formatting at 10, parser at 11.
add_filter( 'the_content', 'wptexturize', 10 );
add_filter( 'the_content', 'wpautop', 10 );
add_filter( 'the_content', 'shortcode_unautop', 10 );
// As in WP startup, core filters must exist before the block constructor hooks run.
remove_filter( 'the_content', array( 'Gutenverse\Block\Post_Comment', 'protect_form_raw_text' ), 9 );
remove_filter( 'the_content', array( 'Gutenverse\Block\Post_Comment', 'protect_form_raw_text' ), 10 );
remove_filter( 'the_content', array( 'Gutenverse\Block\Post_Comment', 'restore_form_raw_text' ), 12 );
$registered_comment = new Gutenverse\Block\Post_Comment();
$test_block_renderer = $render_at_block_priority;
$before = $hits;
$rendered = apply_filters( 'the_content', 'Render form block' );
if ( $hits !== $before || false === strpos( $rendered, $form_extension ) || false !== strpos( $rendered, '<!-- gutenverse-form-' ) ) {
	throw new RuntimeException( 'Standard core/nested pipeline did not protect and restore form scripts' );
}
++$cases;
$test_block_renderer = function ( $content ) use ( $comment ) {
	return 'Form and shortcode' === $content ? $comment->render_content( 1 ) . '<p>[gv_probe]</p>' : $content;
};
$before = $hits;
$rendered = apply_filters( 'the_content', 'Form and shortcode' );
if ( $hits !== $before + 1 || false === strpos( $rendered, 'EXECUTED' ) || false === strpos( $rendered, $form_extension ) || false !== strpos( $rendered, '<!-- gutenverse-form-' ) ) {
	throw new RuntimeException( 'Standard core order broke ordinary shortcodes or form scripts' );
}
++$cases;
unset( $test_block_renderer );
remove_filter( 'the_content', 'wptexturize', 10 );
remove_filter( 'the_content', 'shortcode_unautop', 10 );
remove_filter( 'the_content', 'wpautop', 10 );
unset( $form_extension );
