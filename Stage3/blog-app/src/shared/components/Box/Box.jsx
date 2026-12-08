import { cls } from '../../utils/cls';

// Tailwind class-ları tam yazılmalıdır (`text-${color}` kimi yox),
// yoxsa Tailwind onları tapıb CSS-ə əlavə edə bilmir.

const alignClasses = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

const colorClasses = {
  default: 'text-gray-900',
  white: 'text-white',
  muted: 'text-gray-500',
  primary: 'text-indigo-600',
  success: 'text-green-600',
  danger: 'text-red-600',
};

const bgClasses = {
  none: 'bg-transparent',
  white: 'bg-white',
  gray: 'bg-gray-100',
  primary: 'bg-indigo-100',
  success: 'bg-green-100',
  danger: 'bg-red-100',
  dark: 'bg-gray-900',
};

const sizeClasses = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
  xl: 'text-2xl',
};

export const Box = ({
  children,
  align = 'left',
  color = 'default',
  bg = 'none',
  size = 'md',
  bordered = true,
  className = '',
}) => {
  return (
    <div
      className={cls(
        'p-4 rounded-lg',
        bordered && 'border border-gray-300',
        alignClasses[align],
        colorClasses[color],
        bgClasses[bg],
        sizeClasses[size],
        className,
      )}>
      {children}
    </div>
  );
};
