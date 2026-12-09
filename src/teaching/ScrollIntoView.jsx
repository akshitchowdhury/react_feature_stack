import React, { useRef, useState } from 'react'

const data = [
  { section: 'Section 1', about: 'Title', color: '#fde68a' },
  { section: 'Section 2', about: 'About', color: '#a7f3d0' },
  { section: 'Section 3', about: 'Contact', color: '#bfdbfe' },
]

const styles = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    display: 'flex',
    gap: 8,
    padding: '12px 16px',
    background: '#ffffffee',
    borderBottom: '1px solid #e5e7eb',
    backdropFilter: 'blur(6px)',
  },
  tab: (active) => ({
    padding: '8px 16px',
    border: 'none',
    borderRadius: 999,
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 500,
    background: active ? '#111827' : '#f3f4f6',
    color: active ? '#fff' : '#374151',
    transition: 'background 0.2s',
  }),
  section: (color) => ({
    height: '100vh',
    background: color,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'system-ui, sans-serif',
  }),
}

const ScrollIntoView = () => {
  const sectionRefs = useRef([])
  const [active, setActive] = useState(0)

  const handleTabClick = (index) => {
    setActive(index)

    sectionRefs.current[index].scrollIntoView({
        behavior : "smooth"
    })
    // TODO: scroll to sectionRefs.current[index]
  }

  return (
    <div>
      <nav style={styles.nav}>
        {data.map((item, index) => (
          <button
            key={item.section}
            style={styles.tab(active === index)}
            onClick={() => handleTabClick(index)}
          >
            {item.about}
          </button>
        ))}
      </nav>

      {data.map((item, index) => (
        <div
          key={item.section}
          ref={(el) => {
    sectionRefs.current[index] = el;
}}
          style={styles.section(item.color)}
        >
          <h1 style={{ margin: 0 }}>{item.about}</h1>
          <p style={{ color: '#4b5563' }}>{item.section}</p>
        </div>
      ))}
    </div>
  )
}

export default ScrollIntoView
