function IconFrame({ children, size = 20, ...props }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      {...props}
    >
      {children}
    </svg>
  );
}

export function PenIcon(props) {
  return (
    <IconFrame {...props}>
      <path d="m14.5 5.5 4 4M5 19l1-4.5L15.6 5a1.4 1.4 0 0 1 2 0L19 6.4a1.4 1.4 0 0 1 0 2L9.5 18 5 19Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.7" />
    </IconFrame>
  );
}

export function ArrowIcon(props) {
  return (
    <IconFrame {...props}>
      <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </IconFrame>
  );
}

export function SparkIcon(props) {
  return (
    <IconFrame {...props}>
      <path d="M12 3.5c.7 4.1 2.4 5.8 6.5 6.5-4.1.7-5.8 2.4-6.5 6.5-.7-4.1-2.4-5.8-6.5-6.5 4.1-.7 5.8-2.4 6.5-6.5Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.6" />
      <path d="M18.5 16.5c.2 1.3.7 1.8 2 2-.3 1.3-.7 1.8-2 2-.3-1.2-.8-1.7-2-2 1.2-.2 1.7-.7 2-2Z" fill="currentColor" />
    </IconFrame>
  );
}
