'use client'
export default function PrintButton() {
  return (
    <button className="btn-navy" onClick={() => window.print()} style={{ border: 'none', cursor: 'pointer' }}>
      Print the Nomination Form
    </button>
  )
}
