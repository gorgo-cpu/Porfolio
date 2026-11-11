import { useCallback, useEffect, useState } from 'react'
import { scrollToTarget } from './runtime.js'

/**
 * Minimal hash router wired into Lenis via `scrollToTarget`.
 *
 *   #/work            → smooth-scroll to the "work" section
 *   #/work/navyk      → smooth-scroll to "work" and open the Navyk case file
 */

const parse = (hash) =>
{
    const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean)
    return { section: parts[0] || null, detail: parts[1] || null }
}

export function useHashRoute()
{
    const [ route, setRoute ] = useState(() =>
        typeof window === 'undefined' ? { section: null, detail: null } : parse(window.location.hash)
    )

    useEffect(() =>
    {
        const onHash = () => setRoute(parse(window.location.hash))
        window.addEventListener('hashchange', onHash)
        return () => window.removeEventListener('hashchange', onHash)
    }, [])

    const navigate = useCallback((section, detail = null, { scroll = true } = {}) =>
    {
        const hash = section ? `#/${section}${detail ? `/${detail}` : ''}` : ''
        if(window.location.hash !== hash)
        {
            history.pushState(null, '', hash || window.location.pathname)
        }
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
