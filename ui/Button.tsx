import { ButtonHTMLAttributes } from 'react';

export const Button = (
  props: ButtonHTMLAttributes<HTMLButtonElement>
) => {
  return (
    <button
      className='w-full rounded-lg bg-black px-4 py-3 font-medium text-white disabled:opacity-50'
      {...props}
    />
  );
};