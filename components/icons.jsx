const Icon = ({ children, size = 20 }) => <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;

export const Play = (p) => <Icon {...p}><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" /></Icon>;
export const Pause = (p) => <Icon {...p}><path d="M8 5v14M16 5v14" strokeWidth="4" strokeLinecap="butt" /></Icon>;
export const Info = (p) => <Icon {...p}><circle cx="12" cy="12" r="9.3" /><path d="M12 11v5.5M12 7.4v.1" /></Icon>;
export const Down = (p) => <Icon {...p}><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></Icon>;
export const Back = (p) => <Icon {...p}><path d="M20 12H4M11 5l-7 7 7 7" /></Icon>;
export const Close = (p) => <Icon {...p}><path d="M5 5l14 14M19 5 5 19" /></Icon>;
export const Left = (p) => <Icon {...p}><path d="M15 4 7 12l8 8" /></Icon>;
export const Right = (p) => <Icon {...p}><path d="m9 4 8 8-8 8" /></Icon>;
export const SoundOn = (p) => <Icon {...p}><path d="M4 9.5v5h4l5 4.5V5L8 9.5z" fill="currentColor" /><path d="M16.5 9a4.5 4.5 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11" /></Icon>;
export const SoundOff = (p) => <Icon {...p}><path d="M4 9.5v5h4l5 4.5V5L8 9.5z" fill="currentColor" /><path d="m17 9.5 5 5M22 9.5l-5 5" /></Icon>;
export const List = (p) => <Icon {...p}><path d="M9 6h11M9 12h11M9 18h11M4 6h.1M4 12h.1M4 18h.1" /></Icon>;
export const Out = (p) => <Icon {...p}><path d="M9 5H5v14h14v-4M13 4h7v7M20 4l-9 9" /></Icon>;
export const Search = (p) => <Icon {...p}><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></Icon>;
