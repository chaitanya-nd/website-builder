/** Login-screen / nav brand mark. */
const Mark = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2" /><rect x="13" y="3" width="8" height="5" rx="2" /><rect x="13" y="10" width="8" height="11" rx="2" /><rect x="3" y="13" width="8" height="8" rx="2" /></svg>
)
export function Logo() {
  return (
    <div className="avbrand">
      <span className="avbrand-mark" aria-hidden="true"><Mark /></span>
      <span className="avbrand-name">Website Builder</span>
    </div>
  )
}
export function Icon() {
  return <span className="avbrand-mark sm" aria-hidden="true"><Mark /></span>
}
