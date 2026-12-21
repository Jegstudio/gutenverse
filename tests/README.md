# Shortcode output regression tests

Run with PHP and a local WordPress source directory (no database or running site required):

```sh
php tests/shortcode-output.php "/path/to/wordpress"
```

The suite executes the actual Gutenverse rendering methods and WordPress's shortcode parser, escaping functions, and filter system. Request/storage functions and framework helpers are test doubles. Warnings fail the suite. It makes no network requests or database changes.

Coverage includes all 13 patched blocks, literal brackets, registered shortcodes with attributes and enclosed content, encoded brackets, quotes, ordinary text, linked/unlinked titles and author names, author biography/avatar, both taxonomy layouts and multiple terms, comment form visibility, password-protected comments, breadcrumb visibility, image captions/alt text/dimensions/loading, post grid/list markup, empty excerpts, and an ordinary shortcode execution control.

These are rendering regression tests, not browser integration tests. To check integration, load the patched plugin on a disposable WordPress site, display each affected block with ordinary data and a harmless registered shortcode in its data fields, and verify that data remains literal. Check links, reply submission/moderation, image loading, and editor save/reload in the browser. Confirm an intentional shortcode in regular post content still runs. Clear page caches first.
