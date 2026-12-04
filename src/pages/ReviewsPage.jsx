import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ShopLayout from '../components/ShopLayout';

const IMG_A = '/img/linen-shirt.jpg';
const IMG_B = '/img/denim-jacket.jpg';

const INITIAL_REVIEWS = [
  { id: 1, name: 'Khalid Al-Harbi', initials: 'KA', verified: true, rating: 5, date: '2 days ago', text: 'Super breathable linen and clean stitching. Fits true to size and looks sharp even after washing.', photos: [IMG_A] },
  { id: 2, name: 'Sara Mansour', initials: 'SM', verified: true, rating: 5, date: '5 days ago', text: 'Bought this as a gift and the sand color looks even better in person. Fast delivery too!', photos: [IMG_A, IMG_B] },
  { id: 3, name: 'Omar Tariq', initials: 'OT', verified: true, rating: 4, date: '1 week ago', text: 'Great lightweight shirt for warm weather. Slightly relaxed around the shoulders, very comfortable.', photos: [] },
];

const BREAKDOWN = [
  { stars: 5, pct: 74, bar: 'w-[74%]' },
  { stars: 4, pct: 18, bar: 'w-[18%]' },
  { stars: 3, pct: 5, bar: 'w-[5%]' },
  { stars: 2, pct: 2, bar: 'w-[2%]' },
  { stars: 1, pct: 1, bar: 'w-[1%]' },
];

const FILTERS = [
  { key: 'all', label: 'All Reviews' },
  { key: 'photos', label: 'With Photos' },
  { key: '5', label: '5 Stars' },
  { key: '4', label: '4 Stars' },
];

export default function ReviewsPage() {
  const { id } = useParams();
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [filter, setFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [stars, setStars] = useState(5);
  const [text, setText] = useState('');
  const [attach, setAttach] = useState(false);
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    document.title = 'E-Shop — Reviews';
  }, []);

  useEffect(() => {
    if (!modalOpen && !photo) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
        setPhoto(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen, photo]);

  const list = reviews.filter((r) => {
    if (filter === 'photos') return r.photos.length > 0;
    if (filter === '5') return r.rating === 5;
    if (filter === '4') return r.rating === 4;
    return true;
  });

  const submit = () => {
    const t = text.trim();
    if (!t) return;
    setReviews((prev) => [
      {
        id: Date.now(),
        name: 'Mohammed Al-Otaibi',
        initials: 'MA',
        verified: true,
        rating: stars,
        date: 'Just now',
        text: t,
        photos: attach ? [IMG_A] : [],
      },
      ...prev,
    ]);
    setText('');
    setAttach(false);
    setModalOpen(false);
  };

  return (
    <ShopLayout active="categories">
      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-10 space-y-8">
        <div>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-medium text-on-surface-variant mb-3">
            <Link to="/home" className="hover:text-secondary transition-colors">Home</Link>
            <span className="material-symbols-rounded text-[16px]">chevron_right</span>
            <Link to={`/product/${id ?? 1}`} className="hover:text-secondary transition-colors">Tailored Sand Linen Shirt</Link>
            <span className="material-symbols-rounded text-[16px]">chevron_right</span>
            <span className="text-on-surface font-semibold">Reviews</span>
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-on-surface">Customer Reviews</h1>
              <p className="text-sm text-on-surface-variant mt-1">Tailored Sand Linen Shirt • Verified buyer feedback</p>
            </div>
            <button type="button" onClick={() => setModalOpen(true)} className="h-11 px-5 rounded-xl bg-secondary text-white text-sm font-bold inline-flex items-center gap-2 shadow-sm hover:bg-secondary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary">
              <span className="material-symbols-rounded text-[18px]">rate_review</span>
              <span>Write a Review</span>
            </button>
          </div>
        </div>

        <section className="bg-surface border border-border rounded-2xl p-6 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 text-center md:border-r md:border-border-subtle md:pr-6">
              <div className="text-5xl font-extrabold text-on-surface leading-none">4.8<span className="text-lg font-semibold text-on-surface-variant"> / 5</span></div>
              <div className="flex items-center justify-center gap-1 mt-3 text-amber-500">
                {[1, 2, 3, 4, 5].map((n) => (
                  <span key={n} className="material-symbols-rounded fill-1 text-[22px]">star</span>
                ))}
              </div>
              <p className="text-sm font-medium text-on-surface-variant mt-2">Based on 120 reviews</p>
            </div>

            <div className="md:col-span-8 space-y-2.5">
              {BREAKDOWN.map((b) => (
                <div key={b.stars} className="flex items-center gap-3 text-xs">
                  <span className="w-8 font-bold text-on-surface">{b.stars} ★</span>
                  <div className="flex-1 h-2.5 rounded-full bg-surface-container overflow-hidden"><div className={`h-full bg-secondary rounded-full ${b.bar}`} /></div>
                  <span className="w-10 text-right font-semibold text-on-surface-variant tabular-nums">{b.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="flex flex-wrap items-center gap-2.5">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`h-9 px-4 rounded-full text-xs font-semibold transition-colors ${
                filter === f.key
                  ? 'bg-secondary text-white'
                  : 'bg-surface border border-border text-on-surface-variant hover:border-secondary/50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <section className="space-y-4">
          {list.map((r) => (
            <article key={r.id} className="bg-surface border border-border rounded-2xl p-6 shadow-sm space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 text-secondary text-sm font-extrabold flex items-center justify-center shrink-0">{r.initials}</div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-on-surface">{r.name}</span>
                      {r.verified && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">Verified Purchase</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2.5 mt-0.5">
                      <span className="text-sm font-bold text-amber-700">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                      <span className="text-xs text-on-surface-variant">{r.date}</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-sm text-on-surface leading-relaxed">{r.text}</p>

              {r.photos.length > 0 && (
                <div className="flex items-center gap-3 pt-1">
                  {r.photos.map((p, i) => (
                    <button key={i} type="button" onClick={() => setPhoto(p)} className="w-20 h-20 rounded-xl overflow-hidden border border-border bg-surface-container shrink-0 hover:opacity-90 transition-opacity">
                      <img src={p} alt="Buyer product photo" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </article>
          ))}
        </section>
      </main>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4" onClick={() => setModalOpen(false)}>
          <div className="w-full max-w-md bg-surface rounded-2xl p-6 shadow-xl space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-on-surface">Write a Review</h2>
              <button type="button" onClick={() => setModalOpen(false)} aria-label="Close" className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center">
                <span className="material-symbols-rounded text-[18px]">close</span>
              </button>
            </div>

            <div>
              <span className="block text-xs font-bold text-on-surface-variant mb-2">Your Rating</span>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" aria-label={`${n} star${n > 1 ? 's' : ''}`} onClick={() => setStars(n)} className={n <= stars ? 'text-amber-500' : 'text-border'}>
                    <span className="material-symbols-rounded fill-1 text-3xl">star</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="review-text" className="block text-xs font-bold text-on-surface-variant mb-1.5">Your Comment</label>
              <textarea
                id="review-text"
                rows={3}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Share your experience with the fit, fabric, and quality..."
                className="w-full p-3 rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
              />
            </div>

            <button type="button" onClick={() => setAttach((a) => !a)} className="w-full h-10 rounded-xl border border-dashed border-border bg-surface-dim text-xs font-semibold text-on-surface flex items-center justify-center gap-2 hover:bg-surface-container">
              <span className="material-symbols-rounded text-[18px] text-secondary">add_a_photo</span>
              <span>{attach ? '1 photo attached' : 'Attach Photo (Optional)'}</span>
            </button>

            <button type="button" onClick={submit} className="w-full h-11 rounded-xl bg-secondary text-white text-sm font-bold hover:bg-secondary/90 transition-colors">Submit Review</button>
          </div>
        </div>
      )}

      {photo && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6" onClick={() => setPhoto(null)}>
          <img src={photo} alt="Buyer photo" className="max-w-full max-h-[82vh] rounded-2xl object-contain" />
        </div>
      )}
    </ShopLayout>
  );
}
