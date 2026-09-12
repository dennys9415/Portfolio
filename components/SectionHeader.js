export default function SectionHeader({ cmd, comment }) {
  return (
    <div className="section-cmd">
      <span className="prompt">$</span>
      <span className="text-zinc-100">{cmd}</span>
      {comment ? <span className="text-zinc-600">&nbsp;# {comment}</span> : null}
    </div>
  );
}
