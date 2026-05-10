import { CardType } from '@/types/payment';

interface Props {
  number: string;
  name: string;
  expiry: string;
  cardType: CardType;
}

export const CardPreview = ({
  number,
  name,
  expiry,
  cardType,
}: Props) => {
  return (
    <div className='rounded-2xl bg-gradient-to-r from-black to-gray-800 p-6 text-white'>
      <div className='mb-8 flex justify-end uppercase'>
        {cardType}
      </div>

      <div className='mb-6 text-2xl tracking-widest'>
        {number || '**** **** **** ****'}
      </div>

      <div className='flex justify-between'>
        <div>
          <p className='text-xs opacity-70'>
            CARD HOLDER
          </p>

          <p>
            {name || 'YOUR NAME'}
          </p>
        </div>

        <div>
          <p className='text-xs opacity-70'>
            EXPIRES
          </p>

          <p>{expiry || 'MM/YY'}</p>
        </div>
      </div>
    </div>
  );
};