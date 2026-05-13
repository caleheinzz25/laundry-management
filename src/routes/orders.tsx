import { createFileRoute } from '@tanstack/react-router'
import { OrderEntryView } from '../views/OrderEntryView'

export const Route = createFileRoute('/orders')({ component: OrderEntryView })
