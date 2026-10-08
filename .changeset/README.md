# Release changes

Run `npm run changeset` on `develop` for user-visible changes. Release preparation
uses Changesets to update the version and changelog; release review targets
`main`. A first publish also needs a tagged ArcPanel pre-release pin and an
explicit request from a PM or PL. SDK 0.x minor versions may change the public
API; describe migrations in the changelog.
