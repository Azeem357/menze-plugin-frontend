import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { MdMenu, MdClose } from 'react-icons/md'
import { BRAND, SIDE_NAV } from '../../config/navigation'

/* Top bar for narrow screens (e.g. the Edge side panel).
   The normal sidebars hide when the panel is narrow, so the gold
   button at the top left opens the same menu as a drawer. */
const MobileNav = () => {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  // Dashboard keeps its own sidebar down to 800px; other pages down to 1024px.
  const hideAt = pathname === '/' ? 'min-[800px]:hidden' : 'lg:hidden'

  return (
    <div className={`sticky top-0 z-[60] ${hideAt}`}>
      {/* Top bar: gold menu button on the left, brand next to it */}
      <div className="flex items-center gap-3 h-14 px-3 bg-white border-b border-gray-200 shadow-sm">
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="w-10 h-10 rounded-lg bg-gold text-navy shadow flex items-center justify-center"
        >
          <MdMenu size={24} />
        </button>
        <span className="text-lg font-bold text-navy">{BRAND.name}</span>
      </div>

      {open && (
        <div className="fixed inset-0 z-[70] bg-black/40" onClick={() => setOpen(false)}>
          <nav
            className="absolute left-0 top-0 h-full w-64 max-w-[80%] bg-navy text-white flex flex-col shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 border-b border-navy-light">
              <span className="text-lg font-bold text-gold">{BRAND.name}</span>
              <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="text-gray-300 hover:text-white">
                <MdClose size={22} />
              </button>
            </div>
            <div className="py-3">
              {SIDE_NAV.map(({ key, label, href, icon: Icon }) => (
                <NavLink
                  key={key}
                  to={href}
                  end={href === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-5 py-3 text-sm ${isActive ? 'bg-gold text-navy font-semibold' : 'text-gray-300 hover:bg-navy-light hover:text-white'}`
                  }
                >
                  {Icon && <Icon size={20} />}
                  {label}
                </NavLink>
              ))}
            </div>
          </nav>
        </div>
      )}
    </div>
  )
}

export default MobileNav
