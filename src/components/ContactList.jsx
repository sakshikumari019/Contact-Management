import React from 'react';
import ContactCard from './ContactCard';

function ContactList({ contacts, loading, onEdit, onDelete }) {
  if (loading) {
    return <section className="list-card">Loading contacts...</section>;
  }

  if (!contacts.length) {
    return (
      <section className="list-card empty-state">
        No contacts found. Add your first contact above.
      </section>
    );
  }

  return (
    <section className="list-card">
      <div className="contact-list">
        {contacts.map((contact) => (
          <ContactCard key={contact._id} contact={contact} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>
    </section>
  );
}

export default ContactList;
