import { createFileRoute } from '@tanstack/react-router'
import { CustomersView } from '../views/CustomersView'

export const Route = createFileRoute('/customers')({ component: CustomersView })
