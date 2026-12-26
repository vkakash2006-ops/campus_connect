import { useMemo, useState } from 'react';
import { BookMarked } from 'lucide-react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import SearchInput from '../../components/common/SearchInput';
import DataTable from '../../components/tables/DataTable';
import { LIBRARY_BOOKS } from '../../utils/mockData';
import { useToast } from '../../context/ToastContext';

export default function LibraryPage() {
  const toast = useToast();
  const [books, setBooks] = useState(LIBRARY_BOOKS);
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return books.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q)
    );
  }, [books, search]);

  const handleReserve = (bookId) => {
    setBooks((prev) =>
      prev.map((b) => {
        if (b.id !== bookId || b.available <= 0) return b;
        const nextAvail = b.available - 1;
        return {
          ...b,
          available: nextAvail,
          status: nextAvail === 0 ? 'Issued' : 'Active',
        };
      })
    );
    toast.success('Book reserved for pickup at Central Library Desk.');
  };

  const columns = [
    { key: 'id', label: 'Code', sortable: true },
    {
      key: 'title',
      label: 'Book Title',
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900">{row.title}</p>
          <p className="text-xs text-slate-400">{row.author}</p>
        </div>
      ),
    },
    { key: 'category', label: 'Category', sortable: true },
    {
      key: 'available',
      label: 'Availability',
      render: (row) => (
        <span className="text-xs font-semibold text-slate-700">
          {row.available} / {row.total} copies
        </span>
      ),
    },
    { key: 'status', label: 'Status', render: (row) => <Badge>{row.status}</Badge> },
    {
      key: 'actions',
      label: 'Action',
      render: (row) => (
        <Button
          size="sm"
          variant={row.available > 0 ? 'secondary' : 'ghost'}
          disabled={row.available === 0}
          onClick={() => handleReserve(row.id)}
        >
          <BookMarked className="w-3.5 h-3.5" />
          {row.available > 0 ? 'Reserve' : 'Unavailable'}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">Central Library</h2>
        <p className="text-sm text-slate-500">
          Search catalog, check real-time book availability, and reserve copies.
        </p>
      </div>

      <Card>
        <div className="mb-5">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search by book title, author, or category..."
            className="sm:w-80"
          />
        </div>
        <DataTable columns={columns} data={filtered} pageSize={6} />
      </Card>
    </div>
  );
}
