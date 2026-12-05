// Older pages (events, donate, contact, ceremonies, etc.) keep their content and
// sit below the new navigation bar.
export default function InnerLayout({ children }: { children: React.ReactNode }) {
  return <div className="inner-legacy">{children}</div>
}
