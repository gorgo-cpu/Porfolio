import { useCallback, useEffect, useState } from 'react'
import { scrollToTarget } from './runtime.js'

/**
 * In-session route manager.
 *
 * On initial page load or refresh:
 * - Clears any leftover `#/...` hash from the URL via `history.replaceState`
 * - Disables browser scroll restoration (`history.scrollRestoration = 'manual'`)
 * - Resets scroll position to the very top `(0, 0)`
 */

const parse = (hash) =>
{
    const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean)
    return { section: parts[0] || null, detail: parts[1] || null }
}

export function useHashRoute()
{
    const [ route, setRoute ] = useState({ section: null, detail: null })

    useEffect(() =>
    {
        if('scrollRestoration' in history)
        {
            history.scrollRestoration = 'manual'
        }

        if(window.location.hash)
        {
            history.replaceState(null, '', window.location.pathname + window.location.search)
        }

        window.scrollTo(0, 0)
        scrollToTarget(0, { immediate: true })

        const onHash = () => setRoute(parse(window.location.hash))
        window.addEventListener('hashchange', onHash)
        return () => window.removeEventListener('hashchange', onHash)
    }, [])

    const navigate = useCallback((section, detail = null, { scroll = true } = {}) =>
    {
        setRoute({ section, detail })

        if(scroll && section)
        {
            const el = document.getElementById(section)
            if(el) scrollToTarget(el)
        }
        if(scroll && !section)
        {
            scrollToTarget(0)
        }
    }, [])

    return [ route, navigate ]
}
