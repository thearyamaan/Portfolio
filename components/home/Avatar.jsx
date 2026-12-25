// The five profile pictures. "Just curious" gets the real one.
export default function Avatar({ id, size }) {
  const src = id && id !== "curious" ? `/posters/avatar-${id}.svg` : `/_next/image?url=%2Fphotos%2Fheadshot.jpg&w=${size > 128 ? 384 : 128}&q=75`;
  return <img className="avatar" src={src} alt="" width={size} height={size} decoding="async" />;
}
