'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { getReviews, Review } from '@/lib/reviews';

const CORK_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0.22'/%3E%3C/filter%3E%3Crect width='250' height='250' filter='url(%23n)' opacity='0.17'/%3E%3C/svg%3E";

/* ─── Note Card ─────────────────────────────────────────── */
function NoteCard({
  parkName,
  date,
}: {
  parkName?: string;
  date?: string;
}) {
  const filled = Boolean(parkName);
  return (
    <div
      style={{
        width: '120px',
        height: '68px',
        backgroundColor: '#F7F1E5',
        backgroundImage:
          'repeating-linear-gradient(transparent, transparent 10px, #C0B8AD 10px, #C0B8AD 11px)',
        backgroundPositionY: '6px',
        boxShadow: '1px 2px 7px rgba(0,0,0,0.16)',
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      {filled && (
        <>
          {/* top-right metadata */}
          <span
            style={{
              position: 'absolute',
              top: '3px',
              right: '4px',
              fontFamily: 'var(--font-caveat)',
              fontSize: '6.5px',
              color: '#555',
              lineHeight: 1,
            }}
          >
            last updated: {date}
          </span>

          {/* main handwritten content */}
          <div
            style={{
              fontFamily: 'var(--font-caveat)',
              fontSize: '9.5px',
              color: '#1a1a1a',
              lineHeight: 1.45,
              position: 'absolute',
              top: '12px',
              left: '5px',
              right: '5px',
            }}
          >
            My review for
            <br />
            <span style={{ fontSize: '8.5px' }}>{parkName}</span>
          </div>

          {/* bottom-right CTA */}
          <span
            style={{
              position: 'absolute',
              bottom: '3px',
              right: '4px',
              fontFamily: 'var(--font-caveat)',
              fontSize: '6px',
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
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        paddingTop: '145px',
        paddingBottom: '48px',
        fontFamily: 'Arial, Helvetica, sans-serif',
      }}
    >
      {/* ── Scenic background ── */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
        <Image
          src="https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1600&q=80"
          alt="National park landscape"
          fill
          style={{ objectFit: 'cover' }}
          priority
          sizes="100vw"
        />
        {/* spec: ~5% white wash for Figma softness */}
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255,255,255,0.05)' }} />
      </div>

      {/* ── "my profile" top-left label ── */}
      <span
        style={{
          position: 'fixed',
          top: '10px',
          left: '16px',
          zIndex: 30,
          fontSize: '12px',
          color: '#A7A7A7',
          fontWeight: 400,
        }}
      >
        my profile
      </span>

      {/* ── "log out" pill top-right ── */}
      <button
        style={{
          position: 'fixed',
          top: '50px',
          right: '48px',
          zIndex: 30,
          backgroundColor: 'white',
          border: 'none',
          borderRadius: '9999px',
          padding: '5px 12px',
          fontSize: '10px',
          color: '#888',
          cursor: 'pointer',
          boxShadow: '0 1px 4px rgba(0,0,0,0.12)',
        }}
      >
        log out
      </button>

      {/* ── Main centered card ── */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '675px',
          borderRadius: '12px 12px 0 0',
          // avatar needs room above card
          marginTop: '30px',
        }}
      >
        {/* ── Olive header strip ── */}
        <header
          style={{
            position: 'relative',
            backgroundColor: '#AFC16B',
            height: '64px',
            borderRadius: '12px 12px 0 0',
            display: 'flex',
            alignItems: 'center',
            overflow: 'visible',
          }}
        >
          {/* Avatar — overlaps header above and cream body below */}
          <div
            style={{
              position: 'absolute',
              left: '44px',
              top: '-30px',
              width: '118px',
              height: '118px',
              borderRadius: '50%',
              backgroundColor: '#355A32',
              border: '6px solid white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 700,
              fontSize: '30px',
              zIndex: 20,
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            }}
          >
            AJ
          </div>

          {/* Identity block */}
          <div style={{ marginLeft: '186px' }}>
            <div style={{ color: 'white', fontWeight: 600, fontSize: '17px', lineHeight: 1.2 }}>
              Alex Johnson
            </div>
            <div style={{ color: 'white', fontSize: '11px', marginTop: '4px', opacity: 0.9 }}>
              {reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}
            </div>
          </div>

          {/* Nav links */}
          <nav style={{ display: 'flex', gap: '20px', marginLeft: 'auto', paddingLeft: '12px' }}>
            {['My Saves', 'My Reviews', 'My Photos'].map((label) => (
              <a
                key={label}
                href="#"
                style={{
                  color: 'white',
                  fontSize: '9px',
                  fontWeight: 500,
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Edit Profile button */}
          <button
            style={{
              backgroundColor: 'white',
              border: 'none',
              borderRadius: '9999px',
              padding: '5px 14px',
              fontSize: '9px',
              color: '#7A8A6A',
              cursor: 'pointer',
              marginLeft: '18px',
              marginRight: '46px',
              whiteSpace: 'nowrap',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            }}
          >
            Edit Profile
          </button>
        </header>

        {/* ── Cream body ── */}
        <section
          style={{
            backgroundColor: '#EEF0D9',
            padding: '40px 50px 44px',
          }}
        >
          {/* ── Corkboard ── */}
          <div
            style={{
              margin: '0 auto',
              width: '550px',
              /* Wood frame */
              padding: '14px',
              backgroundImage: [
                'repeating-linear-gradient(93deg, rgba(255,255,255,0.06) 0, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 9px)',
                'repeating-linear-gradient(87deg, rgba(0,0,0,0.05) 0, rgba(0,0,0,0.05) 1px, transparent 1px, transparent 15px)',
                'linear-gradient(180deg, #E2C3A9 0%, #C79E7F 18%, #D3B091 36%, #BF9070 54%, #D0AC8C 72%, #C79E7F 88%, #E2C3A9 100%)',
              ].join(', '),
              boxShadow:
                '0 4px 18px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.32), inset 0 -1px 0 rgba(0,0,0,0.12)',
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
                /* inner cork padding */
                paddingTop: '30px',
                paddingLeft: '62px',
                paddingRight: '62px',
                paddingBottom: '38px',
              }}
            >
              {/* 3 × 2 card grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 120px)',
                  gridTemplateRows: 'repeat(2, 68px)',
                  columnGap: '30px',
                  rowGap: '58px',
                  justifyContent: 'center',
                }}
              >
                {/* Row 1 */}
                <NoteCard parkName={card1Park} date="5/12/2025" />
                <NoteCard parkName={card2Park} date="4/22/2025" />
                <NoteCard />
                {/* Row 2 */}
                <NoteCard />
                <NoteCard />
                <NoteCard />
              </div>

              {/* Next Page pagination */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '10px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  whiteSpace: 'nowrap',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-caveat)',
                    color: 'rgba(255,255,255,0.9)',
                    fontSize: '10px',
                  }}
                >
                  Next Page
                </span>
                <div
                  style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(240,230,215,0.75)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '11px',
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

        {/* ── Footer ── */}
        <footer
          style={{
            backgroundColor: '#35662E',
            height: '180px',
            display: 'flex',
            alignItems: 'center',
            padding: '0 80px',
            justifyContent: 'space-between',
          }}
        >
          {/* Brand block */}
          <div>
            <div
              style={{
                color: 'white',
                fontWeight: 700,
                fontSize: '17px',
                marginBottom: '8px',
                letterSpacing: '0.01em',
              }}
            >
              Tentative
            </div>
            <div
              style={{
                color: 'white',
                fontSize: '11px',
                lineHeight: 1.6,
                opacity: 0.9,
              }}
            >
              A community platform for
              <br />
              sharing real experiences working
              <br />
              at parks across America.
            </div>
          </div>

          {/* Utility links */}
          <nav
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '5px',
            }}
          >
            {['About', 'Contact', 'Privacy Policy'].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  color: 'white',
                  fontSize: '10px',
                  textDecoration: 'none',
                  opacity: 0.88,
                }}
              >
                {link}
              </a>
            ))}
          </nav>
        </footer>
      </div>
    </div>
  );
}
