import { createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { KeepAliveOutlet, KeepAliveProvider } from 'tanstack-router-keepalive'

export const Route = createRootRoute({
  component: () => (
    <>
      <KeepAliveProvider>
        <KeepAliveOutlet />
      </KeepAliveProvider>
      <TanStackDevtools
        config={{
          position: 'bottom-right',
        }}
        plugins={[
          {
            name: 'Tanstack Router',
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      />
    </>
  ),
})
