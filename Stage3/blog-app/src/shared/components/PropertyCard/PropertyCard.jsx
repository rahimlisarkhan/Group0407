import { StarFilled, StarOutlined } from '@ant-design/icons';
import { cls } from '../../utils/cls';

const MAX_RATING = 5;

export const PropertyCard = ({
  image,
  title,
  badge,
  beds,
  baths,
  price,
  period = 'wk',
  rating = 0,
  reviews = 0,
  className,
}) => {
  return (
    <div
      className={cls(
        'bg-white text-gray-900 rounded-lg overflow-hidden shadow-2xl w-full max-w-sm',
        className,
      )}>
      <img className="h-48 w-full object-cover" src={image} alt={title} />

      <div className="p-6">
        <div className="flex items-baseline">
          {badge && (
            <span className="inline-block bg-teal-200 text-teal-800 py-1 px-4 text-xs rounded-full uppercase font-semibold tracking-wide">
              {badge}
            </span>
          )}
          <div
            className={cls(
              'text-gray-600 text-xs uppercase font-semibold tracking-wide',
              badge && 'ml-2',
            )}>
            {beds} beds &bull; {baths} baths
          </div>
        </div>

        <h4 className="mt-2 font-semibold text-lg leading-tight truncate">
          {title}
        </h4>

        <div className="mt-1">
          <span>{price}</span>
          <span className="text-gray-600 text-sm"> / {period}</span>
        </div>

        <div className="mt-2 flex items-center">
          <span className="text-teal-600 flex gap-0.5">
            {Array.from({ length: MAX_RATING }, (_, i) =>
              i < rating ? <StarFilled key={i} /> : <StarOutlined key={i} />,
            )}
          </span>
          <span className="ml-2 text-gray-600 text-sm">{reviews} reviews</span>
        </div>
      </div>
    </div>
  );
};
