import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { format } from 'date-fns';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

const moods = [
    { name: 'happy', emoji: '😊', color: '#ffdd59' },
    { name: 'sad', emoji: '😢', color: '#485460' },
    { name: 'excited', emoji: '🤩', color: '#ef5777' },
    { name: 'angry', emoji: '😡', color: '#f53b57' },
    { name: 'calm', emoji: '😌', color: '#0fb9b1' },
    { name: 'loved', emoji: '🥰', color: '#ff5e57' },
];

const playlists = {
    happy: [
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    ],
    sad: [
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    ],
    excited: [
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    ],
    angry: [
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    ],
    calm: [
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
    ],
    loved: [
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    ],
};

const tips = {
    happy: ['Spread the joy! Call a friend.', 'Write down 3 things you are grateful for.', 'Go for a walk and enjoy the sun.'],
    sad: ['It is okay to not be okay.', 'Listen to comforting music.', 'Talk to someone you trust.'],
    excited: ['Channel this energy into a project!', 'Dance it out!', 'Plan a future trip.'],
    angry: ['Take deep breaths.', 'Write a letter but do not send it.', 'Go for a run.'],
    calm: ['Meditate for 10 minutes.', 'Read a book.', 'Enjoy a cup of tea.'],
    loved: ['Tell them how you feel.', 'Do something nice for yourself.', 'Reflect on this warm feeling.'],
};

const Explore = () => {
    const { user } = useContext(AuthContext);
    const [selectedMood, setSelectedMood] = useState(null);
    const [entryContent, setEntryContent] = useState('');
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null); // ID of entry being edited

    useEffect(() => {
        fetchEntries();
    }, []);

    const fetchEntries = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/entries', {
                headers: { 'x-auth-token': token }
            });
            setEntries(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this entry?')) return;
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:5000/api/entries/${id}`, {
                headers: { 'x-auth-token': token }
            });
            setEntries(entries.filter(e => e._id !== id));
            alert('Entry deleted!');
        } catch (err) {
            console.error(err);
            if (err.response?.status === 404) {
                alert('Error: Entry not found. Refreshing page...');
                window.location.reload();
            } else {
                alert('Failed to delete entry.');
            }
        }
    };

    const handleEdit = (entry) => {
        setEditingId(entry._id);
        setSelectedMood(entry.mood);
        setEntryContent(entry.content);
        window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll up to form
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setSelectedMood(null);
        setEntryContent('');
    };

    const handleSaveEntry = async () => {
        if (!selectedMood || !entryContent) return alert('Please select a mood and write something!');

        const now = new Date();
        const entryData = {
            mood: selectedMood,
            content: entryContent,
            date: format(now, 'yyyy-MM-dd'),
            time: format(now, 'HH:mm'),
        };

        try {
            const token = localStorage.getItem('token');
            const config = { headers: { 'x-auth-token': token } };

            if (editingId) {
                // UPDATE existing
                const res = await axios.put(`http://localhost:5000/api/entries/${editingId}`, entryData, config);
                setEntries(entries.map(e => e._id === editingId ? res.data : e));
                alert('Entry updated!');
            } else {
                // CREATE new
                const res = await axios.post('http://localhost:5000/api/entries', entryData, config);
                setEntries([res.data, ...entries]); // Add to top
                alert('Entry saved!');
            }
            // Reset form
            handleCancelEdit();
        } catch (err) {
            console.error(err);
            const msg = err.response?.data?.message || err.response?.data?.error || err.message;

            if (err.response?.status === 404 && editingId) {
                // Automatic recovery: Save as new if original is missing
                try {
                    const token = localStorage.getItem('token');
                    const config = { headers: { 'x-auth-token': token } };
                    const res = await axios.post('http://localhost:5000/api/entries', entryData, config);
                    setEntries(prev => [res.data, ...prev.filter(e => e._id !== editingId)]);
                    alert('Entry updated! (re-created)');
                    handleCancelEdit();
                } catch (createErr) {
                    console.error(createErr);
                    alert('Failed to recover entry. Please manually save.');
                }
            } else {
                alert(`Failed to save entry: ${msg}`);
            }
        }
    };

    // Chart Data Preparation
    const chartData = {
        labels: entries.slice(0, 7).reverse().map(e => e.date),
        datasets: [
            {
                label: 'Mood Level (Happy=5 ... Sad=1)', // Simplified for demo
                data: entries.slice(0, 7).reverse().map(e => {
                    const map = { happy: 5, excited: 5, loved: 5, calm: 4, angry: 2, sad: 1 };
                    return map[e.mood] || 3;
                }),
                borderColor: 'rgb(75, 192, 192)',
                backgroundColor: 'rgba(75, 192, 192, 0.5)',
            },
        ],
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Welcome back, {user?.username}! 🌟</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>

                {/* Left Col: Entry Form */}
                <div style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: '20px', backdropFilter: 'blur(10px)' }}>
                    <h2>{editingId ? 'Edit your thought ✏️' : 'How are you feeling properly right now?'}</h2>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', margin: '1.5rem 0' }}>
                        {moods.map((m) => (
                            <button
                                key={m.name}
                                onClick={() => setSelectedMood(m.name)}
                                style={{
                                    fontSize: '2.5rem',
                                    padding: '0.5rem',
                                    borderRadius: '50%',
                                    background: selectedMood === m.name ? m.color : 'transparent',
                                    border: selectedMood === m.name ? '3px solid white' : 'none',
                                    transition: 'transform 0.2s',
                                    cursor: 'pointer'
                                }}
                                className={selectedMood === m.name ? 'animate-bounce-emoji' : ''}
                            >
                                {m.emoji}
                            </button>
                        ))}
                    </div>

                    <textarea
                        value={entryContent}
                        onChange={(e) => setEntryContent(e.target.value)}
                        placeholder="Dear Digital Diary..."
                        style={{
                            width: '100%',
                            height: '150px',
                            padding: '1rem',
                            borderRadius: '10px',
                            border: 'none',
                            background: 'rgba(255,255,255,0.7)',
                            fontSize: '1rem',
                            fontFamily: 'inherit',
                            color: '#333'
                        }}
                    />
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                            onClick={handleSaveEntry}
                            style={{
                                marginTop: '1rem',
                                padding: '1rem 2rem',
                                background: 'var(--primary-color)',
                                color: 'white',
                                borderRadius: '10px',
                                fontSize: '1.2rem',
                                fontWeight: 'bold',
                                flex: 1,
                                cursor: 'pointer'
                            }}
                        >
                            {editingId ? 'Update Entry 🔄' : 'Save Entry 💾'}
                        </button>
                        {editingId && (
                            <button
                                onClick={handleCancelEdit}
                                style={{
                                    marginTop: '1rem',
                                    padding: '1rem',
                                    background: '#7f8c8d',
                                    color: 'white',
                                    borderRadius: '10px',
                                    fontSize: '1rem',
                                    fontWeight: 'bold',
                                    cursor: 'pointer'
                                }}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </div>

                {/* Right Col: Suggestions & Chart */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                    {selectedMood && (
                        <div style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: '20px' }}>
                            <h3>🎵 Vibes for "{selectedMood}"</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                                {playlists[selectedMood]?.map((url, i) => (
                                    <audio key={i} controls src={url} style={{ width: '100%' }} />
                                ))}
                            </div>

                            <h3 style={{ marginTop: '1.5rem' }}>💡 Tip of the moment</h3>
                            <p style={{ fontSize: '1.1rem', fontStyle: 'italic' }}>
                                "{tips[selectedMood][Math.floor(Math.random() * tips[selectedMood].length)]}"
                            </p>
                        </div>
                    )}

                    <div style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: '20px' }}>
                        <h3>Your Mood Weekly Chart 📉</h3>
                        <Line data={chartData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
                    </div>

                </div>

            </div>

            <div style={{ marginTop: '3rem' }}>
                <h2>Recent Entries</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                    {entries.map(e => (
                        <div key={e._id} style={{ background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '15px', position: 'relative', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                <span style={{ fontSize: '1.8rem' }}>{moods.find(m => m.name === e.mood)?.emoji}</span>
                                <small style={{ opacity: 0.7 }}>{e.date} {e.time}</small>
                            </div>
                            <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem', whiteSpace: 'pre-wrap' }}>{e.content}</p>

                            <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                                <button
                                    onClick={() => handleEdit(e)}
                                    style={{ padding: '5px 10px', background: 'var(--accent-color)', border: 'none', borderRadius: '5px', color: 'white', cursor: 'pointer', flex: 1 }}
                                >
                                    Edit ✏️
                                </button>
                                <button
                                    onClick={() => handleDelete(e._id)}
                                    style={{ padding: '5px 10px', background: '#e74c3c', border: 'none', borderRadius: '5px', color: 'white', cursor: 'pointer', flex: 1 }}
                                >
                                    Delete 🗑️
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Explore;
