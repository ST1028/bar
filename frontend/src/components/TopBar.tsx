import { AppBar, Toolbar, IconButton, Menu, MenuItem, Box } from '@mui/material';
import { AccountCircleOutlined, ExitToApp, Search, PeopleOutline } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { signOut } from 'aws-amplify/auth';
import { useAuthStore } from '../stores/auth';
import toast from 'react-hot-toast';

const TopBar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    try {
      await signOut();
      logout();
      toast.success('ログアウトしました');
    } catch (error) {
      console.error('Logout failed:', error);
      toast.error('ログアウトに失敗しました');
    }
    handleClose();
  };

  return (
    <AppBar 
      position="fixed" 
      className="app-header"
      sx={{ 
        zIndex: 1100,
        bgcolor: 'var(--header-bg)',
        color: 'primary.main',
        boxShadow: 'var(--elevation-header)',
        backdropFilter: 'var(--header-backdrop)',
        height: 'calc(var(--header-height) + var(--safe-top))',
        minHeight: 'var(--header-height)',
        paddingTop: 'var(--safe-top)',
        paddingLeft: 'var(--safe-left)',
        paddingRight: 'var(--safe-right)',
      }}
    >
      <Toolbar sx={{ 
        minHeight: 'var(--header-height) !important',
        height: 'var(--header-height)',
        px: 2
      }}>
        <IconButton aria-label="注文者管理" color="inherit" component={Link} to="/patrons">
          <PeopleOutline />
        </IconButton>
        <Link className="bistro-brand" to="/">SF BAR<i>!</i></Link>
        <Box sx={{ ml: 'auto', display: 'flex' }}>
          <IconButton color="inherit" aria-label="検索" onClick={() => navigate('/?search')}>
            <Search />
          </IconButton>
          <IconButton
            size="small"
            aria-label="アカウント"
            aria-controls="menu-appbar"
            aria-haspopup="true"
            onClick={handleMenu}
            color="inherit"
          >
            <AccountCircleOutlined sx={{ fontSize: 24 }} />
          </IconButton>
          <Menu
            id="menu-appbar"
            anchorEl={anchorEl}
            anchorOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            keepMounted
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            open={Boolean(anchorEl)}
            onClose={handleClose}
          >
            <MenuItem disabled>
              {user?.email}
            </MenuItem>
            <MenuItem component={Link} to="/patrons" onClick={handleClose}>注文者管理</MenuItem>
            {(user?.groups?.includes('admin') || user?.email === 'admin@example.com') && (
              <MenuItem component={Link} to="/admin" onClick={handleClose}>管理画面</MenuItem>
            )}
            <MenuItem onClick={handleLogout}>
              <ExitToApp sx={{ mr: 1 }} />
              ログアウト
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default TopBar;