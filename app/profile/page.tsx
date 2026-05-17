'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { getReviews, Review } from '@/lib/reviews';
import Footer from '@/components/Footer';

const CORK_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0.22'/%3E%3C/filter%3E%3Crect width='250' height='250' filter='url(%23n)' opacity='0.17'/%3E%3C/svg%3E";

/* ─── Note Card ─────────────────────────────────────────── */
function NoteCard({ parkName, date }: { parkName?: string; date?: string }) {
  const filled = Boolean(parkName);
  return (
    <div
      style={{
        flex: 1,
        minWidth: 0,
        height: '96px',
        backgroundColor: '#F7F1E5',
        backgroundImage:
          'repeating-linear-gradient(transparent, transparent 13px, #C0B8AD 13px, #C0B8AD 14px)',
        backgroundPositionY: '8px',
        boxShadow: '1px 2px 8px rgba(0,0,0,0.16)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {filled && (
        <>
          <span
            style={{
              position: 'absolute',
              top: '4px',
              right: '6px',
              fontFamily: 'var(--font-caveat)',
              fontSize: '8px',
              color: '#555',
              lineHeight: 1,
            }}
          >
            last updated: {date}
          </span>
          <div
            style={{
              fontFamily: 'var(--font-caveat)',
              fontSize: '12px',
              color: '#1a1a1a',
              lineHeight: 1.45,
              position: 'absolute',
              top: '16px',
              left: '7px',
              right: '7px',
            }}
          >
            My review for
            <br />
            <span style={{ fontSize: '11px' }}>{parkName}</span>
          </div>
          <span
            style={{
              position: 'absolute',
              bottom: '4px',
              right: '6px',
              fontFamily: 'var(--font-caveat)',
              fontSize: '8px',
              color: '#666',
            }}
          >
            Click for more details →
          </span>
        </>
      )}
    </div>
  );
}

/* ─── Main Page ─────────────────────────────────────────── */
export default function ProfilePage() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    setReviews(getReviews());
  }, []);

  const reviewCount = reviews.length;
  const card1Park = reviews[0]?.park ?? 'Yosemite National Park';
  const card2Park = reviews[1]?.park ?? 'Mt Rainier National Park';

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'Arial, Helvetica, sans-serif',
      }}
    >
      {/* ── Full-page scenic background ── */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
        <Image
          src="https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1600&q=80"
          alt="National park landscape"
          fill
          style={{ objectFit: 'cover' }}
          priority
          sizes="100vw"
        />
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255,255,255,0.05)' }} />
      </div>

      {/* ── "my profile" label ── */}
      <span
        style={{
          position: 'fixed',
          top: '10px',
          left: '16px',
          zIndex: 30,
          fontSize: '12px',
          color: '#A7A7A7',
        }}
      >
        my profile
      </span>

      {/* ── "log out" pill ── */}
      <button
        style={{
          position: 'fixed',
          top: '50px',
          right: '48px',
          zIndex: 30,
          backgroundColor: 'white',
          border: 'none',
          borderRadius: '9999px',
          padding: '5px 14px',
          fontSize: '10px',
          color: '#888',
          cursor: 'pointer',
          boxShadow: '0 1px 4px rgba(0,0,0,0.12)',
        }}
      >
        log out
      </button>

      {/* ── Scrollable center content ── */}
      <div
        style={{
          flex: 1,
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          paddingTop: '120px',
        }}
      >
        {/* ── Centered card (90vw, bleeds onto footer) ── */}
        <div
          style={{
            width: '90vw',
            borderRadius: '12px 12px 0 0',
            marginTop: '30px',
            position: 'relative',
            zIndex: 20,
          }}
        >
          {/* ── Olive header strip ── */}
          <header
            style={{
              position: 'relative',
              backgroundColor: '#AFC16B',
              height: '72px',
              borderRadius: '12px 12px 0 0',
              display: 'flex',
              alignItems: 'center',
              overflow: 'visible',
            }}
          >
            {/* Avatar */}
            <div
              style={{
                position: 'absolute',
                left: '44px',
                top: '-34px',
                width: '128px',
                height: '128px',
                borderRadius: '50%',
                backgroundColor: '#355A32',
                border: '6px solid white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 700,
                fontSize: '34px',
                zIndex: 20,
                boxShadow: '0 2px 10px rgba(0,0,0,0.18)',
              }}
            >
              AJ
            </div>

            {/* Identity */}
            <div style={{ marginLeft: '200px' }}>
              <div style={{ color: 'white', fontWeight: 600, fontSize: '18px', lineHeight: 1.2 }}>
                Alex Johnson
              </div>
              <div style={{ color: 'white', fontSize: '12px', marginTop: '4px', opacity: 0.88 }}>
                {reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}
              </div>
            </div>

            {/* Nav links */}
            <nav style={{ display: 'flex', gap: '24px', marginLeft: 'auto', paddingLeft: '16px' }}>
              {['My Saves', 'My Reviews', 'My Photos'].map((label) => (
                <a
                  key={label}
                  href="#"
                  style={{ color: 'white', fontSize: '11px', fontWeight: 500, textDecoration: 'none' }}
                >
                  {label}
                </a>
              ))}
            </nav>

            {/* Edit Profile */}
            <button
              style={{
                backgroundColor: 'white',
                border: 'none',
                borderRadius: '9999px',
                padding: '6px 16px',
                fontSize: '10px',
                color: '#7A8A6A',
                cursor: 'pointer',
                marginLeft: '20px',
                marginRight: '44px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                whiteSpace: 'nowrap',
              }}
            >
              Edit Profile
            </button>
          </header>

          {/* ── Cream body ── */}
          <section
            style={{
              backgroundColor: '#EEF0D9',
              padding: '44px 52px 48px',
            }}
          >
            {/* ── Corkboard: wood frame ── */}
            <div
              style={{
                width: '100%',
                padding: '14px',
                backgroundImage: [
                  'repeating-linear-gradient(93deg, rgba(255,255,255,0.06) 0, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 9px)',
                  'repeating-linear-gradient(87deg, rgba(0,0,0,0.05) 0, rgba(0,0,0,0.05) 1px, transparent 1px, transparent 15px)',
                  'linear-gradient(180deg, #E2C3A9 0%, #C79E7F 18%, #D3B091 36%, #BF9070 54%, #D0AC8C 72%, #C79E7F 88%, #E2C3A9 100%)',
                ].join(', '),
                boxShadow:
                  '0 4px 18px rgba(0,0,0,0.20), inset 0 1px 0 rgba(255,255,255,0.32), inset 0 -1px 0 rgba(0,0,0,0.12)',
              }}
            >
              {/* Cork surface */}
              <div
                style={{
                  position: 'relative',
                  backgroundColor: '#C7A07A',
                  backgroundImage: [
                    `url("${CORK_SVG}")`,
                    'radial-gradient(ellipse at 20% 30%, rgba(210,175,110,0.55) 0%, transparent 45%)',
                    'radial-gradient(ellipse at 78% 20%, rgba(188,148,85,0.5) 0%, transparent 38%)',
                    'radial-gradient(ellipse at 55% 78%, rgba(220,180,115,0.45) 0%, transparent 42%)',
                    'radial-gradient(ellipse at 80% 68%, rgba(178,135,72,0.5) 0%, transparent 34%)',
                    'radial-gradient(ellipse at 30% 60%, rgba(205,162,90,0.4) 0%, transparent 36%)',
                  ].join(', '),
                  boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.22), inset 0 -1px 4px rgba(0,0,0,0.1)',
                  padding: '32px 56px 44px',
                }}
              >
                {/* Row 1 */}
                <div style={{ display: 'flex', gap: '28px', marginBottom: '24px' }}>
                  <NoteCard parkName={card1Park} date="5/12/2025" />
                  <NoteCard parkName={card2Park} date="4/22/2025" />
                  <NoteCard />
                </div>
                {/* Row 2 */}
                <div style={{ display: 'flex', gap: '28px' }}>
                  <NoteCard />
                  <NoteCard />
                  <NoteCard />
                </div>

                {/* Next Page */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    marginTop: '16px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-caveat)',
                      color: 'rgba(255,255,255,0.9)',
                      fontSize: '12px',
                    }}
                  >
                    Next Page
                  </span>
                  <div
                    style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(240,230,215,0.75)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '13px',
                      color: '#888',
                      lineHeight: 1,
                    }}
                  >
                    ›
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* ── Full-width footer (card bleeds over top of it) ── */}
      <div style={{ position: 'relative', zIndex: 5, marginTop: '-60px' }}>
        <Footer />
      </div>
    </div>
  );
}
