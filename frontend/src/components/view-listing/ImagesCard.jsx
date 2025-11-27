import { Card, CardContent, Typography, Divider, ImageList, ImageListItem } from '@mui/material';
import styles from '../ViewListing.module.css';
import { isYouTubeUrl } from '../../utils';

const ImagesCard = ({ images }) => {
  if (!images || images.length === 0) return null;

  return (
    <Card className={styles.card}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Property Images
        </Typography>

        <Divider className={styles.divider} />

        <ImageList className={styles.imageGallery} cols={2} rowHeight={200} gap={8}>
          {images
            .filter((img) => !isYouTubeUrl(img))
            .map((image, index) => (
              <ImageListItem key={index}>
                <img src={image} alt={`Property ${index + 1}`} loading="lazy" className={styles.imageItem} />
              </ImageListItem>
            ))}
        </ImageList>
      </CardContent>
    </Card>
  );
};

export default ImagesCard;
