import { useState } from 'react';
import { Add, LocalBarOutlined } from '@mui/icons-material';
import type { MenuItem } from '../../types';
import { drinkArt } from './drinks';

export function DrinkImage({ item }: { item: MenuItem }) {
  const [failed, setFailed] = useState('');
  const url = item.thumbnail?.trim();
  const source = url && url !== 'NULL' && failed !== url ? url : drinkArt(item).fallback;
  return source && failed !== source
    ? <img loading="lazy" src={source} alt="" onError={() => setFailed(source)} />
    : <div className="drink-placeholder"><LocalBarOutlined /></div>;
}

interface Props {
  item: MenuItem;
  category: string;
  onDetail: () => void;
  onAdd: (button: HTMLButtonElement) => void;
}

export default function DrinkCard({ item, category, onDetail, onAdd }: Props) {
  return (
    <article className="drink">
      <button className="drink-info" onClick={onDetail}>
        <DrinkImage item={item} />
        <strong>{item.name}</strong>
        <span>{drinkArt(item).english || category}</span>
        {item.isRemarksRequired && <small>備考必須</small>}
      </button>
      <div className="drink-price">
        ¥{item.price.toLocaleString()}
        <button className="add-drink" aria-label={item.name + 'を追加'} onClick={e => onAdd(e.currentTarget)}><Add /></button>
      </div>
    </article>
  );
}
