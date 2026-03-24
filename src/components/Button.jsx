import { useRef } from 'react';
import { gsap } from 'gsap';

export function Button({
  children,
  onClick,
  variant = 'primary',
  className = '',
  disabled = false,
  type = 'button',
  fullWidth = false,
  size = 'md',
  ...props
}) {
  const ref = useRef(null);

  const handleClick = (e) => {
    const el = ref.current;
    if (el) {
      gsap.timeline()
        .to(el, { scale: 0.93, duration: 0.08, ease: 'power2.in' })
        .to(el, { scale: 1, duration: 0.22, ease: 'back.out(2)' });
    }
    if (onClick) onClick(e);
  };

  const base = 'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 cursor-pointer select-none rounded-xl';

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base',
  };

  const variants = {
    primary: 'bg-green-500 hover:bg-green-600 text-white shadow-md shadow-green-200 hover:shadow-lg hover:shadow-green-300',
    secondary: 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 shadow-sm hover:shadow',
    ghost: 'bg-transparent hover:bg-green-50 text-green-700',
    danger: 'bg-red-500 hover:bg-red-600 text-white shadow-md shadow-red-200',
    outline: 'bg-transparent border-2 border-green-500 text-green-600 hover:bg-green-50',
  };

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={handleClick}
      className={`
        ${base}
        ${sizes[size]}
        ${variants[variant]}
        ${fullWidth ? 'w-full' : ''}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
