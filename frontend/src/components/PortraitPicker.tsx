import PatronAvatar from './PatronAvatar';
import { portraits } from '../utils/avatar';

interface Props {
  value: number | null;
  onChange: (portrait: number | null) => void;
}

export default function PortraitPicker({ value, onChange }: Props) {
  const groups = Object.entries(portraits);
  const current = groups.find(([, ids]) => value !== null && ids.includes(value));
  return (
    <fieldset className="portrait-picker">
      <legend>ポートレート</legend>
      <div className="portrait-styles">
        {groups.map(([label, ids]) => (
          <button type="button" key={label} aria-pressed={current?.[0] === label}
            onClick={() => onChange(current?.[0] === label ? value : ids[0])}>
            <PatronAvatar size={58} portrait={current?.[0] === label ? value : ids[0]} />
            {label}
          </button>
        ))}
      </div>
      {current && (
        <div className="portrait-options">
          {current[1].map((index, pos) => (
            <button key={index} type="button" aria-label={current[0] + ' ' + (pos + 1)}
              aria-pressed={value === index} onClick={() => onChange(index)}>
              <PatronAvatar portrait={index} size={52} />
            </button>
          ))}
        </div>
      )}
      <button type="button" className="portrait-auto" aria-pressed={value === null} onClick={() => onChange(null)}>
        おまかせ
      </button>
    </fieldset>
  );
}
