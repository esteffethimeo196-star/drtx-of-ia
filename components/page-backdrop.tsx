export function PageBackdrop() {
  return (
    <>
      <div
        className="landing-grid pointer-events-none fixed inset-0 z-0 opacity-70"
        aria-hidden
      />
      <div
        className="landing-glow pointer-events-none fixed inset-0 z-0"
        aria-hidden
      />
    </>
  )
}
