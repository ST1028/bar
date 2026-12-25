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
  const queryClient = useQueryClient();

  const { data: patrons, isLoading, error } = useQuery({
    queryKey: ['patrons'],
    queryFn: patronAPI.getPatrons,
  });

  const createPatronMutation = useMutation({
    mutationFn: patronAPI.createPatron,
    onSuccess: () => {
      toast.success('注文者を追加しました');
      queryClient.invalidateQueries({ queryKey: ['patrons'] });
      handleCloseDialog();
    },
    onError: (error: AxiosError<{ message?: string }>) => {
      toast.error(error.response?.data?.message || '注文者の追加に失敗しました');
    },
  });

  const updatePatronMutation = useMutation({
    mutationFn: ({ patronId, name }: { patronId: string; name: string }) =>
      patronAPI.updatePatron(patronId, name),
    onSuccess: () => {
      toast.success('注文者名を更新しました');
      queryClient.invalidateQueries({ queryKey: ['patrons'] });
      handleCloseDialog();
    },
    onError: (error: AxiosError<{ message?: string }>) => {
      toast.error(error.response?.data?.message || '注文者名の更新に失敗しました');
    },
  });

  const handleOpenDialog = (patron?: Patron) => {
    if (patron) {
      setEditingPatron(patron);
      setPatronName(patron.name);
    } else {
      setEditingPatron(null);
      setPatronName('');
    }
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingPatron(null);
    setPatronName('');
  };

  const handleSubmit = () => {
    if (!patronName.trim()) return;

    if (editingPatron) {
      updatePatronMutation.mutate({
        patronId: editingPatron.id,
        name: patronName.trim(),
      });
    } else {
      createPatronMutation.mutate(patronName.trim());
    }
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
                    <PatronAvatar id={patron.id} size={58} />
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
          {editingPatron && <PatronAvatar id={editingPatron.id} />}
          {editingPatron ? '注文者名を編集' : '新しい注文者を追加'}
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="注文者名"
            fullWidth
            variant="outlined"
            value={patronName}
            onChange={(e) => setPatronName(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleSubmit();
              }
            }}
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>キャンセル</Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={
              !patronName.trim() ||
              createPatronMutation.isPending ||
              updatePatronMutation.isPending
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