import {
  SiAmazonwebservices,
  SiMicrosoftazure,
  SiGooglecloud,
  SiOracle,
} from 'react-icons/si'

export function AWSIcon(props) {
  return (
    <SiAmazonwebservices
      {...props}
      color="#FF9900"
    />
  )
}

export function AzureIcon(props) {
  return (
    <SiMicrosoftazure
      {...props}
      color="#0078D4"
    />
  )
}

export function GCPIcon(props) {
  return (
    <SiGooglecloud
      {...props}
      color="#4285F4"
    />
  )
}

export function OCIIcon(props) {
  return (
    <SiOracle
      {...props}
      color="#F80000"
    />
  )
}