import { ID } from 'appwrite'
import { createTablesDBClient } from './appwrite'

type CreateApplicationInput = {
  courseTitle: string
  date: string
  email: string
}

export function createApplication({
  courseTitle,
  date,
  email,
}: CreateApplicationInput) {
  const { tablesDB, config } = createTablesDBClient()

  return tablesDB.createRow({
    databaseId: config.databaseId,
    tableId: config.tableId,
    rowId: ID.unique(),
    data: {
      title: `${courseTitle} – ${date}`,
      contact_email: email,
      status: 'submitted',
    },
  })
}
