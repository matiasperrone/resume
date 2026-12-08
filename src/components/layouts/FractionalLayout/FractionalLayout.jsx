import './fractional.layout.css'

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