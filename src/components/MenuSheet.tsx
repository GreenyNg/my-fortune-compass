import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { categories } from "../data/categories";
import { questionById } from "../data/questions";
import type { Compass } from "../hooks/useCompass";

/** Bottom sheet built on the native <dialog>: focus trap, Esc to close, no dependencies. */
export function MenuSheet({ compass, open, onClose }: { compass: Compass; open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function pickSea(sea: Parameters<Compass["chooseSea"]>[0]) {
    compass.chooseSea(sea);
    onClose();
  }

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="sheet-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="sheet-body">
        <div className="sheet-head">
          <div>
            <h2 id="sheet-title">The Compass</h2>
            <p>Pick a sea, look back at your starred questions, or rename the sailors.</p>
          </div>
          <button type="button" className="btn btn-ghost btn-icon" aria-label="Close menu" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <h3 className="field-label">Choose a sea</h3>
        <div className="sea-grid">
          <button
            type="button"
            className={`chip ${compass.sea === "all" ? "chip-active" : ""}`}
            aria-pressed={compass.sea === "all"}
            onClick={() => pickSea("all")}
          >
            All seas
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`chip ${compass.sea === category.id ? "chip-active" : ""}`}
              aria-pressed={compass.sea === category.id}
              onClick={() => pickSea(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <h3 className="field-label">Starred questions</h3>
        {compass.favourites.length === 0 ? (
          <p className="muted">Tap the star on a question worth coming back to.</p>
        ) : (
          <ul className="starred">
            {compass.favourites.map((id) => {
              const item = questionById.get(id);
              if (!item) return null;
              return (
                <li key={id}>
                  <button
                    type="button"
                    className="starred-open"
                    onClick={() => {
                      compass.open(id);
                      onClose();
                    }}
                  >
                    {item.text}
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-icon"
                    aria-label={`Remove “${item.text}” from starred`}
                    onClick={() => compass.toggleStar(id)}
                  >
                    <X size={16} />
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <h3 className="field-label">The sailors</h3>
        <div className="name-grid">
          {([0, 1] as const).map((index) => (
            <div key={index}>
              <label className="sr-only" htmlFor={`sailor-${index}`}>
                Sailor {index + 1}
              </label>
              <input
                id={`sailor-${index}`}
                className="input"
                maxLength={48}
                value={compass.names[index]}
                onChange={(event) => compass.setName(index, event.target.value)}
              />
            </div>
          ))}
        </div>
        <p className="muted small">Everything stays on this device.</p>
      </div>
    </dialog>
  );
}
