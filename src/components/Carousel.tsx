import React from 'react';
import { Carousel as ResponsiveCarousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';

interface CarouselProps {
  images: string[];
}

export const Carousel: React.FC<CarouselProps> = ({ images }) => {
  return (
    <ResponsiveCarousel aria-label="Image Carousel">
      {images.map((image, index) => (
        <div key={index} aria-label={`Slide ${index + 1}`}>
          <img src={image} alt={`Carousel slide ${index + 1}`} />
        </div>
      ))}
    </ResponsiveCarousel>
  );
};