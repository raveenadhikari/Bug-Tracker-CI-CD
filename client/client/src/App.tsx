import { useEffect, useState } from 'react';
import axios from 'axios';

type Bug = {
  id: number;
  title: string;
  description: string;
  status: 'open' | 'closed' | 'in progress';
};

function App() {
  const [bugs, setBugs] = useState<Bug[]>([]);
  const [title, setTitle] = useState('');

  useEffect(() => {
    axios.get<Bug[]>('http://localhost:5000/bugs').then(res => setBugs(res.data));
  }, []);

  const submitBug = async () => {
    if (!title.trim()) return;

    const newBug = { title, description: 'Placeholder bug' };
    const res = await axios.post<Bug>('http://localhost:5000/bugs', newBug);
    setBugs(prev => [...prev, res.data]);
    setTitle('');
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Bug Tracker</h1>
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Bug title"
        style={{ marginRight: '1rem' }}
      />
      <button onClick={submitBug}>Submit Bug</button>

      <ul>
        {bugs.map(bug => (
          <li key={bug.id}>
            {bug.title} - <strong>{bug.status}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
