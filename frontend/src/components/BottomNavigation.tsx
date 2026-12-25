import { Badge } from '@mui/material';
import { MenuBookOutlined, PeopleOutline, History, ShoppingBagOutlined } from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import { useCartStore } from '../stores/cart';

const BottomNavigation = ({ onCart }: { onCart: () => void }) => {
  const { pathname } = useLocation();
  const count = useCartStore(state => state.getItemCount());
  return (
    <nav className="app-bottom bistro-nav" aria-label="ナビゲーション">
      <Link to="/" aria-current={pathname === '/' ? 'page' : undefined}>
        <MenuBookOutlined />メニュー
      </Link>
      <Link to="/patrons" aria-current={pathname === '/patrons' ? 'page' : undefined}>
        <PeopleOutline />注文者
      </Link>
      <Link to="/history" aria-current={pathname === '/history' ? 'page' : undefined}>
        <History />注文履歴
      </Link>
      <button onClick={onCart}>
        <Badge key={count} className={count ? "cart-filled" : undefined} badgeContent={count} color="secondary"><ShoppingBagOutlined /></Badge>カート
      </button>
    </nav>
  );
};

export default BottomNavigation;
