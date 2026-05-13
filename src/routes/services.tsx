import { createFileRoute } from '@tanstack/react-router'
import { ServicesView } from '../views/ServicesView'

export const Route = createFileRoute('/services')({ component: ServicesView })
