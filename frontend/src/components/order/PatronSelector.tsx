import {
  Dialog,
  DialogTitle,
  DialogContent,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Button,
  Box,
} from '@mui/material';
import { PersonAdd } from '@mui/icons-material';
import { motion } from 'framer-motion';

import type { Patron } from '../../types';
import { useCartStore } from '../../stores/cart';
import PatronAvatar from '../PatronAvatar';

interface PatronSelectorProps {
  open: boolean;
  onClose: () => void;
  onCreate: () => void;
  patrons: Patron[];
}

const PatronSelector = ({ open, onClose, onCreate, patrons }: PatronSelectorProps) => {
  const { setSelectedPatronId, selectedPatronId } = useCartStore();

  const handleSelectPatron = (patronId: string) => {
    setSelectedPatronId(patronId);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>注文者を選択してください</DialogTitle>
      <DialogContent sx={{ px: 0 }}>
        {patrons.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 4, px: 3 }}>
            <Button
              variant="contained"
              startIcon={<PersonAdd />}
              onClick={onCreate}
            >
              注文者を追加
            </Button>
          </Box>
        ) : (
          <List sx={{ pt: 0 }}>
            {patrons.map((patron, index) => (
              <motion.div
                key={patron.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: Math.min(index * 0.04, 0.2), duration: 0.26 }}
              >
                <ListItem disablePadding>
                  <ListItemButton
                    onClick={() => handleSelectPatron(patron.id)}
                    selected={selectedPatronId === patron.id}
                    sx={{
                      '&.Mui-selected': {
                        bgcolor: 'primary.main',
                        '& .MuiListItemText-secondary': { color: 'inherit' },
                        color: 'primary.contrastText',
                        '&:hover': {
                          bgcolor: 'primary.main',
                        },
                      },
                    }}
                  >
                    <ListItemIcon>
                      <PatronAvatar id={patron.id} portrait={patron.portrait} size={44} />
                    </ListItemIcon>
                    <ListItemText
                      primary={patron.name}
                      secondary={`登録日: ${new Date(patron.createdAt).toLocaleDateString('ja-JP')}`}
                    />
                  </ListItemButton>
                </ListItem>
              </motion.div>
            ))}
          </List>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default PatronSelector;