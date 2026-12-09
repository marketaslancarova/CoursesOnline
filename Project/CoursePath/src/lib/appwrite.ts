import { Client, TablesDB } from 'appwrite'

type AppwriteConfig = {
  databaseId: string
  tableId: string
}

function requireEnvironmentValue(value: string | undefined, name: string) {
  if (!value) {
    throw new Error(`Chybí veřejná konfigurace ${name}.`)
  }

  return value
}

export function createTablesDBClient(): {
  tablesDB: TablesDB
  config: AppwriteConfig
} {
  const endpoint = requireEnvironmentValue(
    import.meta.env.VITE_APPWRITE_ENDPOINT,
    'VITE_APPWRITE_ENDPOINT',
  )
  const projectId = requireEnvironmentValue(
    import.meta.env.VITE_APPWRITE_PROJECT_ID,
    'VITE_APPWRITE_PROJECT_ID',
  )
  const databaseId = requireEnvironmentValue(
    import.meta.env.VITE_APPWRITE_DATABASE_ID,
    'VITE_APPWRITE_DATABASE_ID',
  )
  const tableId = requireEnvironmentValue(
    import.meta.env.VITE_APPWRITE_TABLE_ID,
    'VITE_APPWRITE_TABLE_ID',
  )

  const client = new Client().setEndpoint(endpoint).setProject(projectId)

  return {
    tablesDB: new TablesDB(client),
    config: { databaseId, tableId },
  }
}
