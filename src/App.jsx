
import { useState } from 'react';
import { supabase } from './supabase';

export default function App() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  async function register(e) {
    e.preventDefault();
    setMessage('');
    setSuccess(false);

    if (!supabase) {
      setMessage('Connection unavailable. Please try again later.');
      return;
    }

    if (!name.trim() || !phone.trim()) {
      setMessage('Please complete both fields.');
      return;
    }

    setLoading(true);

    try {
      const now = new Date();

      const { error } = await supabase
        .from('attendance')
        .insert({
          Full_name: name.trim(),
          Phone_number: phone.trim(),
          Date: now.toLocaleDateString('en-CA'),
          Time: now.toTimeString().slice(0, 8)
        });

      if (error) throw error;

      setSuccess(true);
      setMessage('Attendance recorded successfully. Thank you!');
      setName('');
      setPhone('');
    } catch (error) {
      console.error('Attendance error:', error);
      setMessage('Unable to record attendance. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <section className="card">
        <div className="brand-mark">✓</div>

        <h1>KWARI E-MARKET</h1>
        <p className="tagline">TRADE KWARI, CLOTHE THE WORLD</p>

        <div className="divider"></div>

        <h2>Volunteer Attendance</h2>
        <p className="description">
          Welcome! Please enter your details below
          to record your attendance.
        </p>

        <form onSubmit={register}>
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={e => setName(e.target.value)}
            autoComplete="name"
            required
          />

          <label htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            type="tel"
            placeholder="Enter your phone number"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            autoComplete="tel"
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Attendance'}
          </button>
        </form>

        {message && (
          <div className={`message ${success ? 'success' : 'error'}`}>
            {message}
          </div>
        )}

        <p className="footer">
          Kwari E-Market Volunteer Registration
        </p>
      </section>
    </main>
  );
}
