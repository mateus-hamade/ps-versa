import { Edit2, Eye, FileX, Link, Trash2 } from "lucide-react"
import { Button } from "./button"

interface Column {
  key: string
  label: string
}

interface TableProps {
  columns: Column[]
  data: Record<string, string>[]
  actions?: ("edit" | "delete" | "view" | "link")[]
  onAction?: (action: string, rowData: Record<string, string>) => void
}

const Table = ({ columns, data, actions, onAction }: TableProps) => {
  const getActionIcon = (action: string) => {
    switch (action) {
      case "edit":
        return (
          <Edit2 className="w-4 h-4" />
        )
      case "delete":
        return (
          <Trash2 className="w-4 h-4" />
        )
      case "view":
        return (
          <Eye className="w-4 h-4" />
        )
      case "link":
        return (
          <Link className="w-4 h-4" />
        )
      default:
        return null
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case "edit":
        return "text-blue-600 hover:text-blue-800 hover:bg-blue-50"
      case "delete":
        return "text-red-600 hover:text-red-800 hover:bg-red-50"
      case "view":
        return "text-green-600 hover:text-green-800 hover:bg-green-50"
      case "link":
        return "text-purple-600 hover:text-purple-800 hover:bg-purple-50"
      default:
        return "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
    }
  }

  return (
    <div className="overflow-x-auto rounded-md border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-100">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider"
              >
                {col.label}
              </th>
            ))}
            {actions && (
              <th
                scope="col"
                className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider"
              >
                Ações
              </th>
            )}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.length > 0 ? data.map((row, index) => (
            <tr
              key={index}
              className="hover:bg-gray-50 transition-colors duration-200"
            >
              {columns.map((col) => (
                <td key={col.key} className="px-6 py-4 text-sm text-gray-600">
                  {row[col.key]}
                </td>
              ))}
              {actions && (
                <td className="p-2 flex items-center justify-center gap-2">
                  { actions.map((action) => (
                    <span key={action}>
                      {getActionIcon(action)  && (
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className={getActionColor(action)}
                          onClick={() => onAction?.(action, row)}
                        >
                          {getActionIcon(action)}
                        </Button>
                      )}
                    </span>
                  ))}
                </td>
              )}
            </tr>
          )) : (
            <tr>
              <td colSpan={columns.length + 1} className="px-6 py-4 text-sm text-gray-500 text-center">
                <FileX className="w-6 h-6 mx-auto mb-2 text-gray-300" />
                Nenhum dado disponível
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Table