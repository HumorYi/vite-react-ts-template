import { detectRepeatRoute } from '@/utils/route'

import titleMiddleware from '../middlewares/title'
import auth from './auth'
import base from './base'
import error from './error'

const routes = [...base, ...auth, ...error].map(route => ({
  ...route,
  middleware: [...(route.middleware || []), titleMiddleware]
}))

detectRepeatRoute(routes)

export default routes
