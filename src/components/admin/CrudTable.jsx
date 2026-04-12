'use client'

import Button from '@/components/ui/Button'

export default function CrudTable({
  columns,
  rows,
  onEdit,
  onDelete,
  onAdd,
  addLabel = 'Add New',
  isDeleteDisabled = () => false,
  getDeleteLabel = () => 'Delete',
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <Button variant="golden" onClick={onAdd}>
          {addLabel}
        </Button>
      </div>

      <div className="overflow-x-auto rounded-2xl shadow-sm">
        <table className="w-full bg-white text-sm">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="bg-burgundy text-white font-extrabold px-4 py-3 text-left whitespace-nowrap">
                  {column.label}
                </th>
              ))}
              <th className="bg-burgundy text-white font-extrabold px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => {
              const deleteDisabled = isDeleteDisabled(row)
              return (
                <tr key={row.id ?? index} className="border-b border-beige hover:bg-beige/50">
                  {columns.map((column) => (
                    <td key={column.key} className="px-4 py-3 text-burgundy font-semibold max-w-xs truncate">
                      {column.render ? column.render(row[column.key], row) : String(row[column.key] ?? '--')}
                    </td>
                  ))}

                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => onEdit(row)} className="text-golden font-bold text-sm hover:underline">
                        Edit
                      </button>
                      <button
                        onClick={() => onDelete(row)}
                        disabled={deleteDisabled}
                        className={`font-bold text-sm ${
                          deleteDisabled ? 'text-burgundy/30 cursor-not-allowed' : 'text-burgundy hover:underline'
                        }`}
                      >
                        {getDeleteLabel(row)}
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}

            {rows.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="text-center text-burgundy/40 font-semibold py-8">
                  No entries yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
