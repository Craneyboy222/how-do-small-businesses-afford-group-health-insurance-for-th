import React from 'react';
import PropTypes from 'prop-types';

interface VideoProps {
  src: string;
  className?: string;
  controls?: boolean;
}

const Video: React.FC<VideoProps> = ({ src, className = '', controls = true }) => (
  <video src={src} className={`w-full ${className}`} controls={controls} />
);

Video.propTypes = {
  src: PropTypes.string.isRequired,
  className: PropTypes.string,
  controls: PropTypes.bool,
};

export default Video;
