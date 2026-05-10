import { InputHTMLAttributes } from 'react';
import clsx from 'clsx';

interface Props
  extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export const Input = ({
  error,
  className,
  ...props
}: Props) => {
  return (
    <input
      className={clsx(
        'w-full rounded-lg border p-3 outline-none',
        error
          ? 'border-red-500'
          : 'border-gray-300',
        className
      )}
      {...props}
    />
  );
};