import { useState } from 'react';
import { supabase } from './supabase';

export default function App() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function register(e) {
    e.preventDefault();

    if (!supabase) {
  setMessage('Connection error. Please contact the administrator.');
  return;
    }
    
    setLoading(true);
    setMessage('');

    const now = new Date();

    const { error } = await supabase.from('attendance').insert({
      Full_name: name.trim(),
      Phone_number: phone.trim(),
      Date: now.toLocaleDateString('en-CA'),
      Time: now.toTimeString().slice(0, 8)
    });

    setLoading(false);

    if (error) {
      setMessage('Registration failed. Please try again.');
    } else {
      setMessage('Registration successful! Thank you for volunteering.');
      setName('');
      setPhone('');
    }
  }

  return (
    <main className="page">
      <section className="form-card">
        <h1>KWARI E-MARKET</h1>
        <p className="tagline">TRADE KWARI, CLOTHE THE WORLD</p>

        <h2>Volunteer Registration</h2>
        <p>Register your details to participate in our market outreach.</p>

        <form onSubmit={register}>
          <label>Full Name</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Enter your full name"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            placeholder="Enter your phone number"
            required
          />

          <button disabled={loading}>
            {loading ? 'Submitting...' : 'Register Now'}
          </button>
        </form>

        {message && <p className="message">{message}</p>}
      </section>
    </main>
  );
}
