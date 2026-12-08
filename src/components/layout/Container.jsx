export function Container({ children, className = "", id, ...props }) {
  return (
    <div id={id} className={`wrap ${className}`} {...props}>
      {children}
    </div>
  );
}
