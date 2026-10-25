import { useState, useEffect } from 'react';
import { InputField } from './InputField';
import { SelectField } from './SelectField';
import { TextAreaField } from './TextAreaField';
import { BookOpen, Calendar, Telescope, Sparkles, Check, X } from 'lucide-react';

const CATEGORY_OPTIONS = [
  { value: 'Planet', label: '🪐 Planet' },
  { value: 'Star', label: '⭐ Star / Star Cluster' },
  { value: 'Constellation', label: '✨ Constellation' },
  { value: 'Galaxy', label: '🌌 Galaxy' },
  { value: 'Nebula', label: '☁️ Nebula' },
  { value: 'Moon', label: '🌙 Moon / Satellite' },
  { value: 'Other', label: '🔭 Other Deep Sky' }
];

const EQUIPMENT_OPTIONS = [
  'Naked Eye',
  'Binoculars (10x50)',
  'Reflector Telescope (6-8")',
  'Refractor Telescope (70-100mm)',
  'Catadioptric / SCT',
  'Astrophotography Rig'
];

const getTodayString = () => new Date().toISOString().split('T')[0];

const getInitialFormData = () => ({
  title: '',
  celestialObject: '',
  date: getTodayString(),
  category: 'Planet',
  equipment: 'Naked Eye',
  location: '',
  notes: ''
});

/**
 * Controlled Observation Log Form Component
 * Demonstrates:
 * - Controlled input patterns with local state
 * - Form validation rules and touched state tracking
 * - Inline dynamic error messaging
 * - Form reset on submission
 * - Pre-population for editing modes
 */
export function LogForm({ initialData = null, onSubmit, onCancel, isEditing = false }) {
  const [formData, setFormData] = useState(getInitialFormData);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});

  // Populate form when initialData changes (for editing)
  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        celestialObject: initialData.celestialObject || '',
        date: initialData.date || getTodayString(),
        category: initialData.category || 'Planet',
        equipment: initialData.equipment || 'Naked Eye',
        location: initialData.location || '',
        notes: initialData.notes || ''
      });
      setTouched({});
      setErrors({});
    } else {
      setFormData(getInitialFormData());
    }
  }, [initialData]);

  const todayStr = getTodayString();

  // Pure validation function
  const validate = (values) => {
    const errs = {};

    if (!values.title || values.title.trim().length < 3) {
      errs.title = 'Title must be at least 3 characters long.';
    }

    if (!values.celestialObject || values.celestialObject.trim().length < 2) {
      errs.celestialObject = 'Please specify the celestial target (e.g. Jupiter, Orion).';
    }

    if (!values.date) {
      errs.date = 'Observation date is required.';
    } else if (values.date > todayStr) {
      errs.date = 'Observation date cannot be in the future.';
    }

    if (!values.category) {
      errs.category = 'Please select a celestial category.';
    }

    if (!values.notes || values.notes.trim().length < 10) {
      errs.notes = 'Observation notes must be at least 10 characters long.';
    }

    return errs;
  };

  // Re-run validation on change
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);

    // Live validation for touched fields
    if (touched[name]) {
      const currentErrors = validate(updated);
      setErrors(currentErrors);
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const currentErrors = validate(formData);
    setErrors(currentErrors);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mark all fields as touched
    const allTouched = {
      title: true,
      celestialObject: true,
      date: true,
      category: true,
      equipment: true,
      notes: true
    };
    setTouched(allTouched);

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      onSubmit({
        ...formData,
        id: initialData ? initialData.id : `obs-${Date.now()}`,
        updatedAt: new Date().toISOString()
      });
      if (!isEditing) {
        setFormData(getInitialFormData());
        setTouched({});
        setErrors({});
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <InputField
        label="Observation Title"
        name="title"
        placeholder="e.g. Galilean Moons Transit, Ring Nebula Viewing"
        value={formData.title}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.title}
        touched={touched.title}
        required
        icon={BookOpen}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <InputField
          label="Celestial Object / Target"
          name="celestialObject"
          placeholder="e.g. Jupiter, M42 Orion, Saturn"
          value={formData.celestialObject}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.celestialObject}
          touched={touched.celestialObject}
          required
          icon={Sparkles}
        />

        <InputField
          label="Observation Date"
          name="date"
          type="date"
          max={todayStr}
          value={formData.date}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.date}
          touched={touched.date}
          required
          icon={Calendar}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <SelectField
          label="Category"
          name="category"
          options={CATEGORY_OPTIONS}
          value={formData.category}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.category}
          touched={touched.category}
          required
        />

        <SelectField
          label="Observation Equipment"
          name="equipment"
          options={EQUIPMENT_OPTIONS}
          value={formData.equipment}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.equipment}
          touched={touched.equipment}
        />
      </div>

      <InputField
        label="Observation Location (Optional)"
        name="location"
        placeholder="e.g. Rooftop Observatory, Dark Sky Park, Balcony"
        value={formData.location}
        onChange={handleChange}
        onBlur={handleBlur}
        icon={Telescope}
        helperText="Helps record light pollution or viewing vantage point"
      />

      <TextAreaField
        label="Scientific Notes & Visual Impressions"
        name="notes"
        placeholder="Describe optical magnification, atmospheric clarity, visible surface bands, colors, or celestial features observed..."
        rows={4}
        maxLength={600}
        value={formData.notes}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.notes}
        touched={touched.notes}
        required
      />

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-secondary"
            style={{ fontSize: '0.9rem', padding: '0.6rem 1.25rem' }}
          >
            <X size={16} />
            <span>Cancel</span>
          </button>
        )}
        <button
          type="submit"
          className="btn btn-primary"
          style={{ fontSize: '0.9rem', padding: '0.6rem 1.4rem' }}
        >
          <Check size={16} />
          <span>{isEditing ? 'Update Observation' : 'Record Observation'}</span>
        </button>
      </div>
    </form>
  );
}
