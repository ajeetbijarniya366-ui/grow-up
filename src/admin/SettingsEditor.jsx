import { Save } from 'lucide-react';
import { useContent } from '../context/ContentContext.jsx';
import { TextArea, TextInput, ToggleInput } from './AdminFields.jsx';

const FIELDS = [
  { key: 'telegramUrl', label: 'Telegram Invite / Channel URL', type: 'text', hint: 'Used by every "Join Telegram" button across the site.' },
  { key: 'email', label: 'Contact Email', type: 'text', hint: 'Shown in Contact and Footer, and used by the contact form.' },
  { key: 'heroSubtitle', label: 'Hero Subtitle', type: 'textarea', hint: 'Text below the main heading on the home page.' },
  { key: 'telegramCtaTitle', label: 'Golden CTA Heading', type: 'text' },
  { key: 'telegramCtaDescription', label: 'Golden CTA Description', type: 'textarea' },
  { key: 'riskDisclaimer', label: 'Risk Disclaimer Text', type: 'textarea' },
];

export default function SettingsEditor({ notify }) {
  const { content, setField, setNested } = useContent();

  const handleSave = (event) => {
    event.preventDefault();
    notify('Site settings saved.');
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-extrabold text-white">Site Settings</h2>
        <p className="mt-1 text-sm text-slate-400">
          Update links, headlines and the top announcement bar without touching code.
        </p>
      </div>

      <div className="surface-card rounded-2xl p-6">
        <h3 className="mb-5 font-display text-base font-bold text-gold-300">Top Announcement Bar</h3>
        <div className="space-y-4">
          <ToggleInput
            label="Show announcement bar"
            hint="Displays a slim gold banner above the navigation."
            checked={content.announcement?.enabled}
            onChange={(enabled) => setNested('announcement', { enabled })}
          />
          <TextInput
            label="Announcement Text"
            value={content.announcement?.text || ''}
            onChange={(event) => setNested('announcement', { text: event.target.value })}
            placeholder="New: Weekly live learning sessions are now open for all members."
          />
        </div>
      </div>

      <div className="surface-card grid gap-5 rounded-2xl p-6 sm:grid-cols-2">
        {FIELDS.map((field) => {
          const shared = {
            label: field.label,
            hint: field.hint,
            value: content[field.key] || '',
            onChange: (event) => setField(field.key, event.target.value),
          };
          return field.type === 'textarea' ? (
            <TextArea key={field.key} {...shared} rows={3} className="sm:col-span-2" />
          ) : (
            <TextInput key={field.key} {...shared} className="sm:col-span-2" />
          );
        })}
      </div>

      <button
        type="submit"
        className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-5 py-2.5 text-sm font-extrabold text-navy-950"
      >
        <Save className="h-4 w-4" />
        Save Settings
      </button>
    </form>
  );
}
