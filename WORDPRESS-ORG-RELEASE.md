# Release Gutenverse to WordPress.org

Run from the repository root:

```sh
pnpm release:wporg
```

This follows the `release:wporg` workflow in Jeg Elementor Kit. It publishes the
version already declared in source; it does not choose or bump a version.

Before running:

1. Set `Version:` and `GUTENVERSE_VERSION` in `gutenverse/gutenverse.php`, and
   `Stable tag:` in `gutenverse/readme.txt` to the same new `major.minor.patch` version.
2. Add a matching changelog heading (`= VERSION =`) to the readme. Set
   `Tested up to` only to a WordPress version that you tested.
3. Review and commit the release candidate, including the intended
   `gutenverse-core` submodule revision. Both repositories must be clean.
4. Install project dependencies and ensure `pnpm`, Git, SVN, `rsync`, `unzip`,
   and WP-CLI are available. The production build must have its required
   PHP/Composer dependencies installed.
5. Have a WordPress.org account with Gutenverse committer access and an SVN
   password configured in your WordPress.org profile.

The command checks version consistency and rejects an existing SVN tag, then
runs `pnpm production`. That rebuilds `release/gutenverse.zip`, including
Gutenverse Core. It checks ZIP integrity, required runtime files, and metadata,
then extracts that exact ZIP into a temporary directory.

It prepares `trunk` and `tags/VERSION` in an isolated SVN checkout, stages added
and removed files, and checks their contents against the extracted ZIP. Other
release tags and WordPress.org listing assets are left alone.

Before publishing, inspect the printed SVN working copy and `svn diff` command.
Test the generated ZIP on staging, including installation, upgrade, editor,
frontend, and relevant Pro integrations. At the prompt, type `RELEASE VERSION`
to publish, or press Enter to cancel. SVN prompts for credentials itself;
passwords are never supplied as command arguments. Trunk and the tag are
committed together in one revision.

The temporary checkout remains available for inspection after cancellation or
failure. If a commit fails, inspect the remote SVN state before retrying.

After publishing, complete WordPress.org Release Confirmation if enabled, then
verify the plugin page, official ZIP, and an actual plugin update:
<https://wordpress.org/plugins/gutenverse/>.

Help without building or publishing:

```sh
pnpm release:wporg --help
```

Local SVN integration check (no WordPress.org access or publication):

```sh
node --test .config/release-wporg.test.js
```
