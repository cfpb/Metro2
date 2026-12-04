import { eventRoute } from '@src/pages/Event/route'
import { eventQueryOptions } from '@src/queries/event'
import { userQueryOptions } from '@src/queries/user'
import type EvaluatorMetadata from '@src/types/EvaluatorMetadata'
import type Event from '@src/types/Event'
import getEvaluatorDataFromEvent from '@src/utils/getEvaluatorFromEvent'
import { createRoute, notFound } from '@tanstack/react-router'
import EvaluatorPage from './EvaluatorPage'
import { evaluatorSchema } from './utils/evaluatorSearchSchema'

export async function getEvaluator(
  eventData: Promise<Event>,
  evaluatorId: string
): Promise<EvaluatorMetadata> {
  try {
    const data = await eventData
    const evaluator = getEvaluatorDataFromEvent(data, evaluatorId)
    if (evaluator) return evaluator
    throw new Error('404')
  } catch (error) {
    // Throw NotFound error to handle 404s in NotFound component
    // All other errors will be caught by ErrorComponent
    const message = error instanceof Error ? error.message : ''
    if (message === '404') notFound({ throw: true, data: 'evaluator' })
    throw new Error(message, { cause: error })
  }
}

const evaluatorRoute = createRoute({
  path: '/evaluators/$evaluatorId',
  getParentRoute: () => eventRoute,
  shouldReload: false,
  component: EvaluatorPage,
  validateSearch: evaluatorSchema,
  loader: async ({ context, params: { eventId, evaluatorId } }) => {
    const userData = context.queryClient.query(userQueryOptions())
    const eventData = context.queryClient.query(eventQueryOptions(eventId))
    const evaluatorMetadata = getEvaluator(eventData, evaluatorId)
    return {
      userData: await userData,
      eventData: await eventData,
      evaluatorMetadata: await evaluatorMetadata
    }
  },
  onLeave: ({ context }) => {
    // clear the list of currently open evaluator filters
    // TODO: we may want to also clear them if/when you switch over
    // to the sample tab
    context.store.getState().resetShowDynamicFilterCounts()
  }
})

export default evaluatorRoute
