// These icons are drawn as simple white glyphs (not solid colored shapes),
// designed to sit on top of a colored wrapper background (set by the
// component using them). This gives proper contrast instead of a flat
// same-color-on-same-color blob.

export function AWSIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M4.5 15.2c3.2 2.3 6.6 2.7 10 1.8 1.4-.4 2.7-.9 3.8-1.7"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M15.8 13.9l2.6.5-.4 2.6"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="7" cy="9" r="1.4" fill="#fff" />
      <circle cx="12" cy="7" r="1.4" fill="#fff" />
      <circle cx="17" cy="9.5" r="1.4" fill="#fff" />
    </svg>
  )
}

export function AzureIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M10.2 4h4.1L9.7 14.8h5.6l-9.6 5.2L9.8 11H5.4z"
        fill="#fff"
      />
    </svg>
  )
}

export function GCPIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M12 4.2 19 17H5z"
        fill="#fff"
      />
      <circle cx="12" cy="13.4" r="1.6" fill="currentColor" className="text-yellow-500" />
    </svg>
  )
}

export function OCIIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="5" y="8" width="14" height="8" rx="4" stroke="#fff" strokeWidth="1.8" fill="none" />
      <circle cx="9" cy="12" r="1.6" fill="#fff" />
    </svg>
  )
}