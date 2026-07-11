import React from 'react';

function ContactForm({ formData, editingId, onChange, onSubmit }) {
  return (
    <section className="form-card">
      <form onSubmit={onSubmit}>
        <div className="input-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            value={formData.name}
            onChange={onChange}
            placeholder="Enter full name"
          />
        </div>

        <div className="input-group">
          <label htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={onChange}
            placeholder="Enter phone number"
          />
        </div>

        <button type="submit" className="primary-btn">
          {editingId ? 'Update Contact' : 'Add Contact'}
        </button>
      </form>
    </section>
  );
}

export default ContactForm;
