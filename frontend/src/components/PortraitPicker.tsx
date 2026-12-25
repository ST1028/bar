import PatronAvatar from './PatronAvatar';
import { portraits } from '../utils/avatar';

interface Props {
  value: number | null;
  onChange: (portrait: number) => void;
}

export default function PortraitPicker({ value, onChange }: Props) {
  return (
    <fieldset className="portrait-picker">
      <legend>ポートレート</legend>
      <div className="portrait-styles">
        {Object.entries(portraits).map(([label, ids]) => {
          const selected = value !== null && ids.includes(value);
          const portrait = selected ? value : ids[0];
          return (
            <button type="button" key={label} aria-pressed={selected}
              onClick={() => {
                // Draw once per selection, never during renders or name edits.
                if (!selected) onChange(ids[Math.floor(Math.random() * ids.length)]);
              }}>
              <PatronAvatar key={portrait} size={68} portrait={portrait} />
              {label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
