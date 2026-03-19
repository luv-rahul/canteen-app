interface Props { message?: string; onRetry?: () => void; }

export default function ErrorState({ message = 'Something went wrong', onRetry }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
      <div className="w-14 h-14 bg-red-500/10 rounded-2xl flex items-center justify-center text-2xl border border-red-500/20">⚠️</div>
      <div className="text-center">
        <p className="text-dark-100 font-display font-semibold">{message}</p>
        <p className="text-dark-300 text-sm mt-1">Check your connection and try again</p>
      </div>
      {onRetry && (
        <button className="btn-secondary mt-2" onClick={onRetry}>Try Again</button>
      )}
    </div>
  );
}
