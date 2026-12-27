import { useState } from 'react';
import { Check, Pencil, Plus, Trash2, X } from 'lucide-react';
import { useContent } from '../context/ContentContext.jsx';
import { ADMIN_INPUT_CLASS } from './AdminFields.jsx';

export default function OutcomesEditor({ notify }) {
  const { content, setField } = useContent();
  const items = Array.isArray(content.outcomes) ? content.outcomes : [];
  const [newValue, setNewValue] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState('');

  const add = (event) => {
    event.preventDefault();
    const value = newValue.trim();
    if (!value) return;
    setField('outcomes', [...items, value]);
    setNewValue('');
    notify('Learning outcome added.');
  };

  const saveEdit = (index) => {
    const value = editValue.trim();
    if (!value) return;
    setField('outcomes', items.map((item, i) => (i === index ? value : item)));
    setEditIndex(null);
    notify('Learning outcome updated.');
  };

  const remove = (index) => {
    if (!window.confirm(`Delete "${items[index]}"?`)) return;
    setField('outcomes', items.filter((_, i) => i !== index));
    notify('Learning outcome deleted.');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-extrabold text-white">What You Will Learn</h2>
        <p className="mt-1 text-sm text-slate-400">
          Green-check outcome cards shown in the "What You Will Learn" section.
        </p>
      </div>

      <form onSubmit={add} className="surface-card flex flex-col gap-3 rounded-2xl p-5 sm:flex-row">
        <input
          value={newValue}
          onChange={(event) => setNewValue(event.target.value)}
          placeholder="e.g. Swing Trading Basics"
          aria-label="New learning outcome"
          className={ADMIN_INPUT_CLASS}
        />
        <button
          type="submit"
          className="btn-sheen inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-5 py-2.5 text-sm font-extrabold text-navy-950"
        >
          <Plus className="h-4 w-4" />
          Add Outcome
        </button>
      </form>

      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item, index) => (
          <div key={`${item}-${index}`} className="surface-card flex items-center gap-3 rounded-xl p-4">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-mint-400/15 text-mint-400">
              <Check className="h-4 w-4" strokeWidth={3} />
            </span>
            {editIndex === index ? (
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <input
                  autoFocus
                  value={editValue}
                  onChange={(event) => setEditValue(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault();
                      saveEdit(index);
                    }
                    if (event.key === 'Escape') setEditIndex(null);
                  }}
                  className={ADMIN_INPUT_CLASS}
                />
                <button
                  type="button"
                  onClick={() => saveEdit(index)}
                  aria-label="Save"
                  className="rounded-lg bg-gold-400 p-2 text-navy-950"
                >
                  <Check className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setEditIndex(null)}
                  aria-label="Cancel"
                  className="rounded-lg border border-white/10 p-2 text-slate-400"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <>
                <p className="min-w-0 flex-1 text-sm font-semibold text-slate-100">{item}</p>
                <button
                  type="button"
                  onClick={() => {
                    setEditIndex(index);
                    setEditValue(item);
                  }}
                  aria-label="Edit"
                  className="rounded-lg border border-gold-400/25 bg-gold-400/10 p-2 text-gold-300 transition hover:bg-gold-400/20"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => remove(index)}
                  aria-label="Delete"
                  className="rounded-lg border border-rose-400/20 bg-rose-400/10 p-2 text-rose-300 transition hover:bg-rose-400/20"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
