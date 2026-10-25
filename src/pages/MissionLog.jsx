import { useState, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useDebounce } from '../hooks/useDebounce';
import { useToast } from '../context/ToastContext';
import { LogForm } from '../components/forms/LogForm';
import { Modal } from '../components/Modal';
import { SearchBar } from '../components/SearchBar';
import { EmptyState } from '../components/EmptyState';
import { Pagination } from '../components/Pagination';
import {
  Plus,
  Calendar,
  Sparkles,
  Telescope,
  Edit2,
  Trash2,
  ArrowUpDown,
  MapPin
} from 'lucide-react';

const INITIAL_LOGS = [
  {
    id: 'obs-init-1',
    title: 'Jupiter & Galilean Moons Alignment',
    celestialObject: 'Jupiter',
    date: '2026-10-18',
    category: 'Planet',
    equipment: 'Reflector Telescope (6-8")',
    location: 'Rooftop Observatory',
    notes: 'Observed Io, Europa, Ganymede, and Callisto in a linear alignment. North and South Equatorial belts clearly distinguished in good seeing.',
    updatedAt: '2026-10-18T20:30:00.000Z'
  },
  {
    id: 'obs-init-2',
    title: 'Great Orion Nebula Star Nursery (M42)',
    celestialObject: 'M42 Orion Nebula',
    date: '2026-10-12',
    category: 'Nebula',
    equipment: 'Refractor Telescope (70-100mm)',
    location: 'Dark Sky Reserve',
    notes: 'Stunning nebulosity illuminated by the Trapezium cluster. Distinct contrast between the bright core and surrounding ionized gas filaments.',
    updatedAt: '2026-10-12T22:15:00.000Z'
  },
  {
    id: 'obs-init-3',
    title: 'Pleiades Open Cluster (Seven Sisters)',
    celestialObject: 'M45 Pleiades',
    date: '2026-10-05',
    category: 'Star',
    equipment: 'Binoculars (10x50)',
    location: 'Backyard Balcony',
    notes: 'Brilliant cluster of young hot B-type stars. The faint blue reflection haze surrounding Maia and Electra was visible on a crisp moonless night.',
    updatedAt: '2026-10-05T21:00:00.000Z'
  }
];

const CATEGORIES = ['All', 'Planet', 'Star', 'Constellation', 'Galaxy', 'Nebula', 'Moon', 'Other'];

/**
 * Mission Log / Observation Journal Page
 * Demonstrates:
 * - Full CRUD architecture (Create, Read, Update, Delete) with local persistence
 * - Immutable array operations (spread, map, filter)
 * - Controlled inputs with inline validation
 * - Custom useDebounce hook for responsive search filtering
 * - Reusable Modal and Pagination components
 * - Context-driven Toast notifications
 */
export function MissionLog() {
  const [logs, setLogs] = useLocalStorage('celestial_mission_logs', INITIAL_LOGS);
  const { toast } = useToast();

  // Search & Filtering State
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 300);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('date-desc'); // 'date-desc', 'date-asc', 'title-asc'

  // Modal State for Create & Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLog, setEditingLog] = useState(null);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(4);

  // Deletion Confirmation State
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Filter & Sort Logic
  const filteredLogs = useMemo(() => {
    return (logs || [])
      .filter((log) => {
        const matchesCategory = categoryFilter === 'All' || log.category === categoryFilter;
        const query = debouncedSearch.toLowerCase().trim();
        const matchesSearch =
          !query ||
          log.title.toLowerCase().includes(query) ||
          log.celestialObject.toLowerCase().includes(query) ||
          log.notes.toLowerCase().includes(query) ||
          (log.location && log.location.toLowerCase().includes(query));

        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
        if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
        if (sortBy === 'title-asc') return a.title.localeCompare(b.title);
        return 0;
      });
  }, [logs, debouncedSearch, categoryFilter, sortBy]);

  // Paginated slice
  const totalPages = Math.max(1, Math.ceil(filteredLogs.length / itemsPerPage));
  const currentLogs = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredLogs.slice(start, start + itemsPerPage);
  }, [filteredLogs, currentPage, itemsPerPage]);

  // Handle Create or Update
  const handleSaveLog = (logData) => {
    if (editingLog) {
      // Immutable update using map
      setLogs((prev) => prev.map((item) => (item.id === editingLog.id ? logData : item)));
      toast.success(`Observation "${logData.title}" updated successfully!`);
    } else {
      // Immutable addition using spread
      setLogs((prev) => [logData, ...(prev || [])]);
      toast.success(`New observation recorded in Mission Log!`);
    }
    setIsModalOpen(false);
    setEditingLog(null);
  };

  // Handle Delete
  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    setLogs((prev) => prev.filter((item) => item.id !== deleteTarget.id));
    toast.info(`Observation "${deleteTarget.title}" deleted.`);
    setDeleteTarget(null);
  };

  // Reset page when search or filters change
  const handleSearchChange = (val) => {
    setSearchTerm(val);
    setCurrentPage(1);
  };

  const handleCategoryChange = (cat) => {
    setCategoryFilter(cat);
    setCurrentPage(1);
  };

  return (
    <div className="container section-padding">
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <span className="badge" style={{ marginBottom: '0.75rem' }}>ASTRONOMY JOURNAL</span>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
          Astronomy Mission Log
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '620px', margin: '0.5rem auto 0 auto' }}>
          Record telescopic sightings, night sky surveys, optical configurations, and celestial field observations.
        </p>

        {/* Action Button & Quick Stats */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => {
              setEditingLog(null);
              setIsModalOpen(true);
            }}
            className="btn btn-primary"
            style={{ fontSize: '0.95rem', padding: '0.7rem 1.6rem' }}
          >
            <Plus size={18} />
            <span>Record New Observation</span>
          </button>
        </div>
      </div>

      {/* Control Bar: Search + Category Filter + Sort Options */}
      <div
        className="glass-card"
        style={{
          padding: '1.25rem',
          marginBottom: '2rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem'
        }}
      >
        <SearchBar
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Search by target, title, or notes..."
        />

        {/* Category Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginRight: '0.2rem' }}>
            Category:
          </span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`btn ${categoryFilter === cat ? 'btn-primary' : 'btn-secondary'}`}
              style={{ fontSize: '0.75rem', padding: '0.35rem 0.75rem' }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort Dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
          <ArrowUpDown size={15} style={{ color: 'var(--text-muted)' }} />
          <span style={{ color: 'var(--text-muted)' }}>Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              background: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--glass-border)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.4rem 0.8rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="date-desc">Date: Newest First</option>
            <option value="date-asc">Date: Oldest First</option>
            <option value="title-asc">Title: Alphabetical (A-Z)</option>
          </select>
        </div>
      </div>

      {/* Observation Cards Grid */}
      {currentLogs.length > 0 ? (
        <div className="grid grid-cols-2">
          {currentLogs.map((log) => (
            <div
              key={log.id}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem',
                position: 'relative',
                padding: '1.75rem'
              }}
            >
              {/* Card Header */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span className="badge">{log.category}</span>
                    <span
                      className="badge"
                      style={{
                        background: 'rgba(59, 130, 246, 0.12)',
                        color: 'var(--accent-blue)',
                        borderColor: 'rgba(59, 130, 246, 0.3)'
                      }}
                    >
                      <Sparkles size={12} />
                      <span>{log.celestialObject}</span>
                    </span>
                  </div>

                  {/* Actions: Edit & Delete */}
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <button
                      onClick={() => {
                        setEditingLog(log);
                        setIsModalOpen(true);
                      }}
                      className="icon-btn"
                      aria-label={`Edit observation ${log.title}`}
                      title="Edit Observation"
                      style={{ width: '34px', height: '34px' }}
                    >
                      <Edit2 size={15} />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(log)}
                      className="icon-btn"
                      aria-label={`Delete observation ${log.title}`}
                      title="Delete Observation"
                      style={{ width: '34px', height: '34px', color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.3)' }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', marginTop: '0.5rem' }}>
                  {log.title}
                </h3>

                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Calendar size={13} style={{ color: 'var(--accent-cyan)' }} />
                    {log.date}
                  </span>
                  {log.equipment && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Telescope size={13} style={{ color: 'var(--accent-violet)' }} />
                      {log.equipment}
                    </span>
                  )}
                  {log.location && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <MapPin size={13} style={{ color: 'var(--accent-pink)' }} />
                      {log.location}
                    </span>
                  )}
                </div>
              </div>

              {/* Notes Body */}
              <div
                style={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1rem',
                  fontSize: '0.88rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6
                }}
              >
                {log.notes}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No observations found"
          description={
            searchTerm || categoryFilter !== 'All'
              ? `No observations matched your search "${searchTerm}" or category "${categoryFilter}".`
              : "Your Mission Log is currently empty. Record your first telescope sighting to start logging observations!"
          }
          actionText={!searchTerm && categoryFilter === 'All' ? 'Record First Observation' : 'Clear Filters'}
          onAction={() => {
            if (!searchTerm && categoryFilter === 'All') {
              setEditingLog(null);
              setIsModalOpen(true);
            } else {
              setSearchTerm('');
              setCategoryFilter('All');
            }
          }}
        />
      )}

      {/* Reusable Pagination */}
      {filteredLogs.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredLogs.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={setItemsPerPage}
          itemsPerPageOptions={[2, 4, 6, 8]}
        />
      )}

      {/* Modal: Create & Edit Form */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingLog(null);
        }}
        title={editingLog ? 'Edit Observation Entry' : 'New Astronomy Observation'}
      >
        <LogForm
          initialData={editingLog}
          isEditing={Boolean(editingLog)}
          onSubmit={handleSaveLog}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingLog(null);
          }}
        />
      </Modal>

      {/* Modal: Delete Confirmation */}
      {deleteTarget && (
        <Modal
          isOpen={Boolean(deleteTarget)}
          onClose={() => setDeleteTarget(null)}
          title="Confirm Deletion"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Are you sure you want to permanently delete the observation{' '}
              <strong style={{ color: 'var(--text-primary)' }}>"{deleteTarget.title}"</strong>?
              This action cannot be undone.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button
                onClick={() => setDeleteTarget(null)}
                className="btn btn-secondary"
                style={{ fontSize: '0.9rem' }}
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="btn"
                style={{
                  background: '#ef4444',
                  color: '#fff',
                  fontSize: '0.9rem',
                  padding: '0.6rem 1.25rem'
                }}
              >
                <Trash2 size={16} />
                <span>Delete Observation</span>
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
