import { createMiddleware } from '@tanstack/react-start'

export const errorHandling = createMiddleware({ type: 'function' }).server(({ next }) => {
    return next()
})