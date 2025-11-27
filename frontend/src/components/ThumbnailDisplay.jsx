import { useState } from 'react';
import styles from './ThumbnailDisplay.module.css';

const ThumbnailDisplay = ({ thumbnail, className = '' }) => {
  const [imageError, setImageError] = useState(false);

  const extractYouTubeVideoId = (url) => {
    if (!url) return null;

    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s?]+)/,
      /^([a-zA-Z0-9_-]{11})$/
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  };

  const videoId = extractYouTubeVideoId(thumbnail);

  if (videoId && !imageError) {
    return (
      <div className={`${styles.videoContainer} ${className}`}>
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          title="Listing video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className={styles.videoIframe}
        />
      </div>
    );
  }

  return (
    <img
      src={thumbnail || 'https://yavuzceliker.github.io/sample-images/image-1002.jpg'}
      alt="Listing thumbnail"
      className={className}
      onError={() => setImageError(true)}
    />
  );
};

export default ThumbnailDisplay;