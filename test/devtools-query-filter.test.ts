import { QueryClient, QueryObserver } from '@tanstack/vue-query'
import type { FetchStatus } from '@tanstack/vue-query'
import { afterEach, describe, expect, it } from 'vitest'
import { filterQueries, sortQueries } from '../client/app/utils/utils'
import type { QueryStatus } from '../client/app/utils/utils'

describe('devtools query state filtering', () => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } })
  const cleanups: Array<() => void> = []

  afterEach(() => {
    cleanups.splice(0).forEach(cleanup => cleanup())
    client.clear()
  })

  function addQuery(key: string, active = false, stale = false, fetchStatus: FetchStatus = 'idle') {
    const options = {
      queryKey: [key],
      queryFn: async () => key,
      initialData: key,
      staleTime: Infinity,
    }

    client.getQueryCache().build(client, options)
    if (active) {
      const observer = new QueryObserver(client, options)
      cleanups.push(observer.subscribe(() => {}))
    }

    const query = client.getQueryCache().find({ queryKey: [key] })!
    query.setState({ isInvalidated: stale, fetchStatus })
    return query
  }

  function matchingKeys(search: string, status: QueryStatus | null) {
    return filterQueries(client.getQueryCache().getAll(), search, status).map(query => query.queryKey)
  }

  it('uses the displayed status precedence when query states overlap', () => {
    addQuery('fetching-inactive', false, true, 'fetching')
    addQuery('fetching-active', true, true, 'fetching')
    addQuery('paused-inactive', false, true, 'paused')
    addQuery('paused-active', true, true, 'paused')
    addQuery('stale-active', true, true)
    addQuery('fresh-active', true)
    addQuery('fresh-inactive')

    expect(matchingKeys('', 'fetching')).toEqual([['fetching-inactive'], ['fetching-active']])
    expect(matchingKeys('', 'inactive')).toEqual([['paused-inactive'], ['fresh-inactive']])
    expect(matchingKeys('', 'paused')).toEqual([['paused-active']])
    expect(matchingKeys('', 'stale')).toEqual([['stale-active']])
    expect(matchingKeys('', 'fresh')).toEqual([['fresh-active']])
  })

  it('intersects case-insensitive key search with one state before sorting', () => {
    addQuery('Users-Z', true)
    addQuery('Users-stale', true, true)
    addQuery('Projects', true)
    addQuery('Users-A', true)

    const allQueries = client.getQueryCache().getAll()
    const filtered = filterQueries(allQueries, 'uSeRs', 'fresh')
    expect(sortQueries(filtered, 'key', 'asc').map(query => query.queryKey)).toEqual([
      ['Users-A'],
      ['Users-Z'],
    ])
    expect(matchingKeys('users', 'stale')).toEqual([['Users-stale']])
    expect(matchingKeys('users', null)).toEqual([['Users-Z'], ['Users-stale'], ['Users-A']])
    expect(client.getQueryCache().getAll()).toEqual(allQueries)
    expect(allQueries).toHaveLength(4)
  })

  it('shows all states without a selection and allows empty results', () => {
    expect(filterQueries([], '', null)).toEqual([])
    addQuery('Users', true)
    addQuery('Projects')

    expect(matchingKeys('', null)).toEqual([['Users'], ['Projects']])
    expect(matchingKeys('missing', null)).toEqual([])
    expect(matchingKeys('', 'paused')).toEqual([])
    expect(matchingKeys('users', 'inactive')).toEqual([])
  })

  it('tracks live status transitions without changing the selected filter', async () => {
    const query = addQuery('Users', true)
    const selectedStatus: QueryStatus = 'fresh'
    let visibleKeys = matchingKeys('', selectedStatus)
    cleanups.push(client.getQueryCache().subscribe(() => {
      visibleKeys = matchingKeys('', selectedStatus)
    }))

    expect(visibleKeys).toEqual([['Users']])
    await client.invalidateQueries({ queryKey: ['Users'], refetchType: 'none' })
    expect(visibleKeys).toEqual([])
    expect(matchingKeys('', 'stale')).toEqual([['Users']])

    let finishFetch: (value: string) => void = () => {}
    const fetch = query.fetch({
      ...query.options,
      queryFn: () => new Promise<string>((resolve) => {
        finishFetch = resolve
      }),
    })
    expect(matchingKeys('', 'fetching')).toEqual([['Users']])
    expect(visibleKeys).toEqual([])

    finishFetch('Updated users')
    await fetch
    expect(visibleKeys).toEqual([['Users']])

    cleanups[0]!()
    expect(visibleKeys).toEqual([])
    expect(matchingKeys('', 'inactive')).toEqual([['Users']])
  })
})
