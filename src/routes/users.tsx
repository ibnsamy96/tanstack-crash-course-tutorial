import { createFileRoute, Link, Outlet } from '@tanstack/react-router'
// import { User } from '../types/user'
import { getUsers } from '../server-functions/get-users'

export const Route = createFileRoute('/users')({
  component: RouteComponent,
  loader: async () => {
    // const response = await fetch('https://jsonplaceholder.typicode.com/users')
    // const users: User[] = await response.json()
    // return users
    return await getUsers()
  },
})

function RouteComponent() {
  const users = Route.useLoaderData()

  return (
    <>
      <b>Users:</b>
      <ul>
        {users.map((user) => {
          return (
            <li key={user.id}>
              <Link to="/users/$userId" params={{ userId: user.id.toString() }}>
                {user.name}
              </Link>
            </li>
          )
        })}
        <li>
          <Link to="/users/$userId" params={{ userId: '80' }}>
            FALSE
          </Link>
        </li>
      </ul>

      <Outlet />
    </>
  )
}
