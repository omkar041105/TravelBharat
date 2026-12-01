export default function PageLoader() {
  return (
    <main className="page-loader" aria-busy="true" aria-label="Loading page">
      <span className="page-loader__mark" />
      <span className="page-loader__line page-loader__line--short" />
      <span className="page-loader__line" />
      <span className="page-loader__line page-loader__line--medium" />
    </main>
  );
}
