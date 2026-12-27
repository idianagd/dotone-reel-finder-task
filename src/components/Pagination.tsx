type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export default function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;
  const maxPage = Math.min(totalPages, 500);

  return (
    <div className="mt-10 flex items-center justify-center gap-4">
      <button
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="rounded-full border border-slate-700 bg-slate-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Previous
      </button>
      <span className="text-sm text-slate-400">
        Page <strong className="text-white">{page}</strong> of{" "}
        <strong className="text-white">{maxPage}</strong>
      </span>
      <button
        disabled={page >= maxPage}
        onClick={() => onPageChange(page + 1)}
        className="rounded-full border border-slate-700 bg-slate-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
      </button>
    </div>
  );
}
