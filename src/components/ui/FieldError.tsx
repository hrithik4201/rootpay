export function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <div className="mt-2 text-xs text-rose-600">{message}</div>
}

