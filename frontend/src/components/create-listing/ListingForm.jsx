import BasicDetailsFields from './BasicDetailsFields';
import BedroomsSection from './BedroomsSection';
import ThumbnailField from './ThumbnailField';
import AmenitiesField from './AmenitiesField';
import JSONUploadSection from './JSONUploadSection';
import ImagesSection from './ImagesSection';
import styles from '../CreateListing.module.css';

const ListingForm = ({ form, setForm, onSubmit, showJsonUpload = false, showImages = false, isEditing = false }) => {
  const updateField = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const updateBedrooms = (bedrooms) => setForm((prev) => ({ ...prev, bedrooms: bedrooms || [] }));

  const updateImages = (images) => setForm((prev) => ({ ...prev, images: images || [] }));

  const handleImageChange = (index, value) => {
    const updated = [...form.images];
    updated[index] = value;
    updateImages(updated);
  };

  const addImage = () => updateImages([...(form.images || []), '']);
  const removeImage = (index) => updateImages((form.images || []).filter((_, i) => i !== index));

  return (
    <form onSubmit={onSubmit} className={styles.form}>
      {showJsonUpload && <JSONUploadSection setForm={setForm} />}

      <BasicDetailsFields form={form} updateField={updateField} />
      <BedroomsSection bedrooms={form.bedrooms} updateBedrooms={updateBedrooms} />
      <ThumbnailField form={form} onChange={updateField} />
      <AmenitiesField form={form} onChange={updateField} />

      {showImages && (
        <ImagesSection images={form.images} onChange={handleImageChange} onAdd={addImage} onRemove={removeImage} />
      )}

      <button type="submit" className={styles.button}>
        {isEditing ? 'Save Changes' : 'Create Listing'}
      </button>
    </form>
  );
};

export default ListingForm;
