# Shortcode output regression tests

Date-query security checks run independently with `php tests/date-query.php` (also run with `php -n`). They exercise both actual REST handlers using request/render doubles, the shared validator, fail-closed query behavior, and forwarding to a query double. Coverage includes the reported nested relation under a time key, malformed types and ranges, nesting/clause limits, valid dates/groups, ordinary pagination, and internal random-week/month filters. They do not execute SQL or start an HTTP server.

Both public pagination endpoints now reject any supplied `dateQuery` with HTTP 400. Internally supplied date queries accept bounded groups, post date columns, integer date parts, and `before`/`after` dates as `YYYY-MM-DD` or component arrays. Arbitrary relative-date strings and qualified column names in this attribute are intentionally rejected; invalid shared queries return no results. Internally generated random-week/month filters remain supported.

Run with PHP and a local WordPress source directory (no database or running site required):

```sh
php tests/shortcode-output.php "/path/to/wordpress"
```

The suite executes the actual Gutenverse rendering methods and WordPress's shortcode parser, escaping functions, and filter system. Request/storage functions and framework helpers are test doubles. Warnings fail the suite. It makes no network requests or database changes.

Coverage includes all 13 patched blocks, literal brackets, registered shortcodes with attributes and enclosed content, encoded brackets, quotes, ordinary text, linked/unlinked titles and author names, author biography/avatar, both taxonomy layouts and multiple terms, comment form visibility, password-protected comments, breadcrumb visibility, image captions/alt text/dimensions/loading, post grid/list markup, empty excerpts, and an ordinary shortcode execution control.

These are rendering regression tests, not browser integration tests. To check integration, load the patched plugin on a disposable WordPress site, display each affected block with ordinary data and a harmless registered shortcode in its data fields, and verify that data remains literal. Check links, reply submission/moderation, image loading, and editor save/reload in the browser. Confirm an intentional shortcode in regular post content still runs. Clear page caches first.

Additional cases isolate comment author/body and profile name/biography, assert that disabled forms/links/counts/bios/avatars stay absent, and preserve extension-injected inline JavaScript/CSS in the comment form byte for byte. Comment list data and reflected form fields remain protected; script and style elements emitted by trusted form hooks are preserved. Hook implementations remain responsible for escaping any visitor input they insert into scripts.

Form scripts/styles are registered for temporary masking at `the_content` priority 9 (registered after core block rendering) and restored at 12, around core's shortcode pass at 11. The tests use that pipeline for form output, check registered shortcode syntax in JS strings and CSS selectors, exercise nested content processing and constructor registration after core filters, include core text formatting, paragraph formatting, and `shortcode_unautop()`, and verify that ordinary post shortcodes still execute alongside the protected form. This targets the standard WordPress content pipeline; custom code calling `do_shortcode()` directly on rendered form HTML bypasses those filters.

The bootstrap loads WordPress compatibility functions first and loads `utf8.php` only when available. The suite has passed against local WordPress 6.6.1, 6.8.3, 6.9, and 7.2 sources. Run with `php -n` as well to exercise the minimal-extension environment. These checks do not constitute a full WordPress/PHP support matrix.
