import { useState } from 'react';
import { Heart, DollarSign, TrendingUp } from 'lucide-react';
import './Donate.css';

function Donate() {
    const [amount, setAmount] = useState('');
    const [customAmount, setCustomAmount] = useState('');
    const [cause, setCause] = useState('general');
    const [message, setMessage] = useState('');

    const presetAmounts = [10, 25, 50, 100, 250, 500];

    const causes = [
        { value: 'general', label: 'General Fund' },
        { value: 'renovation', label: 'Mosque Renovation' },
        { value: 'education', label: 'Educational Programs' },
        { value: 'charity', label: 'Charity & Welfare' },
        { value: 'ramadan', label: 'Ramadan Programs' },
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        const donationAmount = amount === 'custom' ? customAmount : amount;

        if (!donationAmount || parseFloat(donationAmount) <= 0) {
            alert('Please enter a valid donation amount');
            return;
        }

        // In production, this would integrate with a payment gateway
        alert(`Thank you for your donation of $${donationAmount}!`);

        // Reset form
        setAmount('');
        setCustomAmount('');
        setCause('general');
        setMessage('');
    };

    return (
        <div className="donate-page">
            <div className="container">
                <div className="donate-header">
                    <Heart size={48} className="donate-icon" />
                    <h1>Make a Donation</h1>
                    <p>Support your mosque and community programs</p>
                </div>

                <div className="donate-grid">
                    {/* Donation Form */}
                    <div className="donate-form-card card">
                        <h2>Choose Amount</h2>

                        <div className="amount-grid">
                            {presetAmounts.map((preset) => (
                                <button
                                    key={preset}
                                    type="button"
                                    onClick={() => setAmount(preset.toString())}
                                    className={`amount-btn ${amount === preset.toString() ? 'active' : ''}`}
                                >
                                    ${preset}
                                </button>
                            ))}
                            <button
                                type="button"
                                onClick={() => setAmount('custom')}
                                className={`amount-btn ${amount === 'custom' ? 'active' : ''}`}
                            >
                                Custom
                            </button>
                        </div>

                        {amount === 'custom' && (
                            <div className="custom-amount-input">
                                <span className="currency-symbol">$</span>
                                <input
                                    type="number"
                                    placeholder="Enter amount"
                                    value={customAmount}
                                    onChange={(e) => setCustomAmount(e.target.value)}
                                    className="input"
                                    min="1"
                                />
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="cause">Donation For</label>
                                <select
                                    id="cause"
                                    value={cause}
                                    onChange={(e) => setCause(e.target.value)}
                                    className="input"
                                >
                                    {causes.map((c) => (
                                        <option key={c.value} value={c.value}>
                                            {c.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message (Optional)</label>
                                <textarea
                                    id="message"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    className="input"
                                    rows="4"
                                    placeholder="Leave a message..."
                                />
                            </div>

                            <button type="submit" className="btn btn-accent btn-lg" style={{ width: '100%' }}>
                                <Heart size={20} />
                                Donate {amount && amount !== 'custom' ? `$${amount}` : customAmount ? `$${customAmount}` : ''}
                            </button>
                        </form>

                        <p className="donation-note">
                            Your donation is tax-deductible. You will receive a receipt via email.
                        </p>
                    </div>

                    {/* Impact Stats */}
                    <div className="impact-section">
                        <div className="impact-card card">
                            <div className="impact-icon">
                                <DollarSign size={32} />
                            </div>
                            <h3>$125,430</h3>
                            <p>Raised This Year</p>
                        </div>

                        <div className="impact-card card">
                            <div className="impact-icon">
                                <Heart size={32} />
                            </div>
                            <h3>1,245</h3>
                            <p>Generous Donors</p>
                        </div>

                        <div className="impact-card card">
                            <div className="impact-icon">
                                <TrendingUp size={32} />
                            </div>
                            <h3>15</h3>
                            <p>Active Programs</p>
                        </div>

                        <div className="info-card card">
                            <h3>Your Impact</h3>
                            <ul className="impact-list">
                                <li>$10 - Provides iftar for 2 people</li>
                                <li>$50 - Funds a child's education for a month</li>
                                <li>$100 - Supports utility costs for mosque</li>
                                <li>$500 - Helps renovate prayer facilities</li>
                            </ul>
                        </div>

                        <div className="info-card card card-glass">
                            <h3>Why Donate?</h3>
                            <p>
                                Your contributions help maintain the mosque, support educational programs,
                                provide for those in need, and strengthen our community bonds. Every
                                donation, no matter the size, makes a difference.
                            </p>
                            <p className="mt-md">
                                <em>"The example of those who spend their wealth in the way of Allah is like
                                    a seed of grain that sprouts seven ears; in every ear there are a hundred
                                    grains." - Quran 2:261</em>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Donate;
