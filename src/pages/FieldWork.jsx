import { useState } from 'react';
import { gallery } from '../data.js';
import { PageHeader, PhotoModal, useDocumentTitle } from '../components/ui.jsx';

function Photo({ g, onOpen, stretch = false }) {
  return (
    <figure className={stretch ? 'flex min-h-48 flex-1 flex-col' : 'break-inside-avoid'}>
      <button
        type="button"
        aria-label={`Open photo: ${g.caption}`}
        onClick={() => onOpen(g)}
        className={`block w-full text-left ${stretch ? 'relative flex-1' : ''}`}
      >
        <img
          src={g.thumb}
          alt={g.alt ?? g.caption}
          loading="lazy"
          className={`w-full rounded-lg border border-border bg-muted object-cover shadow-sm ${stretch ? 'absolute inset-0 h-full' : ''}`}
        />
      </button>
      <figcaption className="mt-1.5 text-xs text-muted-foreground">{g.caption}</figcaption>
    </figure>
  );
}

// Same column order as the original 3-column masonry: photos 1-2, 3-4, 5-6.
const desktopColumns = [0, 2, 4].map((i) => gallery.slice(i, i + 2));

export default function FieldWork() {
  useDocumentTitle('Field Work');
  const [open, setOpen] = useState(null);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Field Work" intro="CCTV and network installation work in the field. Select a photo to view it larger." />

      {/* Phones: two-column masonry */}
      <div className="columns-2 gap-4 md:hidden [&>*]:mb-4">
        {gallery.map((g) => <Photo key={g.caption} g={g} onOpen={setOpen} />)}
      </div>

      {/* Wider screens: three columns that end level. A photo marked "stretch" (the tall fusion splicer
          shot) fills whatever height its column has left, cropped to fit, so the middle column ends with
          the left and right ones. The full photo still opens on click. */}
      <div className="hidden grid-cols-3 gap-4 md:grid">
        {desktopColumns.map((col, c) => (
          <div key={c} className="flex flex-col gap-4">
            {col.map((g) => <Photo key={g.caption} g={g} onOpen={setOpen} stretch={!!g.stretch} />)}
          </div>
        ))}
      </div>

      {open && <PhotoModal photo={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
