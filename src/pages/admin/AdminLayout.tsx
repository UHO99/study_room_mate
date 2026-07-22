import { NavLink, Outlet } from 'react-router'

const navItems = [
  {
    to: '/admin/rooms',
    label: '스터디룸',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M3 9.5V19a1 1 0 001 1h6v-5h4v5h6a1 1 0 001-1V9.5M1 10l11-7 11 7" />
      </svg>
    ),
  },
]

export default function AdminLayout() {
  return (
    <div className="min-h-screen flex" style={{ background: '#f4f7fb' }}>
      {/* Sidebar */}
      <aside
        className="w-60 shrink-0 flex flex-col"
        style={{ background: '#ffffff', borderRight: '1px solid #e8edf5' }}
      >
        {/* Logo */}
        <div className="px-6 py-5" style={{ borderBottom: '1px solid #f1f5f9' }}>
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #1e3a5f, #2d5a9e)' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M3 9.5V19a1 1 0 001 1h6v-5h4v5h6a1 1 0 001-1V9.5M1 10l11-7 11 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900 leading-none">StudyRoom</div>
              <div className="text-[10px] text-gray-400 mt-0.5 font-medium tracking-wide uppercase">Admin</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4">
          <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-3 mb-2">관리</div>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all mb-0.5 ${
                  isActive ? 'text-blue-800 bg-blue-50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span style={{ color: isActive ? '#1e3a5f' : undefined }}>{item.icon}</span>
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom user area */}
        <div className="px-4 py-4" style={{ borderTop: '1px solid #f1f5f9' }}>
          <div className="flex items-center gap-3 px-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
              style={{ background: 'linear-gradient(135deg, #1e3a5f, #2d5a9e)' }}
            >
              관
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-gray-800 truncate">관리자</div>
              <div className="text-xs text-gray-400 truncate">admin@studyroom.kr</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header
          className="flex items-center justify-between px-6 py-4 shrink-0"
          style={{ background: '#ffffff', borderBottom: '1px solid #e8edf5' }}
        >
          <div className="text-sm text-gray-400">
            <span className="text-gray-300">관리자</span>
            <span className="mx-2 text-gray-200">/</span>
            <span className="text-gray-700 font-medium">스터디룸 관리</span>
          </div>
          <NavLink
            to="/login"
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium text-gray-500 hover:text-red-600 hover:bg-red-50 transition-all"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
            </svg>
            로그아웃
          </NavLink>
        </header>

        <Outlet />
      </div>
    </div>
  )
}
