import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Add, Close } from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { menuAPI, blendAPI } from '../services/api';
import { useCartStore } from '../stores/cart';
import { useAuthStore } from '../stores/auth';
import type { MenuItem, Blend } from '../types';
import DrinkCard from '../components/order/DrinkCard';
import DrinkDialog from '../components/order/DrinkDialog';
import { drinkArt } from '../components/order/drinks';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorMessage from '../components/ErrorMessage';

function savedFavorites(key: string): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch { return []; }
}

export default function OrderPage() {
  const [params, setParams] = useSearchParams();
  const searching = params.has('search');
  const favoritesOnly = params.has('favorites');
  const favoriteKey = 'sfbar.favorites.' + useAuthStore(state => state.user?.sub);
  const [favorites, setFavorites] = useState(() => savedFavorites(favoriteKey));
  const [category, setCategory] = useState('');
  const [query, setQuery] = useState('');
  const [detail, setDetail] = useState<MenuItem | null>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const addItem = useCartStore(state => state.addItem);
  const { data: categories = [], isLoading, error } = useQuery({ queryKey: ['menus'], queryFn: menuAPI.getMenus });
  const blends = useQuery({ queryKey: ['blends'], queryFn: blendAPI.getBlends });

  if (isLoading) return <LoadingSkeleton />;
  if (error) return <ErrorMessage message="メニューの読み込みに失敗しました" />;

  const groups = categories.filter(c => c.items?.length);
  const all = groups.flatMap(group => (group.items || []).map(item => ({ group, item })));
  const wine = all.find(({ item }) => /赤ワイン|ワイン.*赤|red wine/i.test(item.name))?.item;
  const term = query.normalize('NFKC').toLowerCase().trim();
  const list = all.filter(({ group, item }) => {
    if (favoritesOnly) return favorites.includes(item.id);
    if (searching) return [group.name, group.nameEn, item.name, drinkArt(item).english, item.description]
      .join(' ').normalize('NFKC').toLowerCase().includes(term);
    return !category || category === group.id;
  });

  function toggle(id: string) {
    const next = favorites.includes(id) ? favorites.filter(value => value !== id) : [...favorites, id];
    setFavorites(next);
    try { localStorage.setItem(favoriteKey, JSON.stringify(next)); } catch { /* session only */ }
  }

  function options(item: MenuItem) {
    return blends.data?.filter(b => b.isActive && item.availableBlends?.includes(b.id)) || [];
  }

  function add(item: MenuItem, quantity = 1, remarks = '', blend?: Blend) {
    addItem({
      menuId: item.id, name: item.name, price: item.price, quantity, remarks,
      blendId: blend?.id || undefined, blendName: blend?.name || undefined,
    });
    toast.success(item.name + (blend ? ' (' + blend.name + ')' : '') + ' をカートに追加しました');
    setDetail(null);
  }

  function choose(item: MenuItem, quick = false) {
    if (item.availableBlends?.length && !blends.data) {
      if (blends.isError) {
        toast.error('ブレンドを再取得します。もう一度お試しください');
        void blends.refetch();
      } else toast('ブレンドを読み込んでいます');
      return;
    }
    if (quick && !item.isRemarksRequired && !options(item).length) add(item);
    else setDetail(item);
  }

  return (
    <main className="bistro">
      {searching && <div className="drink-search">
        <input type="search" placeholder="ドリンク名・カテゴリで検索" aria-label="ドリンク検索"
          value={query} onChange={e => setQuery(e.target.value)} autoFocus />
        <button aria-label="検索を閉じる" onClick={() => setParams({})}><Close /></button>
      </div>}
      {!searching && !favoritesOnly && <>
        <section className="wine-cover">
          {wine ? <>
            <button className="wine-info" onClick={() => choose(wine)}>
              <em>Le verre du jour</em>
              <strong>Vin<br />Rouge</strong>
              <span>{wine.name}&emsp;¥{wine.price.toLocaleString()}</span>
            </button>
            <button className="add-drink" aria-label={wine.name + 'を追加'} onClick={() => choose(wine, true)}><Add /></button>
          </> : <div className="wine-info"><em>SF BAR</em><strong>À la<br />vôtre !</strong></div>}
        </section>
        <div className="bistro-tabs" ref={tabs}>
          {[{ id: '', name: 'すべて' }, ...groups].map(group =>
            <button key={group.id} aria-pressed={category === group.id} onClick={e => {
              setCategory(group.id);
              e.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest' });
              tabs.current?.scrollIntoView({ block: 'start' });
            }}>{group.name}</button>)}
        </div>
      </>}
      <div className="menu-heading">
        <h1>{favoritesOnly ? 'お気に入り' : searching ? '検索結果' : 'La Carte'}</h1>
        <span>{list.length} 品</span>
      </div>
      <div className="drink-grid">
        {list.map(({ item, group }) =>
          <DrinkCard key={item.id} item={item} category={group.nameEn || group.name}
            favorite={favorites.includes(item.id)} onFavorite={() => toggle(item.id)}
            onDetail={() => choose(item)} onAdd={() => choose(item, true)} />)}
      </div>
      {!list.length && <p>{favoritesOnly ? 'ハートをタップすると、ここにドリンクが保存されます。' : '該当するドリンクがありません。'}</p>}
      {detail && <DrinkDialog item={detail} blends={options(detail)} onClose={() => setDetail(null)} onAdd={add} />}
    </main>
  );
}
