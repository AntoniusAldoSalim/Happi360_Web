'use client'

import { motion } from 'framer-motion'

export default function CrudTable({
  columns,
  rows,
  onEdit,
  onDelete,
  onAdd,
  addLabel = 'Add New',
  isDeleteDisabled = () => false,
  getDeleteLabel = () => 'Delete',
  emptyMessage = 'No entries yet.',
}) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-lg font-extrabold text-burgundy">{rows.length} entries</p>
          <p className="text-sm font-semibold text-burgundy/58">Manage records with quick edits and cleaner feedback.</p>
        </div>
        <button
          type="button"
          onClick={onAdd}
          className="premium-focus rounded-full bg-golden px-5 py-2.5 text-sm font-bold text-white shadow-[0_12px_24px_rgba(245,166,35,0.22)]"
        >
          {addLabel}
        </button>
      </div>

      <div className="premium-surface overflow-x-auto rounded-[30px] p-3">
        <table className="w-full overflow-hidden rounded-[24px] bg-white/88 text-sm">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="bg-[#FFF5F1] px-4 py-3 text-left font-extrabold whitespace-nowrap text-burgundy">
                  {column.label}
                </th>
              ))}
              <th className="bg-[#FFF5F1] px-4 py-3 text-left font-extrabold text-burgundy">Actions</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => {
              const deleteDisabled = isDeleteDisabled(row)
              return (
                <tr key={row.id ?? index} className="border-b border-[#F3E2DE] transition-colors duration-200 hover:bg-[#FFF7F4] last:border-b-0">
                  {columns.map((column) => (
                    <td key={column.key} className="max-w-xs truncate px-4 py-4 font-semibold text-burgundy">
                      {column.render ? column.render(row[column.key], row) : String(row[column.key] ?? '--')}
                    </td>
                  ))}

                  <td className="px-4 py-4">
                    <div className="flex gap-3">
                      <button type="button" onClick={() => onEdit(row)} className="font-bold text-golden transition-opacity hover:opacity-65">
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(row)}
                        disabled={deleteDisabled}
                        className={`font-bold transition-opacity ${deleteDisabled ? 'cursor-not-allowed text-burgundy/28' : 'text-burgundy hover:opacity-65'}`}
                      >
                        {getDeleteLabel(row)}
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}

            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="px-6 py-12 text-center text-sm font-semibold text-burgundy/45">
                  {emptyMessage}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}
