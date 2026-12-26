import { useState, useEffect } from 'react';

const categories = ['', 'wisdom', 'life', 'love', 'humor', 'success', 'courage', 'happiness'];

function Quotes() {
  const [quote, setQuote] = useState(null);
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('loading');
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');

    let url = '/api/quoteoftheday';
    if (requestId > 0 || category) {
      url = '/api/randomquotes';
      if (category) url += '?categories=' + category;
    }

    fetch(url, { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error('Network error');
        return res.json();
      })
      .then(data => {
        setQuote(data[0]);
        setStatus('done');
      })
      .catch(err => {
        if (err.name === 'AbortError') return;
        setStatus('error');
      });

    return () => controller.abort();
  }, [category, requestId]);

  return (
    <div>
      <h2>Quotes</h2>
      <select value={category} onChange={e => { setCategory(e.target.value); setRequestId(r => r + 1); }}>
        {categories.map(c => (
          <option key={c} value={c}>{c || 'any'}</option>
        ))}
      </select>
      <button onClick={() => { setCategory(''); setRequestId(r => r + 1); }}>
        Random quote
      </button>

      {status === 'loading' && <p>Loading...</p>}
      {status === 'error' && <p>Error</p>}
      {status === 'done' && quote && (
        <blockquote>
          {quote.quote} — {quote.author}
        </blockquote>
      )}
    </div>
  );
}

export default Quotes;