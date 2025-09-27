import { createFileRoute, notFound } from '@tanstack/react-router'
// import { User } from '../types/user'
import { getFullUser } from '../server-functions/get-full-user'

export const Route = createFileRoute('/users/$userId')({
  component: RouteComponent,
  notFoundComponent: () => <div>User Not Found</div>,
  errorComponent: (error) => (
    <div className="text-red-600">{error.error.message}</div>
  ),
  pendingComponent: () => <div>LOADING...</div>,
  loader: async ({ params }) => {
    let fullUser

    try {
      fullUser = await getFullUser({
        data: {
          userId: params.userId,
        },
      })
    } catch (err: unknown) {
      console.log(err)
      if (err && typeof err === 'object' && Object.hasOwn(err, 'isNotFound')) {
        throw notFound()
      } else {
        throw err
      }
    }

    return fullUser
  },
})

function RouteComponent() {
  const { userId } = Route.useParams()
  const fullUser = Route.useLoaderData()
  return (
    <>
      <hr />
      <div>
        Hello {fullUser?.name} your id is "{userId}"!
      </div>
      Posts:
      <ul>
        {fullUser?.userPosts.map((post) => {
          return (
            <div className="bg-red-500 m-5">
              <b>{post.title}</b>
              <p>{post.body}</p>
            </div>
          )
        })}
      </ul>
    </>
  )
}
