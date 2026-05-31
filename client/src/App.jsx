import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/feedback');
      const data = await res.json();
      setFeedbacks(data);
    } catch (err) {
      console.log('Error fetching:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !message) return alert('Please fill all fields');

    try {
      const res = await fetch('http://localhost:5000/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, message })
      });
      const data = await res.json();
      setFeedbacks([data, ...feedbacks]);
      setName('');
      setMessage('');
    } catch (err) {
      console.log('Error submitting:', err);
    }
  };

  return (
    <div className="container">
      <h1>Student Feedback Tracker</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
        />
        <button type="submit">Submit Feedback</button>
      </form>

      <h2>All Feedbacks</h2>
      {feedbacks.length === 0 ? (
        <p>No feedbacks yet.</p>
      ) : (
        feedbacks.map((fb) => (
          <div key={fb._id} className="card">
            <h3>{fb.name}</h3>
            <p>{fb.message}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default App;