import React from 'react';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';

interface ReviewProps {
  reviewerName: string;
  reviewText: string;
  rating: number;
}

const Review: React.FC<ReviewProps> = ({ reviewerName, reviewText, rating }) => {
  return (
    <div className='p-4 mb-4 bg-white rounded shadow-md'>
      <div className='flex items-center mb-2'>
        <span className='font-bold'>{reviewerName}</span>
        <div className='flex ml-2'>
          {[...Array(5)].map((_, i) =>
            i < rating ? (
              <AiFillStar key={i} className='text-yellow-500' aria-hidden='true' />
            ) : (
              <AiOutlineStar key={i} aria-hidden='true' />
            )
          )}
        </div>
      </div>
      <p>{reviewText}</p>
    </div>
  );
};

export default Review;
