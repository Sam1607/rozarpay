interface Props {
  attempts: number;
}

export const RetryBanner = ({
  attempts,
}: Props) => {
  return (
    <div className='rounded-lg bg-yellow-100 p-3 text-sm'>
      Attempt {attempts} of 3
    </div>
  );
};