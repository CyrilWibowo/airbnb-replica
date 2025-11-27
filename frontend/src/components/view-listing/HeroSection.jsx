import { Typography } from '@mui/material';
import styles from '../ViewListing.module.css';

const HeroSection = ({ listing }) => {
  // extract YouTube video ID from URL
  const extractYouTubeVideoId = (url) => {
    if (!url) return null;
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s?]+)/,
      /^([a-zA-Z0-9_-]{11})$/,
    ];
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  };

  const videoId = extractYouTubeVideoId(listing.thumbnail);

  if (videoId) {
    return (
      <div className={styles.heroVideo}>
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          title={listing.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className={styles.heroVideoIframe}
        />
      </div>
    );
  }

  // if no video, show thumbnail image
  const backgroundImage = listing.thumbnail || 'https://yavuzceliker.github.io/sample-images/image-1002.jpg';

  return (
    <div className={styles.heroImage} style={{ backgroundImage: `url(${backgroundImage})` }}>
      <Typography variant="h3" className={styles.heroTitle}>
        {listing.title}
      </Typography>
    </div>
  );
};

export default HeroSection;
