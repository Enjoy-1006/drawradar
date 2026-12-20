import { useEffect, useMemo, useState } from 'react';
import { CATEGORIES, SAMPLE_GIVEAWAYS } from './data.js';

const STR = {
  en: {
    tagline: 'Never miss a free giveaway again.',
    sub: 'DrawRadar collects free giveaways from across social platforms, sorts them by draw time, and reminds you before winners are announced — so a 30-second repost never slips through the cracks.',
    search: 'Search prizes, organizers, keywords…',
    sortDraw: 'Draw time', sortValue: 'Prize value', sortOdds: 'Best odds',
    entries: 'entries', winners: 'winners', sample: 'SAMPLE',
    enter: 'Open original post', copy: 'Copy link', copied: 'Copied!',
    how: 'How to enter', drawAt: 'Draw', odds: 'Your odds',
    statuses: { pending: 'To confirm', entered: 'Entered', won: 'Won 🎉', lost: 'Didn’t win', dismissed: 'Not interested' },
    myRadar: 'My Radar', all: 'All giveaways',
    empty: 'No giveaways match. Try another category or keyword.',
    stats: (n, e, soon) => `${n} live giveaways · ${e} you entered · ${soon} drawing within 48h`,
    footer: 'DrawRadar is a hackathon project. Sample data shown for demonstration. Always check the original post for official rules. DrawRadar never auto-enters on your behalf.',
    lang: '中文',
  },
  zh: {
    tagline: '再也不错过免费抽奖。',
    sub: 'DrawRadar 汇集各平台免费抽奖，按开奖时间排序，开奖前提醒你——30秒的转发，再也不会错过。',
    search: '搜索奖品、主办方、关键词…',
    sortDraw: '开奖时间', sortValue: '奖品价值', sortOdds: '中奖率',
    entries: '人参与', winners: '个名额', sample: '示例',
    enter: '打开原帖', copy: '复制链接', copied: '已复制!',
    how: '参与方式', drawAt: '开奖', odds: '中奖概率',
    statuses: { pending: '待确认', entered: '已参与', won: '已中奖 🎉', lost: '未中奖', dismissed: '不感兴趣' },
    myRadar: '我的雷达', all: '全部活动',
    empty: '没有匹配的活动，换个分类或关键词试试。',
    stats: (n, e, soon) => `${n} 个进行中 · 你已参与 ${e} 个 · ${soon} 个将在48小时内开奖`,
    footer: 'DrawRadar 为黑客松作品，页面为示例数据。参与前请以原帖规则为准；DrawRadar 不会替你自动报名。',
    lang: 'EN',
  },
};

function useNow(step = 30000) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), step); return () => clearInterval(id); }, [step]);
  return now;
}

function countdown(iso, now, lang) {
  const ms = new Date(iso) - now;
  if (ms <= 0) return lang === 'zh' ? '已开奖' : 'Drawn';
  const m = Math.floor(ms / 60000), h = Math.floor(m / 60), d = Math.floor(h / 24);
  if (d >= 1) return lang === 'zh' ? `${d}天${h % 24}小时后开奖` : `Draws in ${d}d ${h % 24}h`;
  if (h >= 1) return lang === 'zh' ? `${h}小时${m % 60}分后开奖` : `Draws in ${h}h ${m % 60}m`;
  return lang === 'zh' ? `${m}分钟后开奖` : `Draws in ${m}m`;
}

const valueNum = (v) => parseInt(String(v).replace(/[^0-9]/g, ''), 10) || 0;

export default function App() {
  const [lang, setLang] = useState('en');
  const t = STR[lang];
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('draw');
  const [view, setView] = useState('all');
  const [detail, setDetail] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [status, setStatus] = useState(() => {
    try { return JSON.parse(localStorage.getItem('drawradar-status') || '{}'); } catch { return {}; }
  });
  const now = useNow();

  useEffect(() => { localStorage.setItem('drawradar-status', JSON.stringify(status)); }, [status]);
  const setSt = (id, s) => setStatus((p) => ({ ...p, [id]: s }));

  const list = useMemo(() => {
    let items = SAMPLE_GIVEAWAYS.filter((g) =>
      (cat === 'all' || g.category === cat) &&
      (view === 'all' || (status[g.id] || 'pending') !== 'pending') &&
      (`${g.title} ${g.organizer} ${g.prize}`.toLowerCase().includes(query.toLowerCase())));
    const by = {
      draw: (a, b) => new Date(a.drawAt) - new Date(b.drawAt),
      value: (a, b) => valueNum(b.prizeValue) - valueNum(a.prizeValue),
      odds: (a, b) => b.winners / b.entries - a.winners / a.entries,
    }[sort];
    return [...items].sort(by);
  }, [cat, query, sort, view, status]);

  const enteredCount = Object.values(status).filter((s) => s === 'entered' || s === 'won').length;
  const soonCount = SAMPLE_GIVEAWAYS.filter((g) => new Date(g.drawAt) - now < 48 * 3600e3 && new Date(g.drawAt) > now).length;

  const copy = async (g) => {
    try { await navigator.clipboard.writeText(g.sourceUrl); setCopiedId(g.id); setTimeout(() => setCopiedId(null), 1500); } catch {}
  };

  return (
    <div className="page">
      <header className="hero">
        <div className="hero-top">
          <div className="logo"><span className="radar-dot" /> DrawRadar</div>
          <button className="lang-btn" onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}>{t.lang}</button>
        </div>
        <h1>{t.tagline}</h1>
        <p>{t.sub}</p>
        <div className="stats">{t.stats(SAMPLE_GIVEAWAYS.length, enteredCount, soonCount)}</div>
        <input className="search" placeholder={t.search} value={query} onChange={(e) => setQuery(e.target.value)} />
      </header>

      <nav className="toolbar">
        <div className="cats">
          {CATEGORIES.map((c) => (
            <button key={c.id} className={cat === c.id ? 'chip on' : 'chip'} onClick={() => setCat(c.id)}>
              {lang === 'zh' ? c.zh : c.en}
            </button>
          ))}
        </div>
        <div className="toolbar-row">
          <div className="seg">
            <button className={view === 'all' ? 'on' : ''} onClick={() => setView('all')}>{t.all}</button>
            <button className={view === 'mine' ? 'on' : ''} onClick={() => setView('mine')}>{t.myRadar}</button>
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="draw">{t.sortDraw}</option>
            <option value="value">{t.sortValue}</option>
            <option value="odds">{t.sortOdds}</option>
          </select>
        </div>
      </nav>

      <main className="grid">
        {list.length === 0 && <p className="empty">{t.empty}</p>}
        {list.map((g) => {
          const st = status[g.id] || 'pending';
          const urgent = new Date(g.drawAt) - now < 48 * 3600e3;
          return (
            <article key={g.id} className={`card st-${st}`} onClick={() => setDetail(g)}>
              <div className="card-head">
                <span className="cat-tag">{CATEGORIES.find((c) => c.id === g.category)?.[lang]}</span>
                {g.sample && <span className="sample-tag">{t.sample}</span>}
                <span className={urgent ? 'count urgent' : 'count'}>{countdown(g.drawAt, now, lang)}</span>
              </div>
              <h3>{g.title}</h3>
              <p className="prize">🎁 {g.prize} <strong>{g.prizeValue}</strong></p>
              <p className="meta">{g.organizer} · {g.entries.toLocaleString()} {t.entries} · {g.winners} {t.winners}</p>
              <div className="card-actions" onClick={(e) => e.stopPropagation()}>
                <a className="btn primary" href={g.sourceUrl} target="_blank" rel="noreferrer">{t.enter}</a>
                <button className="btn" onClick={() => copy(g)}>{copiedId === g.id ? t.copied : t.copy}</button>
                <select value={st} onChange={(e) => setSt(g.id, e.target.value)} aria-label="status">
                  {Object.entries(t.statuses).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
            </article>
          );
        })}
      </main>

      <footer>{t.footer}</footer>

      {detail && (
        <div className="overlay" onClick={() => setDetail(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setDetail(null)}>×</button>
            <span className="cat-tag">{CATEGORIES.find((c) => c.id === detail.category)?.[lang]}</span>
            <h2>{detail.title}</h2>
            <p className="prize">🎁 {detail.prize} <strong>{detail.prizeValue}</strong></p>
            <p><strong>{t.how}:</strong> {detail.howToEnter}</p>
            <p><strong>{t.drawAt}:</strong> {new Date(detail.drawAt).toLocaleString(lang === 'zh' ? 'zh-CN' : 'en-US')} · {countdown(detail.drawAt, now, lang)}</p>
            <p><strong>{t.odds}:</strong> {(detail.winners / detail.entries * 100).toFixed(3)}% ({detail.winners}/{detail.entries.toLocaleString()})</p>
            <div className="card-actions">
              <a className="btn primary" href={detail.sourceUrl} target="_blank" rel="noreferrer">{t.enter}</a>
              <button className="btn" onClick={() => copy(detail)}>{copiedId === detail.id ? t.copied : t.copy}</button>
              <select value={status[detail.id] || 'pending'} onChange={(e) => setSt(detail.id, e.target.value)}>
                {Object.entries(t.statuses).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
