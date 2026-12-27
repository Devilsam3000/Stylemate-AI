import React, { useEffect, useState } from 'react';

const DJANGO = 'http://localhost:8000/api';
const AI = 'http://localhost:8001';
const starterItems = [
  { id: 1, name: 'Brown jacket', category: 'Outerwear', color: 'Brown' },
  { id: 2, name: 'White T-shirt', category: 'Top', color: 'White' },
  { id: 3, name: 'Black trousers', category: 'Bottom', color: 'Black' },
  { id: 4, name: 'White sneakers', category: 'Footwear', color: 'White' },
];

export default function App() {
  const [page, setPage] = useState('Home');
  const [wardrobe, setWardrobe] = useState(starterItems);
  const [occasion, setOccasion] = useState('Casual');
  const [style, setStyle] = useState('Modern');
  const [season, setSeason] = useState('Winter');
  const [recommendation, setRecommendation] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    fetch(`${DJANGO}/wardrobe/`).then(r => r.ok ? r.json() : Promise.reject())
      .then(data => setWardrobe(data)).catch(() => {});
  }, []);

  async function generateOutfit() {
    setBusy(true); setNotice('');
    try {
      const response = await fetch(`${AI}/recommend`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ occasion, style, season, colors: ['Black', 'Beige', 'White'] })
      });
      if (!response.ok) throw new Error('Recommendation service unavailable');
      setRecommendation(await response.json());
    } catch (e) { setNotice('Start the FastAPI service to generate a recommendation.'); }
    finally { setBusy(false); }
  }

  async function addSampleItem() {
    const item = { name: 'Beige hoodie', category: 'Top', color: 'Beige' };
    try {
      const r = await fetch(`${DJANGO}/wardrobe/`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(item) });
      if (!r.ok) throw new Error();
      const saved = await r.json();
      setWardrobe(old => [...old, saved]);
    } catch { setWardrobe(old => [...old, { ...item, id: Date.now() }]); setNotice('Demo item added locally. Start Django to save it to the database.'); }
  }

  const nav = ['Home', 'Outfit Generator', 'My Wardrobe', 'Outfit Planner'];
  return <div className="shell">
    <aside className="sidebar"><div className="brand">♧ <span>StyleMate AI</span></div><nav>{nav.map(n => <button className={page === n ? 'active' : ''} key={n} onClick={() => setPage(n)}>{({Home:'⌂','Outfit Generator':'✧','My Wardrobe':'♧','Outfit Planner':'▦'})[n]}　{n}</button>)}</nav><div className="profile"><b>SE</b><span>Style Enthusiast<small>Personal stylist</small></span></div></aside>
    <main className="main"><header><span>YOUR PERSONAL FASHION SPACE</span><div className="avatar">S</div></header>
      {page === 'Home' && <><section className="hero"><div><p className="eyebrow">STYLE, SIMPLIFIED</p><h1>Your Personal<br/>AI Fashion Stylist</h1><p>Discover looks, organize your wardrobe and plan what to wear.</p><button className="primary" onClick={() => setPage('Outfit Generator')}>Generate an outfit ↗</button></div><div className="hero-art"><span>✦</span><strong>Wear<br/>your<br/>confidence.</strong></div></section><section className="tiles">{[['✧','AI Outfit Generator','Create a look for any occasion'],['♧','Digital Wardrobe','Keep your pieces organized'],['▦','Daily Outfit Planner','Plan looks ahead']].map(([i,t,d])=><button key={t} onClick={() => setPage(t === 'Digital Wardrobe' ? 'My Wardrobe' : t === 'Daily Outfit Planner' ? 'Outfit Planner' : 'Outfit Generator')}><b>{i}</b><strong>{t}</strong><small>{d}</small></button>)}</section></>}
      {page === 'Outfit Generator' && <section className="content"><p className="eyebrow">A LOOK MADE AROUND YOU</p><h1>AI Outfit Generator</h1><p>Choose your preferences and create a styling suggestion.</p><div className="generator"><div className="form"><label>Occasion<select value={occasion} onChange={e=>setOccasion(e.target.value)}><option>Casual</option><option>Work</option><option>Party</option><option>Formal</option></select></label><label>Style<select value={style} onChange={e=>setStyle(e.target.value)}><option>Modern</option><option>Minimal</option><option>Streetwear</option><option>Classic</option></select></label><label>Season<select value={season} onChange={e=>setSeason(e.target.value)}><option>Winter</option><option>Summer</option><option>Monsoon</option><option>Spring</option></select></label><button className="primary" disabled={busy} onClick={generateOutfit}>{busy ? 'Creating…' : '✧ Generate outfit'}</button></div><div className="result"><span className="eyebrow">YOUR STYLE SUGGESTION</span>{recommendation ? <><h2>{recommendation.title}</h2><p>{recommendation.description}</p><ul>{recommendation.items?.map(x=><li key={x}>{x}</li>)}</ul></> : <><div className="look">✦</div><h2>Your next great look</h2><p>Your generated outfit will appear here.</p></>}</div></div>{notice && <p className="notice">{notice}</p>}</section>}
      {page === 'My Wardrobe' && <section className="content"><div className="heading-row"><div><p className="eyebrow">YOUR DIGITAL CLOSET</p><h1>My Wardrobe</h1><p>Keep track of the pieces you love.</p></div><button className="secondary" onClick={addSampleItem}>＋ Add sample item</button></div><div className="wardrobe">{wardrobe.map((item,i)=><article className="item" key={item.id ?? i}><div className="item-art">{item.category === 'Footwear' ? '👟' : item.category === 'Bottom' ? '👖' : item.color === 'Brown' ? '🧥' : '👕'}</div><b>{item.name}</b><small>{item.category} · {item.color}</small></article>)}</div>{notice && <p className="notice">{notice}</p>}</section>}
      {page === 'Outfit Planner' && <section className="content"><p className="eyebrow">PLAN AHEAD</p><h1>Outfit Planner</h1><p>A simple weekly planning space for your looks.</p><div className="week">{['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map((day,i)=><article key={day}><small>{day}</small><div>{['Comfortable casual','Smart minimal','Everyday layers','Classic neutral','Work-ready','Weekend relaxed','Your choice'][i]}</div><span>{['T-shirt + denim','Shirt + trousers','Jacket + tee','Neutral layers','Smart casual','Hoodie + jeans','Plan a new look'][i]}</span></article>)}</div></section>}
      <footer>StyleMate AI <span>Personal style, thoughtfully organized.</span></footer>
    </main>
  </div>;
}
