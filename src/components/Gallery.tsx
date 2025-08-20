import React from 'react';
import { ImageList, ImageListItem } from '@mui/material';

interface GalleryProps {
  images: { url: string; title: string; }[];
}

export const Gallery: React.FC<GalleryProps> = ({ images }) => {
  return (
    <ImageList rowHeight={160} cols={3} aria-label="Image Gallery">
      {images.map((image, index) => (
        <ImageListItem key={index} cols={1} aria-label={`Gallery Image ${index + 1}`}>
          <img src={image.url} alt={image.title} loading="lazy" />
        </ImageListItem>
      ))}
    </ImageList>
  );
};