export function PhotoSlot({ label }: { label: string }) {
  return (
    <div className="flex aspect-[4/3] w-full items-center justify-center bg-wash px-6 text-center">
      <p className="text-sm font-medium tracking-wide text-muted">Photo to be added — {label}</p>
    </div>
  );
}
