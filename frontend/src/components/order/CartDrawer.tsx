import {
  Drawer,
  Box,
  Typography,
  List,
  ListItem,
  Divider,
  Button,
  IconButton,
} from '@mui/material';
import { Close } from '@mui/icons-material';
import BistroIcon from '../BistroIcon';
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';

import type { CartItem } from '../../types';
import type { AxiosError } from 'axios';
import { useCartStore } from '../../stores/cart';
import { orderAPI, patronAPI } from '../../services/api';
import PatronAvatar from '../PatronAvatar';
import CartItemCard from './CartItemCard';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onPatronSelect: () => void;
  onOrderSuccess: () => void;
}

const CartDrawer = ({ open, onClose, onPatronSelect, onOrderSuccess }: CartDrawerProps) => {
  const { items, selectedPatronId, getTotalAmount, clearCart } = useCartStore();
  const queryClient = useQueryClient();

  const { data: patrons } = useQuery({
    queryKey: ['patrons'],
    queryFn: patronAPI.getPatrons,
  });

  const selectedPatron = patrons?.find(p => p.id === selectedPatronId);

  const createOrderMutation = useMutation({
    mutationFn: ({ patronId, items }: { patronId: string; items: CartItem[] }) =>
      orderAPI.createOrder(patronId, items),
    onSuccess: () => {
      onOrderSuccess();
      clearCart();
      onClose();
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
    onError: (error: AxiosError<{ message?: string }>) => {
      console.error('Order submission failed:', error);
      // Keep error toast for errors
      import('react-hot-toast').then(({ default: toast }) => {
        toast.error(error.response?.data?.message || '注文の送信に失敗しました');
      });
    },
  });

  const handleOrder = () => {
    if (!selectedPatronId) {
      onPatronSelect();
      return;
    }
    createOrderMutation.mutate({ patronId: selectedPatronId, items });
  };

  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: '100%', maxWidth: 500, mx: 'auto', maxHeight: '92dvh',
          height: items.length ? 'min(92dvh, 760px)' : 'min(88dvh, 520px)',
          bgcolor: 'background.default', borderRadius: '24px 24px 0 0',
        },
      }}
      ModalProps={{
        keepMounted: false,
        disableEnforceFocus: true,
        disableAutoFocus: true,
        disableRestoreFocus: true,
        onClick: (e) => {
          // バックドロップクリックで閉じる
          if (e.target === e.currentTarget) {
            onClose();
          }
        }
      }}
      SlideProps={{
        style: { zIndex: 1300 }
      }}
    >
      <Box sx={{ 
        p: 2, 
        pb: 'calc(16px + var(--safe-bottom))',
        overflow: 'auto',
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column' 
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <BistroIcon name="bag" sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            カート ({items.length}品目)
          </Typography>
          <IconButton aria-label="カートを閉じる"
            onClick={onClose}
            sx={{ 
              minWidth: 44, 
              minHeight: 44,
              '&:hover': {
                bgcolor: 'action.hover'
              }
            }}
          >
            <Close />
          </IconButton>
        </Box>

        <Box sx={{ mb: 2 }}>
          {selectedPatron ? (
            <Box sx={{ 
              border: 1, 
              borderColor: 'primary.main', 
              borderRadius: 2, 
              p: 2,
              bgcolor: 'primary.main',
              color: 'primary.contrastText'
            }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <PatronAvatar key={selectedPatron.id} id={selectedPatron.id} portrait={selectedPatron.portrait} size={52} />
                  <Box>
                    <Typography variant="caption" sx={{ display: 'block' }}>
                      注文者
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      {selectedPatron.name}
                    </Typography>
                  </Box>
                </Box>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={onPatronSelect}
                  sx={{ 
                    borderColor: 'primary.contrastText',
                    color: 'primary.contrastText',
                    '&:hover': {
                      borderColor: 'primary.contrastText',
                      bgcolor: 'rgba(255, 255, 255, 0.1)'
                    }
                  }}
                >
                  変更
                </Button>
              </Box>
            </Box>
          ) : (
            <Box sx={{ 
              border: 1, 
              borderColor: 'divider',
              borderRadius: 2, 
              p: 2,
              bgcolor: 'background.paper',
              textAlign: 'center'
            }}>
              <Typography variant="subtitle2" sx={{ mb: 1, color: 'text.primary' }}>
                注文者を選択してください
              </Typography>
              <Button
                variant="contained"
                onClick={onPatronSelect}
                sx={{ 
                  bgcolor: 'secondary.main',
                  '&:hover': {
                    bgcolor: 'text.primary'
                  }
                }}
              >
                注文者を選択
              </Button>
            </Box>
          )}
        </Box>


        <Box sx={{ flex: 1, minHeight: 160, overflow: 'auto' }}>
          <AnimatePresence>
            {items.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <BistroIcon name="bag" sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary">
                    カートが空です
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    メニューを選んで注文を開始してください
                  </Typography>
                  <Button 
                    variant="outlined" 
                    onClick={onClose}
                    sx={{ 
                      minWidth: 120,
                      minHeight: 44
                    }}
                  >
                    閉じる
                  </Button>
                </Box>
              </motion.div>
            ) : (
              <List sx={{ p: 0 }}>
                <AnimatePresence>
                  {items.map((item, index) => (
                    <motion.div
                      layout="position"
                      key={item.lineId}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -22, height: 0, overflow: 'hidden', transition: { duration: 0.18 } }}
                      transition={{ delay: Math.min(index * 0.045, 0.18), duration: 0.26 }}
                    >
                      <ListItem sx={{ px: 0 }}>
                        <CartItemCard item={item} />
                      </ListItem>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </List>
            )}
          </AnimatePresence>
        </Box>

        {items.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6">合計</Typography>
              <Typography variant="h6" color="primary" fontWeight={600}>
                <span key={getTotalAmount()} className="amount-change">¥{getTotalAmount().toLocaleString()}</span>
              </Typography>
            </Box>
            <Button
              variant="contained"
              fullWidth
              size="large"
              onClick={handleOrder}
              disabled={createOrderMutation.isPending}
              sx={{ mb: 1 }}
            >
              {createOrderMutation.isPending ? '注文中...' : '注文する'}
            </Button>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => clearCart()}
              disabled={createOrderMutation.isPending}
            >
              カートをクリア
            </Button>
          </Box>
        )}
      </Box>
    </Drawer>
  );
};

export default CartDrawer;