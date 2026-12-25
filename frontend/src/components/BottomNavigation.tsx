import { Badge } from '@mui/material';
import BistroIcon from './BistroIcon';
import { Link, useLocation } from 'react-router-dom';
import { useCartStore } from '../stores/cart';

const BottomNavigation = ({ onCart }: { onCart: () => void }) => {
  const { pathname } = useLocation();
  const count = useCartStore(state => state.getItemCount());
  return (
    <nav className="app-bottom bistro-nav" aria-label="ナビゲーション">
      <Link to="/" aria-current={pathname === '/' ? 'page' : undefined}>
        <BistroIcon name="menu" />メニュー
      </Link>
      <Link to="/patrons" aria-current={pathname === '/patrons' ? 'page' : undefined}>
        <BistroIcon name="guests" />注文者
      </Link>
      <Link to="/history" aria-current={pathname === '/history' ? 'page' : undefined}>
        <BistroIcon name="history" />注文履歴
      </Link>
      <button onClick={onCart}>
        <Badge key={count} className={count ? "cart-filled" : undefined} badgeContent={count} color="secondary"><BistroIcon name="bag" /></Badge>カート
      </button>
    </nav>
  );
};

export default BottomNavigation;
