interface Props { message?: string; }

export default function Spinner({ message = 'Loading…' }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
      <div className="w-10 h-10 border-2 border-dark-500 border-t-orange-500 rounded-full animate-spin" />
      <p className="text-dark-300 text-sm font-mono">{message}</p>
    </div>
  );
}
