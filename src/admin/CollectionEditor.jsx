import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { useContent } from '../context/ContentContext.jsx';
import { SelectInput, TextArea, TextInput } from './AdminFields.jsx';
import { arrayToLines, linesToArray } from './schemas.js';

function toFormValues(item, schema, isNew) {
  const base = isNew ? schema.create() : { ...item };
  return schema.fields.reduce((acc, field) => {
    if (field.type === 'lines') acc[field.name] = arrayToLines(base[field.name]);
    else acc[field.name] = base[field.name] ?? '';
    return acc;
  }, { ...base });
}

function fromFormValues(values, schema, original) {
  const next = { ...(original || schema.create()) };
  schema.fields.forEach((field) => {
    next[field.name] =
      field.type === 'lines' ? linesToArray(values[field.name]) : String(values[field.name] ?? '').trim();
  });
  return next;
}

export default function CollectionEditor({ schema, notify }) {
  const { content, setField } = useContent();
  const items = Array.isArray(content[schema.key]) ? content[schema.key] : [];
  const [editingIndex, setEditingIndex] = useState(null); // null = closed, -1 = new
  const [draft, setDraft] = useState(null);
  const [errors, setErrors] = useState({});

  const editingIsNew = editingIndex === -1;
  const title = useMemo(
    () => (editingIsNew ? `Add ${schema.singular}` : `Edit ${schema.singular}`),
    [editingIsNew, schema.singular]
  );

  const openNew = () => {
    setEditingIndex(-1);
    setDraft(toFormValues(null, schema, true));
    setErrors({});
  };

  const openEdit = (index) => {
    setEditingIndex(index);
    setDraft(toFormValues(items[index], schema, false));
    setErrors({});
  };

  const close = () => {
    setEditingIndex(null);
    setDraft(null);
    setErrors({});
  };

  const updateDraft = (name, value) => {
    setDraft((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const commit = (nextItems, message) => {
    setField(schema.key, nextItems);
    notify(message);
    close();
  };

  const handleSave = (event) => {
    event.preventDefault();
    const nextErrors = {};
    schema.fields.forEach((field) => {
      if (field.required && !String(draft[field.name] || '').trim()) {
        nextErrors[field.name] = `${field.label} is required.`;
      }
    });
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const item = fromFormValues(draft, schema, editingIsNew ? null : items[editingIndex]);
    if (editingIsNew) {
      commit([...items, item], `${schema.singular} added.`);
    } else {
      const next = items.map((existing, index) => (index === editingIndex ? item : existing));
      commit(next, `${schema.singular} updated.`);
    }
  };

  const handleDelete = (index) => {
    const label = schema.itemTitle(items[index]);
    if (!window.confirm(`Delete "${label}"?`)) return;
    commit(
      items.filter((_, i) => i !== index),
      `${schema.singular} deleted.`
    );
  };

  const move = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    setField(schema.key, next);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-white">{schema.title}</h2>
          <p className="mt-1 text-sm text-slate-400">{schema.description}</p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="btn-sheen inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-4 py-2.5 text-sm font-extrabold text-navy-950 transition hover:-translate-y-0.5"
        >
          <Plus className="h-4 w-4" />
          Add {schema.singular}
        </button>
      </div>

      {editingIndex !== null ? (
        <form
          onSubmit={handleSave}
          className="surface-card rounded-2xl p-6"
          noValidate
        >
          <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="font-display text-lg font-bold text-white">{title}</h3>
            <button
              type="button"
              onClick={close}
              aria-label="Close form"
              className="rounded-lg border border-white/10 p-2 text-slate-400 transition hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {schema.fields.map((field) => {
              const shared = {
                label: field.label,
                required: field.required,
                hint: errors[field.name],
                value: draft[field.name] ?? '',
                onChange: (event) => updateDraft(field.name, event.target.value),
              };
              if (field.type === 'textarea') {
                return <TextArea key={field.name} {...shared} rows={field.name === 'answer' || field.name === 'description' ? 4 : 3} className="sm:col-span-2" />;
              }
              if (field.type === 'lines') {
                return <TextArea key={field.name} {...shared} rows={4} className="sm:col-span-2" />;
              }
              if (field.type === 'select') {
                return <SelectInput key={field.name} {...shared} options={field.options} />;
              }
              return <TextInput key={field.name} {...shared} placeholder={field.placeholder} />;
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gold-400 px-5 py-2.5 text-sm font-extrabold text-navy-950 transition hover:bg-gold-300"
            >
              <Check className="h-4 w-4" />
              Save {schema.singular}
            </button>
            <button
              type="button"
              onClick={close}
              className="rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-slate-300 transition hover:text-white"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : null}

      <div className="space-y-3">
        {items.length === 0 ? (
          <div className="surface-card rounded-2xl p-8 text-center text-sm text-slate-400">
            Nothing here yet. Click <span className="font-semibold text-gold-300">Add {schema.singular}</span> to create your first one.
          </div>
        ) : (
          items.map((item, index) => (
            <div
              key={item.id || `${schema.key}-${index}`}
              className="surface-card flex flex-col gap-3 rounded-xl p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[10px] font-bold text-gold-300">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="truncate font-display text-sm font-bold text-white">
                    {schema.itemTitle(item)}
                  </p>
                </div>
                {schema.itemMeta(item) && (
                  <p className="mt-1 truncate pl-10 text-xs text-slate-400">{schema.itemMeta(item)}</p>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => move(index, -1)}
                  disabled={index === 0}
                  aria-label="Move up"
                  className="rounded-lg border border-white/10 p-2 text-slate-400 transition hover:text-white disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => move(index, 1)}
                  disabled={index === items.length - 1}
                  aria-label="Move down"
                  className="rounded-lg border border-white/10 p-2 text-slate-400 transition hover:text-white disabled:opacity-30"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(index)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gold-400/25 bg-gold-400/10 px-3 py-2 text-xs font-bold text-gold-300 transition hover:bg-gold-400/20"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(index)}
                  aria-label="Delete"
                  className="rounded-lg border border-rose-400/20 bg-rose-400/10 p-2 text-rose-300 transition hover:bg-rose-400/20"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
