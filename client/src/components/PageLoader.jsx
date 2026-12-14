// PageLoader: shown for a moment while the code of a lazy-loaded page downloads.
// It uses plain CSS (not Material UI) so it does not add weight to the first page load.
function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <span className="page-loader-spinner" aria-hidden="true" />
      <span className="visually-hidden">Loading page…</span>
    </div>
  )
}

export default PageLoader
