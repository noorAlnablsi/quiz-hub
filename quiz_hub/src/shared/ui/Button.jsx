export const Button = ({ children, type = 'button', ...props }) => (
  <button type={type} {...props}>
    {children}
  </button>
)
