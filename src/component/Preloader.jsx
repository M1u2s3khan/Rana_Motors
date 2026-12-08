export default function Preloader({ done }) {
  return (
    <div className={`preloader ${done ? 'done' : ''}`}>
      <div className="pl-inner">
        <div className="pl-mark">RM</div>
        <div className="pl-name">Rana Motors</div>
        <div className="pl-sub">Noida · Sector 31</div>
        <div className="pl-bar"><span /></div>
      </div>
    </div>
  );
}