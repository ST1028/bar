import { Avatar } from '@mui/material';
import { getAvatarUrl } from '../utils/avatar';

export default function PatronAvatar({ id, size = 48 }: { id: string; size?: number }) {
  return (
    <Avatar
      alt=""
      aria-hidden="true"
      src={getAvatarUrl(id)}
      sx={{ width: size, height: size, bgcolor: 'var(--cream)', border: '2px solid var(--cream)' }}
    />
  );
}
