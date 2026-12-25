import { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from '@mui/material';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { Add, EditOutlined } from '@mui/icons-material';
import { defaultPortrait } from '../utils/avatar';
import PortraitPicker from '../components/PortraitPicker';
import PatronAvatar from '../components/PatronAvatar';
import type { AxiosError } from 'axios';

import { patronAPI } from '../services/api';
import type { Patron } from '../types';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorMessage from '../components/ErrorMessage';

const PatronPage = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPatron, setEditingPatron] = useState<Patron | null>(null);
  const [patronName, setPatronName] = useState('');
  const [portrait, setPortrait] = useState<number | null>(null);
  const queryClient = useQueryClient();

  const { data: patrons, isLoading, error } = useQuery({
    queryKey: ['patrons'],
    queryFn: patronAPI.getPatrons,
  });

  const save = useMutation({
    mutationFn: (input: Pick<Patron, 'name' | 'portrait'>) => editingPatron
      ? patronAPI.updatePatron(editingPatron.id, input)
      : patronAPI.createPatron(input),
    onSuccess: (saved) => {
      queryClient.setQueryData<Patron[]>(['patrons'], (old = []) =>
        [...old.filter(p => p.id !== saved.id), saved].sort((a, b) => a.name.localeCompare(b.name))
      );
      toast.success(editingPatron ? '注文者を更新しました' : '注文者を追加しました');
      setDialogOpen(false);
    },
    onError: (error: AxiosError<{ message?: string }>) => {
      toast.error(error.response?.data?.message || '注文者を保存できませんでした');
    },
  });

  const handleOpenDialog = (patron?: Patron) => {
    setEditingPatron(patron ?? null);
    setPatronName(patron?.name ?? '');
    setPortrait(patron ? patron.portrait ?? defaultPortrait(patron.id) : null);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    if (!save.isPending) setDialogOpen(false);
  };

  const handleSubmit = () => {
    if (!patronName.trim() || portrait === null || save.isPending) return;
    save.mutate({ name: patronName.trim(), portrait });
  };

  if (isLoading) return <LoadingSkeleton />;
  if (error) return <ErrorMessage message="注文者の読み込みに失敗しました" />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <Container maxWidth="sm" sx={{ pt: 2 }}>
        <Box className="menu-heading">
          <h1>Les amis</h1>
          <span>注文者&emsp;{patrons?.length ?? 0}名</span>
        </Box>
        {!patrons?.length ? (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
              {['a', 'b', 'c'].map(id => <PatronAvatar key={id} id={id} size={64} />)}
            </Box>
            <Typography>最初の注文者を追加してください</Typography>
          </Box>
        ) : (
          <List disablePadding>
            <AnimatePresence>
              {patrons.map((patron, index) => (
                <ListItem key={patron.id} component={motion.li}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(index * 0.04, 0.24) }}
                  sx={{ borderBottom: '1px solid', borderColor: 'divider', px: 0.5, py: 1.5 }}
                  secondaryAction={
                    <IconButton aria-label={patron.name + 'を編集'} onClick={() => handleOpenDialog(patron)} color="primary">
                      <EditOutlined fontSize="small" />
                    </IconButton>
                  }>
                  <ListItemAvatar sx={{ minWidth: 68 }}>
                    <PatronAvatar id={patron.id} portrait={patron.portrait} size={58} />
                  </ListItemAvatar>
                  <ListItemText
                    primary={patron.name}
                    primaryTypographyProps={{ fontWeight: 600, sx: { overflowWrap: 'anywhere' } }}
                    secondary={`登録日 ${new Date(patron.createdAt).toLocaleDateString('ja-JP')}`}
                  />
                </ListItem>
              ))}
            </AnimatePresence>
          </List>
        )}
        <Button variant="contained" fullWidth startIcon={<Add />} sx={{ my: 3 }}
          onClick={() => handleOpenDialog()}>
          注文者を追加
        </Button>
      </Container>

      <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingPatron ? '注文者を編集' : '新しい注文者を追加'}
        </DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="注文者名"
            fullWidth
            variant="outlined"
            value={patronName}
            onChange={(e) => setPatronName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                handleSubmit();
              }
            }}
            sx={{ mt: 2 }}
          />
          <PortraitPicker value={portrait} onChange={setPortrait} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>キャンセル</Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={
              !patronName.trim() || portrait === null ||
              save.isPending
            }
          >
            {editingPatron ? '更新' : '追加'}
          </Button>
        </DialogActions>
      </Dialog>
    </motion.div>
  );
};

export default PatronPage;