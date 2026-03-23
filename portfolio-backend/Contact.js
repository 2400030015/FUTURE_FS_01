const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await fetch('http://localhost:5000/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (response.ok) {
      alert('Message sent successfully!');
      setForm({ name: '', email: '', message: '' });
    } else {
      alert('Failed to send message');
    }
  } catch (err) {
    console.error(err);
    alert('Error sending message');
  }
};