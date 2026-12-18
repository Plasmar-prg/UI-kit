import '../../styles/components/table.css'

function Table({
  columns = [],
  data = [],
  size = 'medium',
  striped = false,
  hoverable = false,
  emptyText = 'Нет данных',
  className = '',
  ...props
}) {
  const classes = [
    'table',
    `table--${size}`,
    striped ? 'table--striped' : '',
    hoverable ? 'table--hoverable' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="table__scroll">
      <table className={classes} {...props}>
        <thead className="table__head">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className="table__th"
                style={{
                  textAlign: column.align || 'left',
                  width: column.width,
                }}
              >
                {column.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                className="table__empty"
                colSpan={Math.max(columns.length, 1)}
              >
                {emptyText}
              </td>
            </tr>
          ) : (
            data.map((row, index) => (
              <tr key={row.id ?? index} className="table__row">
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="table__td"
                    style={{ textAlign: column.align || 'left' }}
                  >
                    {column.render
                      ? column.render(row[column.key], row, index)
                      : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Table
