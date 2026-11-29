/** The old WordPress site, kept as an archive after taxprep.me moved to this app. */
export const WORDPRESS_ARCHIVE_ORIGIN = "https://wp.taxprep.me";

/**
 * Link to a client's original WordPress page on the archive. Works for drafts too, once you are
 * logged in to the archive's WordPress admin.
 */
export function wordpressPageUrl(wordpressId: number): string {
  return `${WORDPRESS_ARCHIVE_ORIGIN}/?page_id=${wordpressId}&preview=true`;
}
