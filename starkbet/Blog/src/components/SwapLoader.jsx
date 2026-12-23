export default function SwapLoader({ fullScreen = false, message = '' }) {
  const inner = (
    <div className={fullScreen ? 'swap-loader-overlay' : 'swap-loader-inline'}>
      <svg className="swap-loader" viewBox="0 0 1080 1080" aria-hidden="true">
        <circle cx="540" cy="540" r="306" fill="none" stroke="#efeff1" strokeWidth="48" />
        <circle className="stark-loader-arc" cx="540" cy="540" r="306" fill="none" stroke="#4f0bcb" strokeWidth="48" pathLength="360" strokeDasharray="90 270" />
        <image x="320" y="511.8" width="440" height="56.45" href="/logo/loader-logo.png" />
      </svg>
      {message ? <p className="swap-loader-text">{message}</p> : null}
    </div>
  )
  return <div className={fullScreen ? 'swap-loader-backdrop' : 'swap-loader-status'} role="status" aria-live="polite" aria-label={message || 'Loading'} aria-busy="true">{inner}</div>
}
