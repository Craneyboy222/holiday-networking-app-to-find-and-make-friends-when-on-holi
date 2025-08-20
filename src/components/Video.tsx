import React from 'react';
import PropTypes from 'prop-types';

interface VideoProps {
  src: string;
  controls?: boolean;
  autoPlay?: boolean;
  className?: string;
}

const Video: React.FC<VideoProps> = ({ src, controls = true, autoPlay = false, className }) => {
  return <video src={src} controls={controls} autoPlay={autoPlay} className={className} aria-label="Video player"></video>;
};

Video.propTypes = {
  src: PropTypes.string.isRequired,
  controls: PropTypes.bool,
  autoPlay: PropTypes.bool,
  className: PropTypes.string,
};

export default Video;
