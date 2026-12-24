import GlassPanel from '../design-system/GlassPanel';

export default function EmptyState({ title, message, action }) {
  return (
    <GlassPanel className="p-8 sm:p-10 text-center">
      <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-3 max-w-xl mx-auto text-sm leading-relaxed text-muted">{message}</p>
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </GlassPanel>
  );
}
