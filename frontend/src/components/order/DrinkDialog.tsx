import { useState } from 'react';
import { Button, Dialog, DialogContent, DialogActions, DialogTitle, IconButton, TextField, MenuItem as Option } from '@mui/material';
import { Add, Close, Remove } from '@mui/icons-material';
import type { Blend, MenuItem } from '../../types';
import { flyToCart } from '../../utils/motion';
import { DrinkImage } from './DrinkCard';

interface Props {
  open: boolean;
  onExited: () => void;
  item: MenuItem;
  blends: Blend[];
  onRetry: () => void;
  loading: boolean;
  onClose: () => void;
  onAdd: (item: MenuItem, quantity: number, remarks: string, blend?: Blend) => void;
}

export default function DrinkDialog({ open, onExited, item, blends, loading, onRetry, onClose, onAdd }: Props) {
  const [quantity, setQuantity] = useState(1);
  const [remarks, setRemarks] = useState('');
  const [blendId, setBlendId] = useState('');
  const selected = blends.find(b => b.id === blendId);
  const unavailable = !!item.availableBlends?.length && !blends.length;
  const incomplete = unavailable || (item.isRemarksRequired && !remarks.trim()) || (blends.length > 0 && !selected);

  return (
    <Dialog open={open} className={open ? 'drink-sheet' : 'drink-sheet leaving'}
      transitionDuration={{ enter: 260, exit: 170 }} TransitionProps={{ onExited }} onClose={onClose} fullWidth maxWidth="xs" aria-labelledby="drink-title">
      <DialogContent className="drink-detail">
        <IconButton aria-label="閉じる" onClick={onClose} className="dialog-close"><Close /></IconButton>
        <DrinkImage item={item} />
        <DialogTitle id="drink-title" sx={{ px: 0, pb: 0 }}>{item.name}</DialogTitle>
        {item.description && item.description !== 'NULL' &&
          <p>{item.description.replace(/\\r\\n|\\n/g, '\n')}</p>}
        {unavailable && (
          <div role="alert">
            割り方を取得できませんでした。
            <Button disabled={loading} onClick={onRetry}>{loading ? '読み込み中…' : '再読み込み'}</Button>
          </div>
        )}
        {blends.length > 0 && (
          <TextField select fullWidth required label="ブレンド選択" margin="normal" value={blendId}
            onChange={e => setBlendId(e.target.value)} SelectProps={{ renderValue: () => <span key={blendId} className="amount-change">{selected?.name}</span> }}>
            {blends.map(blend => (
              <Option key={blend.id} value={blend.id}>
                {blend.name}{blend.description && ' · ' + blend.description}
              </Option>
            ))}
          </TextField>
        )}
        <TextField fullWidth multiline margin="normal" label="備考・注文内容" required={item.isRemarksRequired}
          placeholder="例：氷少なめ、レモン多め" value={remarks} onChange={e => setRemarks(e.target.value)} />
        <div className="quantity">
          <span>¥{item.price.toLocaleString()} / 杯</span>
          <IconButton disabled={quantity === 1} aria-label="減らす" onClick={() => setQuantity(quantity - 1)}><Remove /></IconButton>
          <b className="amount-change" key={quantity}>{quantity}</b>
          <IconButton aria-label="増やす" onClick={() => setQuantity(quantity + 1)}><Add /></IconButton>
        </div>
      </DialogContent>
      <DialogActions>
        <Button fullWidth variant="contained" disabled={incomplete || !open}
          onClick={e => {
            onAdd(item, quantity, remarks.trim(), selected);
            flyToCart(e.currentTarget);
          }}>
          カートに追加&emsp;<span key={quantity} className="amount-change">¥{(item.price * quantity).toLocaleString()}</span>
        </Button>
      </DialogActions>
    </Dialog>
  );
}
