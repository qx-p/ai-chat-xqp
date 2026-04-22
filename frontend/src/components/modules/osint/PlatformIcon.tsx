import React, { useState } from 'react';
import Image from 'next/image';

const PLATFORM_COLORS: Record<string, string> = {
  facebook: '#1877F2', tiktok: '#010101', instagram: '#E1306C',
  steam: '#00adee', github: '#ffffff', reddit: '#FF4500',
  twitter: '#1DA1F2', twitch: '#9146FF', pastebin: '#022A4F',
  linkedin: '#0077b5', youtube: '#FF0000', whatsapp: '#25D366'
};

export function PlatformIcon({ name, size = 18 }: { name: string; size?: number }) {
  const [err, setErr] = useState(false);
  const color = PLATFORM_COLORS[name.toLowerCase()] ?? '#38BDF8';
  if (err || !['facebook','tiktok','instagram','steam','github','reddit','twitter','twitch', 'youtube'].includes(name.toLowerCase())) {
    return <div className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs uppercase" style={{ background: color + '22', border: `1px solid ${color}55`, color }}>{name[0]}</div>;
  }
  return <Image src={`/assets/icons/${name.toLowerCase()}.svg`} alt={name} width={size} height={size} onError={() => setErr(true)} />;
}
