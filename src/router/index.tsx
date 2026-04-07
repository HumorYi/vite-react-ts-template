import { Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import routes from './routes'

function Loading() {
  // return <div>Loading...</div>
  return <div></div>
}

function handleError(args: any) {
  console.log(args)
}

const router = createBrowserRouter(routes)

function AppRouter() {
  return (
    <Suspense fallback={<Loading />}>
      <RouterProvider router={router} onError={handleError} />
    </Suspense>
  )
}

export default AppRouter
