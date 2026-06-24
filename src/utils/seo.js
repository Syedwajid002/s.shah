const defaultDescription =
  'S. Shah Construction Ltd provides premium construction, renovations, loft conversions, roofing, plumbing and home extensions across London.'

export function setPageMeta({ title, description = defaultDescription, path = '/' }) {
  document.title = title

  const tags = {
    description,
    keywords:
      'Construction Company London, Loft Conversions London, Home Extensions London, Roofing Services London, Kitchen Renovation London, Bathroom Renovation London',
    'og:title': title,
    'og:description': description,
    'og:type': 'website',
    'og:url': `${window.location.origin}${path}`,
  }

  Object.entries(tags).forEach(([name, content]) => {
    const selector = name.startsWith('og:') ? `meta[property="${name}"]` : `meta[name="${name}"]`
    let element = document.head.querySelector(selector)

    if (!element) {
      element = document.createElement('meta')
      if (name.startsWith('og:')) {
        element.setAttribute('property', name)
      } else {
        element.setAttribute('name', name)
      }
      document.head.appendChild(element)
    }

    element.setAttribute('content', content)
  })
}
