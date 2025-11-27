import styles from '../CreateListing.module.css';

const BedroomsSection = ({ bedrooms, updateBedrooms }) => {
  const handleBedroomChange = (index, field, value) => {
    const updated = [...bedrooms];
    updated[index][field] = value;
    updateBedrooms(updated);
  };

  const addBedroom = () => updateBedrooms([...bedrooms, { beds: '', type: '' }]);

  const removeBedroom = (index) => updateBedrooms(bedrooms.filter((_, i) => i !== index));

  return (
    <div className={styles.field}>
      <label>Bedrooms</label>
      {bedrooms.map((b, i) => (
        <div key={i} className={styles.bedroomRow}>
          <input
            type="text"
            placeholder="Beds"
            value={b.beds}
            onChange={(e) => handleBedroomChange(i, 'beds', e.target.value)}
            className={styles.bedroomInput}
          />
          <input
            type="text"
            placeholder="Type"
            value={b.type}
            onChange={(e) => handleBedroomChange(i, 'type', e.target.value)}
            className={styles.bedroomInput}
          />

          {bedrooms.length > 1 && (
            <button type="button" onClick={() => removeBedroom(i)} className={styles.removeButton}>
              Remove
            </button>
          )}
        </div>
      ))}

      <button type="button" onClick={addBedroom} className={styles.addButton}>
        Add Bedroom
      </button>
    </div>
  );
};

export default BedroomsSection;
