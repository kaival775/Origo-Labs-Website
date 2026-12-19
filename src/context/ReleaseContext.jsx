import React, { createContext, useContext, useEffect, useState } from 'react'
import { DEFAULT_RELEASE, GITHUB_RELEASES_API, parseGitHubRelease } from '../data/indraData'

const STATIC_RELEASE_URL = '/latest-release.json'
const CACHE_KEY = 'indra_latest_release_v1'
const CACHE_TTL_MS = 15 * 60 * 1000 // 15 min fallback cache if static JSON is unavailable

const ReleaseContext = createContext(DEFAULT_RELEASE)

export function ReleaseProvider({ children }) {
  // Initialize with DEFAULT_RELEASE so SSR and first client paint match cleanly.
  const [release, setRelease] = useState(DEFAULT_RELEASE)

  useEffect(() => {
    if (typeof window === 'undefined') return

    let alive = true
    const controller = new AbortController()

    async function load() {
      // 1. Prefer static CI-synced JSON (instant, zero GitHub API rate limits).
      try {
        const res = await fetch(STATIC_RELEASE_URL, { signal: controller.signal, cache: 'no-cache' })
        if (res.ok) {
          const data = await res.json()
          const item = Array.isArray(data) ? data[0] : data
          if (alive && item?.tag_name) {
            setRelease(parseGitHubRelease(item))
            return
          }
        }
      } catch {
        // Fall back to cached / live GitHub API below.
      }

      // 2. Fallback: localStorage cache for live GitHub API.
      try {
        const rawCache = window.localStorage.getItem(CACHE_KEY)
        if (rawCache) {
          const parsed = JSON.parse(rawCache)
          if (parsed?.data?.tag && Date.now() - Number(parsed.savedAt || 0) < CACHE_TTL_MS) {
            if (alive) setRelease({ ...DEFAULT_RELEASE, ...parsed.data })
            return
          }
        }
      } catch {
        // Ignore unavailable/corrupt localStorage.
      }

      // 3. Fallback: live GitHub Releases API (includes prereleases).
      try {
        const res = await fetch(GITHUB_RELEASES_API, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        })
        if (!res.ok) throw new Error(`GitHub API ${res.status}`)
        const payload = await res.json()
        const latest = Array.isArray(payload) ? payload[0] : payload
        if (!alive || !latest || typeof latest !== 'object') return
        const normalized = parseGitHubRelease(latest)
        setRelease(normalized)
        try {
          window.localStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data: normalized }))
        } catch {
          // Ignore storage quota errors.
        }
      } catch {
        // Keep DEFAULT_RELEASE so links never break offline or under rate limits.
      }
    }

    void load()
    return () => {
      alive = false
      controller.abort()
    }
  }, [])

  return <ReleaseContext.Provider value={release}>{children}</ReleaseContext.Provider>
}

export function useLatestRelease() {
  return useContext(ReleaseContext)
}
