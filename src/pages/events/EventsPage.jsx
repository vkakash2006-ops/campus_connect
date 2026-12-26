import { useMemo, useState } from 'react';
import { CalendarDays, Clock, MapPin, Plus, Pencil, Trash2, Users } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import SearchInput from '../../components/common/SearchInput';
import Modal from '../../components/common/Modal';
import { INITIAL_EVENTS } from '../../utils/mockData';
import { EVENT_CATEGORIES, ROLES } from '../../utils/constants';
import { formatDate } from '../../utils/helpers';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const EMPTY_EVENT = {
  title: '',
  category: EVENT_CATEGORIES[0],
  date: '',
  time: '',
  location: '',
  description: '',
  registrationInfo: '',
};

export default function EventsPage() {
  const { user } = useAuth();
  const toast = useToast();
  const isAdmin = user?.role === ROLES.ADMIN;

  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [registeredIds, setRegisteredIds] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_EVENT);

  const filtered = useMemo(() => {
    return events.filter((e) => {
      const matchesCat = categoryFilter === 'ALL' || e.category === categoryFilter;
      const q = search.toLowerCase();
      const matchesQuery =
        e.title.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [events, search, categoryFilter]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_EVENT);
    setModalOpen(true);
  };

  const openEdit = (evt) => {
    setEditingId(evt.id);
    setForm({
      title: evt.title,
      category: evt.category,
      date: evt.date,
      time: evt.time,
      location: evt.location,
      description: evt.description,
      registrationInfo: evt.registrationInfo,
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingId) {
      setEvents((prev) =>
        prev.map((ev) => (ev.id === editingId ? { ...ev, ...form } : ev))
      );
      toast.success('Event updated.');
    } else {
      const created = {
        id: `EVT-${Date.now()}`,
        ...form,
        registeredCount: 0,
      };
      setEvents((prev) => [created, ...prev]);
      toast.success('Event created and published.');
    }
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
    toast.info('Event deleted.');
  };

  const handleRegister = (id) => {
    if (registeredIds.includes(id)) return;
    setRegisteredIds((prev) => [...prev, id]);
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === id ? { ...ev, registeredCount: (ev.registeredCount || 0) + 1 } : ev
      )
    );
    toast.success('Successfully registered for the event!');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">Campus Events</h2>
          <p className="text-sm text-slate-500">
            Upcoming workshops, hackathons, placements, and cultural activities.
          </p>
        </div>
        {isAdmin && (
          <Button onClick={openCreate}>
            <Plus className="w-4 h-4" />
            Create Event
          </Button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search events by title or location..."
          className="sm:w-80"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
        >
          <option value="ALL">All Categories</option>
          {EVENT_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Event Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((evt) => {
          const isRegistered = registeredIds.includes(evt.id);
          return (
            <Card key={evt.id}>
              <div className="flex items-start justify-between gap-3 mb-2">
                <Badge variant="In Progress">{evt.category}</Badge>
                {isAdmin && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(evt)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 cursor-pointer"
                      aria-label="Edit event"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(evt.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                      aria-label="Delete event"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              <h3 className="text-lg font-bold text-slate-900">{evt.title}</h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{evt.description}</p>

              <div className="mt-4 space-y-1.5 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-blue-600" />
                  <span>{formatDate(evt.date)}</span>
                  <Clock className="w-4 h-4 text-blue-600 ml-2" />
                  <span>{evt.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  <span>{evt.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span>
                    {evt.registrationInfo} ({evt.registeredCount} registered)
                  </span>
                </div>
              </div>

              {!isAdmin && (
                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                  <Button
                    size="sm"
                    variant={isRegistered ? 'secondary' : 'primary'}
                    disabled={isRegistered}
                    onClick={() => handleRegister(evt.id)}
                  >
                    {isRegistered ? 'Registered' : 'Register Now'}
                  </Button>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Create / Edit Event Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Event' : 'Create New Event'}
      >
        <form onSubmit={handleSave} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Event Title</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              >
                {EVENT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Date</label>
              <input
                type="date"
                required
                value={form.date}
                onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Time</label>
              <input
                type="text"
                required
                placeholder="10:00 AM – 04:00 PM"
                value={form.time}
                onChange={(e) => setForm((p) => ({ ...p, time: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Location</label>
              <input
                type="text"
                required
                value={form.location}
                onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Registration Info
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Open to all departments"
              value={form.registrationInfo}
              onChange={(e) => setForm((p) => ({ ...p, registrationInfo: e.target.value }))}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">{editingId ? 'Save Changes' : 'Create Event'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
