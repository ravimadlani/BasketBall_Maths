import { useState, useEffect } from 'react'

const FALLBACK_IMAGES = {
  court: 'https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=1280',
  basketball: 'https://images.pexels.com/photos/945471/pexels-photo-945471.jpeg?auto=compress&cs=tinysrgb&w=640',
}

export function usePexels() {
  const [images, setImages] = useState({ court: null, basketball: null })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const apiKey = import.meta.env.VITE_PEXELS_API_KEY

    if (!apiKey) {
      setImages(FALLBACK_IMAGES)
      setLoading(false)
      return
    }

    async function fetchImages() {
      try {
        const [courtRes, ballRes] = await Promise.all([
          fetch('https://api.pexels.com/v1/search?query=basketball+court&per_page=5&orientation=landscape', {
            headers: { Authorization: apiKey },
          }),
          fetch('https://api.pexels.com/v1/search?query=basketball&per_page=5&orientation=landscape', {
            headers: { Authorization: apiKey },
          }),
        ])

        if (!courtRes.ok || !ballRes.ok) throw new Error('Pexels API error')

        const [courtData, ballData] = await Promise.all([courtRes.json(), ballRes.json()])

        const courtPhoto = courtData.photos?.[0]
        const ballPhoto = ballData.photos?.[0]

        setImages({
          court: courtPhoto?.src?.large2x || courtPhoto?.src?.large || FALLBACK_IMAGES.court,
          basketball: ballPhoto?.src?.medium || FALLBACK_IMAGES.basketball,
        })
      } catch {
        setImages(FALLBACK_IMAGES)
      } finally {
        setLoading(false)
      }
    }

    fetchImages()
  }, [])

  return { images, loading }
}
