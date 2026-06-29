export function StampGrid({ stamps }: { stamps: number }) {
  return (
    <div className="grid grid-cols-4 gap-3">
      {Array.from({ length: 8 }, (_, index) => {
        const number = index + 1;
        const filled = number <= stamps;
        return (
          <div
            key={number}
            className={`flex aspect-square items-center justify-center rounded-full font-display text-2xl font-black ${
              filled ? "stamp-filled" : "stamp-empty"
            }`}
            aria-label={`Sello ${number}${filled ? " acumulado" : " pendiente"}`}
          >
            {number}
          </div>
        );
      })}
    </div>
  );
}
