<?php
/** Standalone security regression checks: php tests/date-query.php */
namespace Gutenverse\Framework\Block {
	class Block_Abstract {}
}
namespace Gutenverse\Block {
	class Post_Block {
		public function set_attributes( $attributes ) { $GLOBALS['received'] = $attributes; }
		public function render_frontend( $animation = true ) { return 'rendered'; }
	}
	class Post_List extends Post_Block {}
}
namespace {
	set_error_handler( function ( $severity, $message, $file, $line ) { throw new \ErrorException( $message, 0, $severity, $file, $line ); } );
	class WP_Error {
		public $data;
		public function __construct( $code, $message, $data ) { $this->data = $data; }
	}
	class WP_REST_Response {
		public function __construct( $data, $status ) {}
	}
	function is_multisite() { return false; }
	function apply_filters( $name, $value, ...$args ) { return $value; }
	function get_query_var( $name ) { return 1; }
	function wp_reset_postdata() {}
	class WP_Query {
		public $posts = array();
		public $found_posts = 0;
		public function __construct( $args ) { $GLOBALS['query_args'] = $args; }
	}
	class DateRequest implements \ArrayAccess {
		private $attributes;
		public function __construct( $attributes ) { $this->attributes = $attributes; }
		public function get_param( $name ) { return $this->attributes; }
		public function offsetExists( $offset ): bool { return true; }
		public function offsetGet( $offset ): mixed { return $this->attributes; }
		public function offsetSet( $offset, $value ): void {}
		public function offsetUnset( $offset ): void {}
	}
	require __DIR__ . '/../gutenverse-core/framework/includes/block/class-post-abstract.php';
	require __DIR__ . '/../gutenverse/includes/class-api.php';
	$checks = 0;
	function verify( $condition, $label ) {
		global $checks;
		if ( ! $condition ) { throw new \RuntimeException( $label ); }
		++$checks;
	}
	$validator = new \ReflectionMethod( \Gutenverse\Framework\Block\Post_Abstract::class, 'validate_date_query' );
	function validate( $query ) {
		global $validator;
		$budget = 50;
		return $validator->invokeArgs( null, array( $query, 0, &$budget ) );
	}
	$bad = array(
		array( array( 'after' => '1970-01-01' ), 'before' => array( array( 'year' => 1998 ), array( 'year' => 1999 ), 'relation' => 'OR (1=1) OR' ) ),
		array( 'after' => array( array( 'year' => 2020 ), 'relation' => 'OR' ) ),
		array( 'relation' => 'AND unexpected' ),
		array( 'before' => '2025-02-30' ),
		array( 'before' => array( 'year' => 2025, 'month' => 2, 'day' => 30 ) ),
		array( 'year' => array( array( 'relation' => 'OR' ) ) ),
		array( 'column' => 'wp_users.user_registered' ),
		array( 'compare' => 'unexpected' ), array( 'month' => 13 ), array( 'year' => true ),
		array( 'year' => '2025 trailing' ), array( 'unknown' => 1 ), null, 'invalid',
		array_fill( 0, 51, array( 'year' => 2025 ) ),
	);
	$deep = array( 'year' => 2025 );
	for ( $i = 0; $i < 7; ++$i ) { $deep = array( $deep ); }
	$bad[] = $deep;
	foreach ( $bad as $query ) {
		verify( false === validate( $query ), 'Invalid date query accepted' );
		$result = \Gutenverse\Framework\Block\Post_Abstract::get_query( array( 'dateQuery' => $query, 'numberPost' => 5 ) );
		verify( array() === $result['result'] && false === $result['next'], 'Invalid date query did not fail closed' );
	}
	foreach ( array(
		array(), array( array( 'year' => '2025', 'month' => 12 ) ),
		array( 'relation' => 'or', array( 'year' => 2024 ), array( 'relation' => 'AND', array( 'year' => 2025 ), array( 'month' => 12 ) ) ),
		array( 'after' => '2024-02-29', 'before' => array( 'year' => '2025', 'month' => 12, 'day' => 22 ), 'inclusive' => true ),
		array( 'column' => 'post_modified_gmt', 'compare' => 'BETWEEN', 'year' => array( 2024, 2025 ) ),
	) as $query ) { verify( false !== validate( $query ), 'Valid date query rejected' ); }
	verify( 2025 === validate( array( 'year' => '2025' ) )['year'], 'Date parts not cast' );
	$attributes = array( 'numberPost' => 5, 'postType' => 'post', 'postOffset' => 0, 'paginationMode' => 'disable' );
	foreach ( array( 'random_week' => '1 week ago', 'random_month' => '1 year ago' ) as $sort => $after ) {
		\Gutenverse\Framework\Block\Post_Abstract::get_query( $attributes + array( 'sortBy' => $sort ) );
		verify( $after === $GLOBALS['query_args']['date_query'][0]['after'], 'Internal date filter changed' );
	}
	\Gutenverse\Framework\Block\Post_Abstract::get_query( $attributes + array( 'dateQuery' => array( array( 'year' => '2025' ) ) ) );
	verify( 2025 === $GLOBALS['query_args']['date_query'][0]['year'], 'Validated query not forwarded' );
	$api = ( new \ReflectionClass( \Gutenverse\Api::class ) )->newInstanceWithoutConstructor();
	foreach ( array( 'post_block_data', 'post_list_data' ) as $method ) {
		foreach ( array_merge( $bad, array( array( 'year' => 2025 ) ) ) as $query ) {
			unset( $GLOBALS['received'] );
			$result = $api->$method( new DateRequest( array( 'dateQuery' => $query ) ) );
			verify( $result instanceof WP_Error && 400 === $result->data['status'] && ! isset( $GLOBALS['received'] ), 'REST dateQuery reached rendering' );
		}
		verify( $api->$method( new DateRequest( null ) ) instanceof WP_Error, 'Non-array attributes accepted' );
		$api->$method( new DateRequest( array( 'editParam' => array( 'page' => 2 ) ) ) );
		verify( 2 === $GLOBALS['received']['editParam']['page'], 'Ordinary pagination stopped rendering' );
	}
	echo "Passed $checks date-query checks.\n";
}
