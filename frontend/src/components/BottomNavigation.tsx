import { Badge } from '@mui/material';
import { MenuBookOutlined, FavoriteBorder, History, ShoppingBagOutlined } from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import { useCartStore } from '../stores/cart';

const BottomNavigation = ({ onCart }: { onCart: () => void }) => {
  const { pathname, search } = useLocation();
  const count = useCartStore(state => state.getItemCount());
  const favorites = new URLSearchParams(search).has('favorites');
  return (
    <nav className="app-bottom bistro-nav" aria-label="ナビゲーション">
      <Link to="/" aria-current={pathname === '/' && !favorites ? 'page' : undefined}>
        <MenuBookOutlined />メニュー
      </Link>
      <Link to="/?favorites" aria-current={favorites ? 'page' : undefined}>
        <FavoriteBorder />お気に入り
      </Link>
      <Link to="/history" aria-current={pathname === '/history' ? 'page' : undefined}>
        <History />注文履歴
      </Link>
      <button onClick={onCart}>
        <Badge badgeContent={count} color="secondary"><ShoppingBagOutlined /></Badge>カート
      </button>
    </nav>
  );
};

export default BottomNavigation;
