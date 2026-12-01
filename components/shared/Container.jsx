export default function Container({ children, className = '', as: Tag = 'div', ...rest }) {
  return (
    <Tag className={`pv-container${className ? ` ${className}` : ''}`} {...rest}>
      {children}
    </Tag>
  );
}
