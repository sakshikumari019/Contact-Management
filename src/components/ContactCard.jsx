import React from 'react';

function ContactCard({ contact, onEdit, onDelete }) {
  return (
    <article className="contact-card">
      <div className="contact-info">
        <h3>{contact.name}</h3>
        <p>{contact.phone}</p>
      </div>

      <div className="actions">
        <button type="button" className="icon-btn edit-btn" onClick={() => onEdit(contact)}>
          ✏️ Edit
        </button>
        <button type="button" className="icon-btn delete-btn" onClick={() => onDelete(contact._id)}>
          🗑️ Delete
        </button>
      </div>
    </article>
  );
}

export default ContactCard;
