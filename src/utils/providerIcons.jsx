import { FaAws } from 'react-icons/fa'
import { VscAzure } from 'react-icons/vsc'
import { SiGooglecloud } from 'react-icons/si'

export function AWSIcon(props) {
  return <FaAws {...props} color="#FF9900" />
}

export function AzureIcon(props) {
  return <VscAzure {...props} color="#0078D4" />
}

export function GCPIcon(props) {
  return <SiGooglecloud {...props} />
}

export function OCIIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect
        x="5"
        y="8"
        width="14"
        height="8"
        rx="4"
        stroke="#fff"
        strokeWidth="1.8"
        fill="none"
      />
      <circle cx="9" cy="12" r="1.6" fill="#fff" />
    </svg>
  )
}