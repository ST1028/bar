import { SvgIcon, type SvgIconProps } from '@mui/material';

const accent = 'var(--icon-accent, var(--red))';
const sparkle = <path fill={accent} stroke="none" d="M24 1q.4 5.2 5 5-4.7.9-5.6 5.5Q23 7 18.6 6.7 23 6 24 1Z" />;

const drawings = {
  menu: <>
    <path d="M8 4q4.8.1 12.7 2.3c2.1 7.3-1.7 11.2-8.3 11.2C5 16.5 3 11.5 8 4Zm4.4 13.5-1.6 7.3m-5-.4q4.5-.2 10.4 1.8" />
    <path fill={accent} stroke="none" d="M7.8 11c4 1.7 6.7-1.5 11-.5-.5 6.8-11.3 6.5-11 .5Z" />
    <g transform="translate(3 -1) scale(.92)">{sparkle}</g>
  </>,
  guests: <>
    <path d="M5 10c-.9 3.8.8 6.5 4 6.5 3.6 0 5-3.8 3.4-8M2 24q.9-5.3 7-5.3t7 5.1Q9 25 2 24Zm15.2-12.7c-.3 3 1.4 4.9 3.8 4.6 4.6-.5 4.3-9.1-.5-9.1-1.4 0-2.4.6-3.1 1.6M18.2 19q6-1.7 8 4.3l-6.8.6"/>
    <path fill={accent} stroke="none" d="M2 11C.7 7.8 4 5.2 7.2 4.5l.3-2 2 .3-.4 1.6c3.5-.5 6 .8 6.1 3Z"/>
  </>,
  history: <>
    <path d="M11 23.5 8 22l-3.4 2L4 4l3.1 1.3L10 3l3.2 1.9L16 3l3.3 1.6 3-1.6-.2 7M8 10l8-.6M8 14h3.3M19.8 12.6c-9.2 0-8.5 13.7.4 13.1 8.7-.6 8.1-13.4-.4-13.1Z"/>
    <path stroke={accent} d="m20 15.8-.3 3.7 2.6 1.3"/>
  </>,
  bag: <>
    <path d="M5 9.5 23 9l2 15.2q-10.2 1.3-22 .3ZM9.5 12C8.7-.2 19-.4 18.5 11.7"/>
    <path fill={accent} stroke="none" d="M14 22c-1.5-2.1-6.3-5-4.3-7.3 1.4-1.7 3.3-.6 4.2 1.2 3.3-5.2 7.2-1.2 3.5 2.4Z"/>
  </>,
  search: <>
    <path d="M14.7 4.8C9.6 2 3.2 5.8 3.2 11.9c0 10.3 16.8 10.5 16.3-.7M17 17l7.3 7.6" />
    <g transform="translate(-1 0)">{sparkle}</g>
  </>,
  account: <>
    <path d="M5.2 11.3C3 20 9.1 26 15.4 25c7.7-1 9.7-9 6-16.3M10 14l.1 1m7.1-2 .1 1m-5.3 5q2.6 1.8 5-.8"/>
    <path fill={accent} stroke="none" d="M2 13C.8 8.4 6 4.7 11.2 4l.7-3 2.5.4-.7 2.2C20.4 2.8 25 5 25 8q-12 1.6-23 5Z"/>
  </>,
};

export default function BistroIcon({ name, ...props }: SvgIconProps & { name: keyof typeof drawings }) {
  return (
    <SvgIcon viewBox="0 0 28 28" {...props}>
      <g stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {drawings[name]}
      </g>
    </SvgIcon>
  );
}
