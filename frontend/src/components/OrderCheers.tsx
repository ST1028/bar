import { useEffect } from 'react';
import { Fade, Modal, useMediaQuery } from '@mui/material';
import '../styles/cheers.css';

function Glass() {
  return (
    <g className="cheers-glass">
      <g fill="none" stroke="currentColor" strokeWidth="3.8" strokeLinecap="round">
        <path d="M-25 0C-36 29-31 46-6 51Q0 52 0 59L-1 90M25 0C36 28 30 45 6 51Q0 52 0 59"/>
        <path d="M-25 0C-21-7 24-6 25 0S-22 7-25 0ZM-1 86C-2 93-23 91-20 96S24 99 20 95Q18 92 6 91L0 87" strokeWidth="3"/>
      </g>
      <path fill="currentColor" d="M-24 23Q-24 10-17 8ZM-19 20Q-18 13-14 12Z"/>
      <path fill="var(--red)" d="M-25 33C-9 23 2 28 25 14C31 49-12 55-25 33Z"/>
      <path fill="var(--cream)" d="M21 23Q19 38 2 42Q16 36 21 23M15 27L12 33L9 35Z"/>
    </g>
  );
}

function ToastArt() {
  return (
    <svg viewBox="0 0 240 180" aria-hidden="true">
      <Glass />
      <g transform="translate(240 0) scale(-1 1)"><Glass /></g>
      <path className="cheers-heart" fill="var(--red)" fillRule="evenodd"
        d="M119 55C113 43 94 24 106 16Q116 9 121 28C141 5 152 23 135 37ZM116 44Q110 22 111 22Q115 20 117 36Q134 20 136 24Z"/>
      <g fill="currentColor">
        <path className="cheers-star" d="M45 26Q44 42 58 41Q43 45 41 60Q42 45 28 45Q43 41 45 26"/>
        <path className="cheers-star" d="M212 78Q211 91 223 90Q210 93 209 106Q209 94 198 94Q210 90 212 78"/>
        <path className="cheers-star" d="M168 17Q168 26 176 26Q167 28 166 37Q166 28 158 28Q167 26 168 17"/>
      </g>
    </svg>
  );
}

export default function OrderCheers({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)');
  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(onClose, 2800);
    return () => window.clearTimeout(timer);
  }, [open, onClose]);

  return (
    <Modal open={open} onClose={onClose} closeAfterTransition className="cheers-overlay"
      slotProps={{ backdrop: { transitionDuration: reduce ? 0 : 180 } }}>
      <Fade in={open} timeout={reduce ? 0 : 180}>
        <button className="cheers-card" type="button" onClick={onClose} aria-label="ご注文を受け付けました。閉じる">
          <ToastArt />
          <span aria-hidden="true">Merci<i>!</i></span>
          <strong role="status">ご注文を受け付けました</strong>
        </button>
      </Fade>
    </Modal>
  );
}
