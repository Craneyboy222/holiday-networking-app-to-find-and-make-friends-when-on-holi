import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/solid';
import { usePagination, DOTS } from '../hooks/usePagination';
import classNames from 'classnames';

type PaginationProps = {
  totalCount: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({ totalCount, currentPage, pageSize, onPageChange }) => {
  const paginationRange = usePagination({ totalCount, pageSize, currentPage });
  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => onPageChange(currentPage + 1);
  const onPrevious = () => onPageChange(currentPage - 1);

  return (
    <nav aria-label="Pagination Navigation" className="flex items-center justify-center">
      <ul className="inline-flex items-center -space-x-px">
        <li>
          <button
            onClick={onPrevious}
            disabled={currentPage === 1}
            className={classNames(
              'pagination-btn',
              currentPage === 1 && 'disabled'
            )}
            aria-label="Previous Page"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
        </li>
        {paginationRange.map((pageNumber, index) => {
          if (pageNumber === DOTS) {
            return <li key={index} className="pagination-dots">&#8230;</li>;
          }
          return (
            <li key={index}>
              <button
                onClick={() => onPageChange(pageNumber as number)}
                className={classNames(
                  'pagination-btn',
                  pageNumber === currentPage && 'active'
                )}
                aria-label={`Page ${pageNumber}`}
              >
                {pageNumber}
              </button>
            </li>
          );
        })}
        <li>
          <button
            onClick={onNext}
            disabled={currentPage === paginationRange[paginationRange.length - 1]}
            className={classNames(
              'pagination-btn',
              currentPage === paginationRange[paginationRange.length - 1] && 'disabled'
            )}
            aria-label="Next Page"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;