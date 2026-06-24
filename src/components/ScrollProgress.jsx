import useScrollPosition from '../hooks/useScrollPosition.js'

export default function ScrollProgress() {
  const scrollY = useScrollPosition()
  const height = document.documentElement.scrollHeight - window.innerHeight
  const width = height > 0 ? (scrollY / height) * 100 : 0

  return (
    <div className="fixed left-0 top-0 z-[70] h-1 bg-brand-red transition-[width] duration-150" style={{ width: `${width}%` }} />
  )
}
