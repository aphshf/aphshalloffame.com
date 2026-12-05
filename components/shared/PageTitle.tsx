const PageTitle = ({ title }: { title: string }) => (
  <div style={{ padding: '1.5rem 1rem 1rem' }}>
    <span className="section-label">APHS Hall of Fame</span>
    <h1 className="section-title">{title}</h1>
    <div className="divider" />
  </div>
)

export default PageTitle
