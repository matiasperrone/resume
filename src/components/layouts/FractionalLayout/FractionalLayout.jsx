import { generateMetadataFractional } from '@/utils/generic'
import './fractional.layout.css'

export const generateMetadata = generateMetadataFractional

const FractionalLayout = ({ children }) => {

  return (
    <html data-scroll-behavior="smooth" lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}

export default FractionalLayout;