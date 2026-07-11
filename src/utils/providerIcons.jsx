import { FaAws } from 'react-icons/fa'
import { VscAzure } from 'react-icons/vsc'
import { SiGooglecloud } from 'react-icons/si'

export function AWSIcon(props) {
  return <FaAws {...props} color="#ffffff" />
}

export function AzureIcon(props) {
  return <VscAzure {...props} color="#ffffff" />
}

export function GCPIcon(props) {
  return <SiGooglecloud {...props} color="#ffffff" />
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
        x="4"
        y="8"
        width="16"
        height="8"
        rx="4"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  )
}