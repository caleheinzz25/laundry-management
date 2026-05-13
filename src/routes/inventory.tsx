import { createFileRoute } from '@tanstack/react-router'
import { InventoryView } from '../views/InventoryView'

export const Route = createFileRoute('/inventory')({ component: InventoryView })
