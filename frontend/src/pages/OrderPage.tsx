import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Add, Close } from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { flyToCart } from '../utils/motion';
import { menuAPI } from '../services/api';
import { useCartStore } from '../stores/cart';
import type { MenuItem, Blend } from '../types';
import DrinkCard from '../components/order/DrinkCard';
import DrinkDialog from '../components/order/DrinkDialog';
import { drinkArt } from '../components/order/drinks';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorMessage from '../components/ErrorMessage';

export default function OrderPage() {
  const [params, setParams] = useSearchParams();
  const searching = params.has('search');
  const [category, setCategory] = useState('');
  const [query, setQuery] = useState('');
  const [detail, setDetail] = useState<MenuItem | null>(null);
  const [open, setOpen] = useState(false);
  const tabs = useRef<HTMLDivElement>(null);
  const addItem = useCartStore(state => state.addItem);
  const { data: menu, isLoading, refetch, isFetching } = useQuery({ queryKey: ['menus'], queryFn: menuAPI.getMenus });

  if (isLoading) return <LoadingSkeleton />;
  if (!menu) return <ErrorMessage message="メニューの読み込みに失敗しました" />;

  const groups = menu.categories.filter(c => c.items?.length);
  const all = groups.flatMap(group => (group.items || []).map(item => ({ group, item })));
  const wine = all.find(({ item }) => /赤ワイン|ワイン.*赤|red wine/i.test(item.name))?.item;
  const term = query.normalize('NFKC').toLowerCase().trim();
  const list = all.filter(({ group, item }) => {
    if (searching) return [group.name, group.nameEn, item.name, drinkArt(item).english, item.description]
      .join(' ').normalize('NFKC').toLowerCase().includes(term);
    return !category || category === group.id;
  });

  function options(item: MenuItem) {
    return menu?.blends?.filter(b => b.isActive && item.availableBlends?.includes(b.id)) || [];
  }

  function add(item: MenuItem, quantity = 1, remarks = '', blend?: Blend) {
    addItem({
      menuId: item.id, name: item.name, price: item.price, quantity, remarks,
      blendId: blend?.id || undefined, blendName: blend?.name || undefined,
    });
    toast.success(item.name + (blend ? ' (' + blend.name + ')' : '') + ' をカートに追加しました');
    setOpen(false);
  }

  function choose(item: MenuItem, quickButton?: HTMLButtonElement) {
    if (quickButton && !item.isRemarksRequired && !item.availableBlends?.length) {
      add(item);
      flyToCart(quickButton);
    } else {
      setDetail(item);
      setOpen(true);
    }
  }

  return (
    <main className="bistro">
      {searching && <div className="drink-search">
        <input type="search" placeholder="ドリンク名・カテゴリで検索" aria-label="ドリンク検索"
          value={query} onChange={e => setQuery(e.target.value)} autoFocus />
        <button aria-label="検索を閉じる" onClick={() => setParams({})}><Close /></button>
      </div>}
      {!searching && <>
        <section className="wine-cover">
          {wine ? <>
            <button className="wine-info" onClick={() => choose(wine)}>
              <em>Le verre du jour</em>
              <strong>Vin<br />Rouge</strong>
              <span>{wine.name}&emsp;¥{wine.price.toLocaleString()}</span>
            </button>
            <button className="add-drink" aria-label={wine.name + 'を追加'} onClick={e => choose(wine, e.currentTarget)}><Add /></button>
          </> : <div className="wine-info"><em>SF BAR</em><strong>À la<br />vôtre !</strong></div>}
        </section>
        <div className="bistro-tabs" ref={tabs}>
          {[{ id: '', name: 'すべて' }, ...groups].map(group =>
            <button key={group.id} aria-pressed={category === group.id} onClick={e => {
              setCategory(group.id);
              const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
              const strip = tabs.current;
              if (strip) {
                strip.scrollTo({ left: e.currentTarget.offsetLeft + (e.currentTarget.offsetWidth - strip.clientWidth) / 2, behavior });
                strip.scrollIntoView({ block: 'start', behavior });
              }
            }}>{group.name}</button>)}
        </div>
      </>}
      <div className="menu-heading">
        <h1>{searching ? '検索結果' : 'La Carte'}</h1>
        <span>{list.length} 品</span>
      </div>
      <div className="drink-grid" key={category}>
        {list.map(({ item, group }) =>
          <DrinkCard key={item.id} item={item} category={group.nameEn || group.name}
            onDetail={() => choose(item)} onAdd={button => choose(item, button)} />)}
      </div>
      {!list.length && <p>該当するドリンクがありません。</p>}
      {detail && <DrinkDialog item={detail} blends={options(detail)} onRetry={() => void refetch()} loading={isFetching} open={open} onClose={() => setOpen(false)} onExited={() => setDetail(null)} onAdd={add} />}
    </main>
  );
}
