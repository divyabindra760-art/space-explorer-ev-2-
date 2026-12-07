import { useState, useEffect, useRef, useCallback } from 'react';
import { fetchNASA_APOD } from '../services/spaceApi';
import { Loader } from '../components/Loader';
import { ErrorMessage } from '../components/ErrorMessage';
import { Modal } from '../components/Modal';
import { Calendar, Heart, Maximize2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

/**
 * NASA APOD Page Component
 * Demonstrates Fetch API with AbortController, async/await with manual retry,
 * Context API favorites integration, and clear telemetry source labeling.
 */
export function APOD() {
  const todayStr = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [apodData, setApodData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const { isFavorite: checkFavorite, toggleFavorite: triggerToggleFavorite } = useFavorites();
  const abortControllerRef = useRef(null);

  const loadAPOD = useCallback(async (date) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setError(null);
    try {
      const data = await fetchNASA_APOD(date, controller.signal);
      if (abortControllerRef.current === controller) {
        setApodData(data);
      }
    } catch (err) {
      if (err.name !== 'AbortError' && abortControllerRef.current === controller) {
        setError(err.message || 'Failed to retrieve NASA Astronomy Picture of the Day');
      }
    } finally {
      if (abortControllerRef.current === controller) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    loadAPOD(selectedDate);
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [selectedDate, loadAPOD]);

  const handlePrevDay = () => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() - 1);
    setSelectedDate(d.toISOString().split('T')[0]);
  };

  const handleNextDay = () => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + 1);
    const nextStr = d.toISOString().split('T')[0];
    if (nextStr <= todayStr) {
      setSelectedDate(nextStr);
    }
  };

  const isFavorite = apodData && checkFavorite(apodData.title, 'apod');

  const toggleFavorite = () => {
    if (!apodData) return;
    triggerToggleFavorite({
      id: `apod-${apodData.date}`,
      title: apodData.title,
      url: apodData.url,
      image: apodData.url,
      date: apodData.date,
      explanation: apodData.explanation,
      type: 'apod'
    });
  };

  return (
    <div className="container section-padding">
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <span className="badge" style={{ marginBottom: '0.75rem' }}>NASA Official Archives</span>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
          Astronomy Picture of the Day
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', margin: '0.5rem auto 0 auto' }}>
          Explore the universe through daily featured imagery, photography, and expert insights straight from NASA.
        </p>
      </div>

      {/* Control Bar: Date Selector & Day Steppers */}
      <div
        className="glass-card"
        style={{
          padding: '1rem 1.5rem',
          marginBottom: '2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button onClick={handlePrevDay} className="btn btn-secondary" style={{ padding: '0.5rem 0.8rem' }}>
            <ChevronLeft size={16} />
            <span>Previous</span>
          </button>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'var(--bg-secondary)',
              padding: '0.4rem 0.8rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--glass-border)'
            }}
          >
            <Calendar size={16} style={{ color: 'var(--accent-cyan)' }} />
            <input
              type="date"
              aria-label="Select APOD date"
              max={todayStr}
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-primary)',
                outline: 'none',
                cursor: 'pointer'
              }}
            />
          </div>

          <button
            onClick={handleNextDay}
            disabled={selectedDate >= todayStr}
            className="btn btn-secondary"
            style={{ padding: '0.5rem 0.8rem', opacity: selectedDate >= todayStr ? 0.5 : 1 }}
          >
            <span>Next</span>
            <ChevronRight size={16} />
          </button>
        </div>

        {apodData && (
          <button
            onClick={toggleFavorite}
            className={`btn ${isFavorite ? 'btn-primary' : 'btn-secondary'}`}
            style={{ fontSize: '0.85rem' }}
          >
            <Heart size={16} fill={isFavorite ? '#ffffff' : 'none'} />
            <span>{isFavorite ? 'Saved to Favorites' : 'Save Image'}</span>
          </button>
        )}
      </div>

      {/* Main Content Area */}
      {loading ? (
        <Loader message="Loading NASA Astronomy Picture of the Day..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={() => loadAPOD(selectedDate)} />
      ) : (
        apodData && (
          <div className="glass-card" style={{ padding: '2rem' }}>
            {/* Title & Metadata */}
            <div
              style={{
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem'
              }}
            >
              <div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
                  <span className="badge">{apodData.date}</span>
                  <span
                    className="badge"
                    style={{
                      background: apodData.isFallback ? 'rgba(245, 158, 11, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                      color: apodData.isFallback ? '#fbbf24' : '#34d399',
                      borderColor: apodData.isFallback ? 'rgba(245, 158, 11, 0.4)' : 'rgba(16, 185, 129, 0.4)'
                    }}
                  >
                    {apodData.dataSource || (apodData.isFallback ? 'Curated Archive Data' : 'NASA Live API')}
                  </span>
                </div>
                <h2 style={{ fontSize: '1.85rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                  {apodData.title}
                </h2>
              </div>
              {apodData.copyright && (
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  © {apodData.copyright}
                </div>
              )}
            </div>

            {/* Media Focus Container */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                maxHeight: '600px',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                marginBottom: '2rem',
                background: '#000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {apodData.media_type === 'video' ? (
                <iframe
                  src={apodData.url}
                  title={apodData.title}
                  style={{ width: '100%', height: '450px', border: 'none' }}
                />
              ) : (
                <>
                  <img
                    src={apodData.url}
                    alt={apodData.title}
                    style={{ width: '100%', maxHeight: '550px', objectFit: 'contain' }}
                  />
                  <button
                    onClick={() => setIsZoomOpen(true)}
                    className="icon-btn"
                    style={{ position: 'absolute', bottom: '16px', right: '16px', zIndex: 10 }}
                    aria-label="Enlarge image"
                  >
                    <Maximize2 size={18} />
                  </button>
                </>
              )}
            </div>

            {/* Scientific Explanation */}
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', fontFamily: 'var(--font-heading)' }}>
                Cosmic Explanation
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '1rem' }}>
                {apodData.explanation}
              </p>
            </div>
          </div>
        )
      )}

      {/* Modal Zoom */}
      {isZoomOpen && apodData && (
        <Modal isOpen={isZoomOpen} onClose={() => setIsZoomOpen(false)} title={apodData.title}>
          <img
            src={apodData.hdurl || apodData.url}
            alt={apodData.title}
            style={{ width: '100%', borderRadius: 'var(--radius-md)', maxHeight: '75vh', objectFit: 'contain' }}
          />
        </Modal>
      )}
    </div>
  );
}
