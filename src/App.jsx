import React, { useEffect, useState } from 'react';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import SearchBar from './components/SearchBar';
import { getContacts, createContact, updateContact, deleteContact } from './services/api';

function App() {
  const [contacts, setContacts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({ name: '', phone: '' });
  const [editingId, setEditingId] = useState(null);
  const [feedback, setFeedback] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const response = await getContacts();
      setContacts(response.data);
    } catch (error) {
      setFeedback({
        type: 'error',
        message: 'Unable to load contacts right now.'
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  useEffect(() => {
    if (!feedback.message) return;
    const timer = window.setTimeout(() => setFeedback({ type: '', message: '' }), 3000);
    return () => window.clearTimeout(timer);
  }, [feedback.message]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({ name: '', phone: '' });
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedPhone = formData.phone.trim();

    if (!trimmedName || !trimmedPhone) {
      setFeedback({ type: 'error', message: 'Name and phone number are required.' });
      return;
    }

    try {
      if (editingId) {
        await updateContact(editingId, { name: trimmedName, phone: trimmedPhone });
        setFeedback({ type: 'success', message: 'Contact updated successfully.' });
      } else {
        await createContact({ name: trimmedName, phone: trimmedPhone });
        setFeedback({ type: 'success', message: 'Contact added successfully.' });
      }

      resetForm();
      await fetchContacts();
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error.response?.data?.message || 'Something went wrong. Please try again.'
      });
    }
  };

  const handleEdit = (contact) => {
    setFormData({ name: contact.name, phone: contact.phone });
    setEditingId(contact._id);
    setFeedback({ type: '', message: '' });
  };

  const handleDelete = async (contactId) => {
    const confirmed = window.confirm('Are you sure you want to delete this contact?');
    if (!confirmed) return;

    try {
      await deleteContact(contactId);
      await fetchContacts();
      if (editingId === contactId) {
        resetForm();
      }
      setFeedback({ type: 'success', message: 'Contact deleted successfully.' });
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error.response?.data?.message || 'Unable to delete contact.'
      });
    }
  };

  const filteredContacts = contacts.filter((contact) => {
    const searchValue = searchTerm.toLowerCase();
    return (
      contact.name.toLowerCase().includes(searchValue) ||
      contact.phone.toLowerCase().includes(searchValue)
    );
  });

  return (
    <div className="app-shell">
      <div className="app-card">
        <header className="app-header">
          <div>
            <p className="eyebrow">Simple and modern</p>
            <h1>Contact Book</h1>
          </div>
        </header>

        <ContactForm
          formData={formData}
          editingId={editingId}
          onChange={handleInputChange}
          onSubmit={handleSubmit}
        />

        {feedback.message ? (
          <div className={`feedback ${feedback.type}`}>{feedback.message}</div>
        ) : null}

        <SearchBar value={searchTerm} onChange={setSearchTerm} />

        <ContactList
          contacts={filteredContacts}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default App;
