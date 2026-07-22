import { useState } from 'react'

type Room = {
  id: number
  name: string
  capacity: number
  location: string
  status: 'available' | 'reserved' | 'maintenance'
  amenities: string[]
}

const MOCK_ROOMS: Room[] = [
  { id: 1, name: '세미나실 A', capacity: 8, location: '3층', status: 'available', amenities: ['프로젝터', '화이트보드', 'Wi-Fi'] },
  { id: 2, name: '소회의실 B', capacity: 4, location: '2층', status: 'reserved', amenities: ['TV', 'Wi-Fi'] },
  { id: 3, name: '독서실 C', capacity: 1, location: '4층', status: 'available', amenities: ['Wi-Fi', '콘센트'] },
  { id: 4, name: '그룹스터디룸 D', capacity: 6, location: '2층', status: 'maintenance', amenities: ['프로젝터', 'Wi-Fi', '화이트보드'] },
  { id: 5, name: '세미나실 E', capacity: 10, location: '5층', status: 'available', amenities: ['프로젝터', '화이트보드', 'Wi-Fi', '에어컨'] },
  { id: 6, name: '소회의실 F', capacity: 4, location: '3층', status: 'reserved', amenities: ['TV', 'Wi-Fi', '콘센트'] },
  { id: 7, name: '독서실 G', capacity: 1, location: '1층', status: 'available', amenities: ['Wi-Fi', '콘센트'] },
]

const STATUS_MAP = {
  available: { label: '사용 가능', color: '#16a34a', bg: '#f0fdf4', dot: '#22c55e' },
  reserved: { label: '예약됨', color: '#b45309', bg: '#fffbeb', dot: '#f59e0b' },
  maintenance: { label: '점검 중', color: '#b91c1c', bg: '#fef2f2', dot: '#ef4444' },
}

function StatusBadge({ status }: { status: Room['status'] }) {
  const s = STATUS_MAP[status]
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium" style={{ color: s.color, background: s.bg }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: s.dot }} />
      {s.label}
    </span>
  )
}

export default function AdminRoomsPage() {
  const [rooms] = useState<Room[]>(MOCK_ROOMS)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState<Room['status'] | 'all'>('all')

  const filtered = rooms.filter((r) => {
    const matchSearch = r.name.includes(search) || r.location.includes(search)
    const matchStatus = filterStatus === 'all' || r.status === filterStatus
    return matchSearch && matchStatus
  })

  const counts = {
    total: rooms.length,
    available: rooms.filter((r) => r.status === 'available').length,
    reserved: rooms.filter((r) => r.status === 'reserved').length,
    maintenance: rooms.filter((r) => r.status === 'maintenance').length,
  }

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-6xl mx-auto px-6 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900" style={{ letterSpacing: '-0.02em' }}>스터디룸 관리</h1>
            <p className="text-sm text-gray-500 mt-1">전체 {counts.total}개의 방을 관리합니다</p>
          </div>
          <button
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98]"
            style={{ background: 'linear-gradient(135deg, #1e3a5f 0%, #2d5a9e 100%)', boxShadow: '0 4px 12px rgba(30,58,95,0.3)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            방 추가
          </button>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: '전체', value: counts.total, color: '#2d5a9e', bg: '#eff6ff' },
            { label: '사용 가능', value: counts.available, color: '#16a34a', bg: '#f0fdf4' },
            { label: '예약됨', value: counts.reserved, color: '#b45309', bg: '#fffbeb' },
            { label: '점검 중', value: counts.maintenance, color: '#b91c1c', bg: '#fef2f2' },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl p-5" style={{ background: '#ffffff', border: '1px solid #e8edf5', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
              <div className="text-xs font-medium text-gray-500 mb-1">{s.label}</div>
              <div className="text-3xl font-bold" style={{ color: s.color, letterSpacing: '-0.03em' }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
              </svg>
            </div>
            <input
              type="text" placeholder="방 이름 또는 위치 검색..." value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none transition-all"
              style={{ background: '#fff', border: '1.5px solid #e2e8f0', boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}
            />
          </div>
          <div className="flex gap-2">
            {(['all', 'available', 'reserved', 'maintenance'] as const).map((s) => {
              const labels = { all: '전체', available: '사용 가능', reserved: '예약됨', maintenance: '점검 중' }
              const active = filterStatus === s
              return (
                <button
                  key={s}
                  onClick={() => setFilterStatus(s)}
                  className="px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap"
                  style={{
                    background: active ? '#1e3a5f' : '#fff',
                    color: active ? '#fff' : '#64748b',
                    border: `1.5px solid ${active ? '#1e3a5f' : '#e2e8f0'}`,
                  }}
                >
                  {labels[s]}
                </button>
              )
            })}
          </div>
        </div>

        {/* Table */}
        <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #e8edf5', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e8edf5' }}>
                  {['방 이름', '위치', '수용 인원', '시설', '상태', '관리'].map((h) => (
                    <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-16 text-sm text-gray-400">
                      검색 결과가 없습니다
                    </td>
                  </tr>
                ) : (
                  filtered.map((room, i) => (
                    <tr
                      key={room.id}
                      className="transition-colors hover:bg-blue-50/40"
                      style={{ borderBottom: i < filtered.length - 1 ? '1px solid #f1f5f9' : 'none', background: '#fff' }}
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-sm font-bold"
                            style={{ background: '#eff6ff', color: '#2d5a9e' }}
                          >
                            {room.id}
                          </div>
                          <span className="text-sm font-semibold text-gray-900">{room.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm text-gray-600">{room.location}</td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5 text-sm text-gray-600">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-gray-400">
                            <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                          </svg>
                          {room.capacity}명
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex flex-wrap gap-1">
                          {room.amenities.slice(0, 2).map((a) => (
                            <span key={a} className="px-2 py-0.5 rounded-md text-xs font-medium" style={{ background: '#f1f5f9', color: '#475569' }}>{a}</span>
                          ))}
                          {room.amenities.length > 2 && (
                            <span className="px-2 py-0.5 rounded-md text-xs font-medium" style={{ background: '#f1f5f9', color: '#94a3b8' }}>+{room.amenities.length - 2}</span>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={room.status} />
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1">
                          <button
                            className="p-2 rounded-lg text-gray-400 hover:text-blue-700 hover:bg-blue-50 transition-all"
                            title="수정"
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                          </button>
                          <button
                            className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all"
                            title="삭제"
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                              <path d="M10 11v6M14 11v6M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Table footer */}
          <div className="px-5 py-3.5 flex items-center justify-between" style={{ background: '#f8fafc', borderTop: '1px solid #e8edf5' }}>
            <span className="text-xs text-gray-400">{filtered.length}개 표시 중 (전체 {rooms.length}개)</span>
            <div className="flex items-center gap-1">
              <button className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-white transition-all disabled:opacity-30" disabled>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <span className="px-3 py-1 rounded-lg text-xs font-semibold text-white" style={{ background: '#1e3a5f' }}>1</span>
              <button className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-white transition-all disabled:opacity-30" disabled>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
