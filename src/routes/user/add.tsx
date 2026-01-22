import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/user/add')({
  component: RouteComponent,
  staticData: {
    keepAlive: true,
  },
})

function RouteComponent() {
  return <div>Hello "/user/add"!</div>
}
