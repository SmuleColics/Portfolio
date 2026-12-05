import { useState } from 'react';
import { gallery } from '../data.js';
import { PageHeader, PhotoModal, useDocumentTitle } from '../components/ui.jsx';

export default function FieldWork() {
  useDocumentTitle('Field Work');
  const [open, setOpen] = useState(null);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Field Work" intro="CCTV and network installation work in the field. Select a photo to view it larger." />
      <div className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
        {gallery.map((g) => (
          <figure key={g.caption} className="break-inside-avoid">
            <button type="button" aria-label={`Open photo: ${g.caption}`} onClick={() => setOpen(g)} className="block w-full text-left">
              <img src={g.thumb} alt={g.alt ?? g.caption} loading="lazy" className="w-full rounded-lg border border-border bg-muted object-cover shadow-sm" />
            </button>
            <figcaption className="mt-1.5 text-xs text-muted-foreground">{g.caption}</figcaption>
          </figure>
        ))}
      </div>
      {open && <PhotoModal photo={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
