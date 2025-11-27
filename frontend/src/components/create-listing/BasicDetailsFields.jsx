import styles from '../CreateListing.module.css';

const BasicDetailFields = ({ form, updateField }) => {
  return (
    <>
      <div className={styles.field}>
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          name="title"
          value={form.title}
          onChange={(e) => updateField('title', e.target.value)}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="address">Address</label>
        <input
          type="text"
          id="address"
          name="address"
          value={form.address}
          onChange={(e) => updateField('address', e.target.value)}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="price">Price per night</label>
        <input
          type="text"
          id="price"
          name="price"
          value={form.price}
          onChange={(e) => updateField('price', e.target.value)}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="propertyType">Property Type</label>
        <input
          type="text"
          id="propertyType"
          name="propertyType"
          onChange={(e) => updateField('propertyType', e.target.value)}
          value={form.propertyType}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="bathrooms">Number of Bathrooms</label>
        <input
          type="text"
          id="bathrooms"
          name="bathrooms"
          onChange={(e) => updateField('bathrooms', e.target.value)}
          value={form.bathrooms}
        />
      </div>
    </>
  );
};

export default BasicDetailFields;
