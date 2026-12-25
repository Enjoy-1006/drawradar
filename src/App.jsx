import { useEffect, useMemo, useState } from 'react';
import { CATEGORIES, GIVEAWAYS, REAL_GIVEAWAYS, DATA_UPDATED_AT } from './data.js';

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
    footer: 'DrawRadar is a hackathon project for AWS Amplify Your Ideas (Daily Life Enhancement). Live campaigns link to their original posts; entries labeled SAMPLE are demo data. Always check the original post for official rules. DrawRadar never auto-enters on your behalf.',
    lang: '中文', live: 'Live campaigns', sampleOnly: 'Sample data', allData: 'Live + Sample', clear: 'Clear filters', tba: 'Draw date TBA', source: 'Source', updated: `Live data updated ${DATA_UPDATED_AT} · always check the original post for official rules`, howTitle: 'How DrawRadar works', steps: ['We collect free giveaways from public posts every day', 'You confirm the ones you like — nothing is auto-entered', 'One tap opens the original post to enter in ~30 seconds', 'Countdowns and status tracking keep you from missing the draw'],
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
    footer: 'DrawRadar 为 AWS Amplify Your Ideas 黑客松作品（Daily Life Enhancement 类别）。真实活动均链接原帖，标注示例的为演示数据。参与前请以原帖规则为准；DrawRadar 不会替你自动报名。',
    lang: 'EN', live: '真实活动', sampleOnly: '示例数据', allData: '真实+示例', clear: '清除筛选', tba: '开奖日期待公布', source: '来源', updated: `真实数据更新于 ${DATA_UPDATED_AT} · 参与前请以原帖规则为准`, howTitle: 'DrawRadar 怎么用', steps: ['每天从公开帖子搜集免费抽奖活动', '你确认感兴趣的活动，绝不自动报名', '一键打开原帖，30秒完成参与', '倒计时与状态管理，开奖不再错过'],
  },
};

function useNow(step = 30000) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), step); return () => clearInterval(id); }, [step]);
  return now;
}

function countdown(iso, now, lang) {
  if (!iso) return lang === 'zh' ? '开奖待公布' : 'Draw TBA';
  const ms = new Date(iso) - now;
  if (ms <= 0) return lang === 'zh' ? '已开奖' : 'Drawn';
  const m = Math.floor(ms / 60000), h = Math.floor(m / 60), d = Math.floor(h / 24);
  if (d >= 1) return lang === 'zh' ? `${d}天${h % 24}小时后开奖` : `Draws in ${d}d ${h % 24}h`;
  if (h >= 1) return lang === 'zh' ? `${h}小时${m % 60}分后开奖` : `Draws in ${h}h ${m % 60}m`;
  return lang === 'zh' ? `${m}分钟后开奖` : `Draws in ${m}m`;
}

const loc = (g, field, lang) => (lang === 'zh' && g[field + 'Zh'] ? g[field + 'Zh'] : g[field]);
const valueNum = (v) => parseInt(String(v).replace(/[^0-9]/g, ''), 10) || 0;

export default function App() {
  const [lang, setLang] = useState('en');
  const t = STR[lang];
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('draw');
  const [view, setView] = useState('all');
  const [source, setSource] = useState('live');
  const [detail, setDetail] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [status, setStatus] = useState(() => {
    try { return JSON.parse(localStorage.getItem('drawradar-status') || '{}'); } catch { return {}; }
  });
  const now = useNow();

  useEffect(() => { localStorage.setItem('drawradar-status', JSON.stringify(status)); }, [status]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setDetail(null); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = detail ? 'hidden' : '';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [detail]);
  const setSt = (id, s) => setStatus((p) => ({ ...p, [id]: s }));

  const list = useMemo(() => {
    let items = GIVEAWAYS.filter((g) =>
      (source === 'all' || (source === 'live' ? !g.sample : g.sample)) &&
      (cat === 'all' || g.category === cat) &&
      (view === 'all' || (status[g.id] || 'pending') !== 'pending') &&
      (`${g.title} ${g.titleZh || ''} ${g.organizer} ${g.prize} ${g.prizeZh || ''}`.toLowerCase().includes(query.toLowerCase())));
    const drawTime = (g) => (g.drawAt ? new Date(g.drawAt).getTime() : Infinity);
    const ended = (g) => g.drawAt && drawTime(g) <= now;
    const oddsOf = (g) => (g.entries ? g.winners / g.entries : -1);
    const by = {
      draw: (a, b) => drawTime(a) - drawTime(b),
      value: (a, b) => valueNum(b.prizeValue) - valueNum(a.prizeValue),
      odds: (a, b) => oddsOf(b) - oddsOf(a),
    }[sort];
    // Drawn campaigns sink to the bottom in every sort, so the first
    // screen always shows giveaways that can still be entered.
    return [...items].sort((a, b) => (ended(a) - ended(b)) || by(a, b));
  }, [cat, query, sort, view, status, source]);

  const enteredCount = Object.values(status).filter((s) => s === 'entered' || s === 'won').length;
  const liveCount = REAL_GIVEAWAYS.filter((g) => !g.drawAt || new Date(g.drawAt) > now).length;
  const soonCount = REAL_GIVEAWAYS.filter((g) => g.drawAt && new Date(g.drawAt) - now < 48 * 3600e3 && new Date(g.drawAt) > now).length;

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
        <div className="stats">{t.stats(liveCount, enteredCount, soonCount)}</div>
        <input className="search" type="search" aria-label="search" placeholder={t.search} value={query} onChange={(e) => setQuery(e.target.value)} />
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
          <div className="seg" role="tablist" aria-label="data source">
            <button className={source === 'live' ? 'on' : ''} onClick={() => setSource('live')}>{t.live}</button>
            <button className={source === 'sample' ? 'on' : ''} onClick={() => setSource('sample')}>{t.sampleOnly}</button>
            <button className={source === 'all' ? 'on' : ''} onClick={() => setSource('all')}>{t.allData}</button>
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="sort">
            <option value="draw">{t.sortDraw}</option>
            <option value="value">{t.sortValue}</option>
            <option value="odds">{t.sortOdds}</option>
          </select>
        </div>
      </nav>

      <main className="grid">
        {list.length === 0 && (
          <div className="empty">
            <div className="empty-radar" aria-hidden="true" />
            <p>{t.empty}</p>
            <button className="btn" onClick={() => { setCat('all'); setQuery(''); setView('all'); }}>{t.clear}</button>
          </div>
        )}
        {list.map((g) => {
          const st = status[g.id] || 'pending';
          const urgent = g.drawAt && new Date(g.drawAt) - now < 48 * 3600e3 && new Date(g.drawAt) > now;
          const isEnded = g.drawAt && new Date(g.drawAt) <= now;
          return (
            <article key={g.id} className={`card st-${st}${isEnded ? ' ended' : ''}`} onClick={() => setDetail(g)}>
              <div className="card-head">
                <span className="cat-tag">{CATEGORIES.find((c) => c.id === g.category)?.[lang]}</span>
                {g.sample && <span className="sample-tag">{t.sample}</span>}
                <span className={urgent ? 'count urgent' : 'count'}>{countdown(g.drawAt, now, lang)}</span>
              </div>
              <h3>{loc(g, 'title', lang)}</h3>
              <p className="prize">🎁 {loc(g, 'prize', lang)} {g.prizeValue && <strong>{g.prizeValue}</strong>}</p>
              <p className="meta">{g.organizer} · {g.sourceName} · {g.entries ? `${g.entries.toLocaleString()} ${t.entries} · ` : ''}{g.winners} {t.winners}</p>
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

      <section className="how">
        <h2>{t.howTitle}</h2>
        <ol>{t.steps.map((s, i) => <li key={i}><span>{i + 1}</span>{s}</li>)}</ol>
        <p className="updated">{t.updated}</p>
      </section>
      <footer>{t.footer}</footer>

      {detail && (
        <div className="overlay" onClick={() => setDetail(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setDetail(null)}>×</button>
            <span className="cat-tag">{CATEGORIES.find((c) => c.id === detail.category)?.[lang]}</span>
            <h2>{loc(detail, 'title', lang)}</h2>
            <p className="prize">🎁 {loc(detail, 'prize', lang)} {detail.prizeValue && <strong>{detail.prizeValue}</strong>}</p>
            <p><strong>{t.how}:</strong> {lang === 'zh' && detail.howZh ? detail.howZh : detail.howToEnter}</p>
            <p><strong>{t.drawAt}:</strong> {detail.drawAt ? `${new Date(detail.drawAt).toLocaleString(lang === 'zh' ? 'zh-CN' : 'en-US')} · ${countdown(detail.drawAt, now, lang)}` : t.tba}</p>
            <p><strong>{t.source}:</strong> {detail.sourceName} · {detail.organizer}{detail.sample ? ` · ${t.sample}` : ''}</p>
            {detail.entries ? <p><strong>{t.odds}:</strong> {(detail.winners / detail.entries * 100).toFixed(3)}% ({detail.winners}/{detail.entries.toLocaleString()})</p> : <p><strong>{t.winners}:</strong> {detail.winners}</p>}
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
