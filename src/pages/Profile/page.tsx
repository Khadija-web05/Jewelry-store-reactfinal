import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────
interface UserData {
  name: string
  email: string
  phone: string
  address: string
  memberSince: string
}

interface Order {
  id: string
  date: string
  items: string
  total: string
  status: 'Delivered' | 'Processing' | 'Shipped' | 'Cancelled'
}

interface WishlistItem {
  id: number
  name: string
  category: string
  price: string
  image: string
}

type MemberRole = 'Admin' | 'VIP Member' | 'Gold Member' | 'Silver Member' | 'New Member'

interface CommunityMember {
  id: number
  name: string
  email: string
  role: MemberRole
  location: string
  joinDate: string
  orders: number
  reviews: number
  online: boolean
  gradient: string
  isPermanent: boolean
}

// ─────────────────────────────────────────────────────────────────────────────
// PERMANENT DEMO MEMBERS  (always visible, even before login)
// ─────────────────────────────────────────────────────────────────────────────
const PERMANENT_MEMBERS: CommunityMember[] = [
  {
    id: 1,
    name: 'Aisha Khan',
    email: 'aisha.khan@example.com',
    role: 'Admin',
    location: 'Lahore, Pakistan',
    joinDate: 'Jan 2024',
    orders: 24,
    reviews: 18,
    online: true,
    gradient: 'from-[#8b3a4a] to-[#c89b3c]',
    isPermanent: true,
  },
  {
    id: 2,
    name: 'Sara Ahmed',
    email: 'sara.ahmed@example.com',
    role: 'VIP Member',
    location: 'Karachi, Pakistan',
    joinDate: 'Mar 2024',
    orders: 17,
    reviews: 12,
    online: true,
    gradient: 'from-purple-600 to-pink-500',
    isPermanent: true,
  },
  {
    id: 3,
    name: 'Fatima Malik',
    email: 'fatima.malik@example.com',
    role: 'Gold Member',
    location: 'Islamabad, Pakistan',
    joinDate: 'Jun 2024',
    orders: 11,
    reviews: 9,
    online: false,
    gradient: 'from-yellow-500 to-orange-500',
    isPermanent: true,
  },
  {
    id: 4,
    name: 'Maria Hussain',
    email: 'maria.hussain@example.com',
    role: 'Gold Member',
    location: 'Faisalabad, Pakistan',
    joinDate: 'Aug 2024',
    orders: 8,
    reviews: 6,
    online: true,
    gradient: 'from-teal-500 to-cyan-500',
    isPermanent: true,
  },
  {
    id: 5,
    name: 'Zara Ali',
    email: 'zara.ali@example.com',
    role: 'Silver Member',
    location: 'Multan, Pakistan',
    joinDate: 'Oct 2024',
    orders: 5,
    reviews: 4,
    online: false,
    gradient: 'from-blue-500 to-indigo-500',
    isPermanent: true,
  },
  {
    id: 6,
    name: 'Nadia Iqbal',
    email: 'nadia.iqbal@example.com',
    role: 'Silver Member',
    location: 'Peshawar, Pakistan',
    joinDate: 'Dec 2024',
    orders: 3,
    reviews: 2,
    online: true,
    gradient: 'from-rose-500 to-red-400',
    isPermanent: true,
  },
  {
    id: 7,
    name: 'Hina Raza',
    email: 'hina.raza@example.com',
    role: 'New Member',
    location: 'Quetta, Pakistan',
    joinDate: 'Feb 2025',
    orders: 1,
    reviews: 1,
    online: false,
    gradient: 'from-green-500 to-emerald-400',
    isPermanent: true,
  },
  {
    id: 8,
    name: 'Sana Tariq',
    email: 'sana.tariq@example.com',
    role: 'New Member',
    location: 'Sialkot, Pakistan',
    joinDate: 'Apr 2025',
    orders: 2,
    reviews: 0,
    online: true,
    gradient: 'from-fuchsia-500 to-violet-500',
    isPermanent: true,
  },
]

// ─────────────────────────────────────────────────────────────────────────────
// STATIC DATA  (orders / wishlist)
// ─────────────────────────────────────────────────────────────────────────────
const sampleOrders: Order[] = [
  { id: '#ORD-1021', date: 'May 15, 2026', items: 'Gold Ring × 1',        total: '$200', status: 'Delivered'  },
  { id: '#ORD-1018', date: 'May 8, 2026',  items: 'Silver Necklace × 1',  total: '$180', status: 'Shipped'    },
  { id: '#ORD-1005', date: 'Apr 22, 2026', items: 'Classic Bracelet × 2', total: '$320', status: 'Delivered'  },
]

const sampleWishlist: WishlistItem[] = [
  { id: 1, name: 'Diamond Ring',   category: 'Rings',     price: '$450', image: '/images/ring2.jpg'     },
  { id: 2, name: 'Pearl Necklace', category: 'Necklaces', price: '$310', image: '/images/necklace2.jpg' },
  { id: 3, name: 'Gold Bracelet',  category: 'Bracelets', price: '$275', image: '/images/bracelet2.jpg' },
]

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────
function getInitials(name: string): string {
  return name.split(' ').map(w => w.charAt(0).toUpperCase()).slice(0, 2).join('')
}

const statusColor: Record<Order['status'], string> = {
  Delivered:  'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
  Shipped:    'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
  Processing: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
  Cancelled:  'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
}

const roleBadge: Record<MemberRole, string> = {
  'Admin':         'bg-[#8b3a4a] text-white',
  'VIP Member':    'bg-purple-600 text-white',
  'Gold Member':   'bg-yellow-500 text-white',
  'Silver Member': 'bg-gray-400 text-white',
  'New Member':    'bg-green-500 text-white',
}

// ─────────────────────────────────────────────────────────────────────────────
// SHARED TAILWIND STRINGS
// ─────────────────────────────────────────────────────────────────────────────
const inputCls =
  'w-full px-3 py-2 border border-[#d8b6bd] dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 dark:text-white text-sm focus:outline-none focus:border-[#c89b3c] transition-colors duration-200'

const tabBtnCls = (active: boolean) =>
  `px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
    active
      ? 'bg-[#8b3a4a] text-white shadow-sm'
      : 'text-[#5c2d36] dark:text-rose-300 hover:bg-[#f8e8ec] dark:hover:bg-gray-700'
  }`

// ─────────────────────────────────────────────────────────────────────────────
// REUSABLE SUB-COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────
function InfoRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-lg mt-0.5">{icon}</span>
      <div>
        <p className="text-xs text-gray-400 dark:text-gray-500">{label}</p>
        <p className="text-sm font-medium text-[#2b2b2b] dark:text-gray-200">{value}</p>
      </div>
    </div>
  )
}

function SectionCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-2xl p-6 shadow-sm ${className}`}>
      {children}
    </div>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-[#5c2d36] dark:text-rose-300 font-semibold text-base mb-4 pb-3 border-b border-[#d8b6bd] dark:border-gray-600">
      {children}
    </h3>
  )
}

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={`relative w-12 h-6 rounded-full transition-colors duration-200 cursor-pointer focus:outline-none ${on ? 'bg-[#8b3a4a]' : 'bg-gray-300 dark:bg-gray-600'}`}
    >
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${on ? 'translate-x-6' : 'translate-x-0'}`} />
    </button>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// COMMUNITY MEMBER CARD
// ─────────────────────────────────────────────────────────────────────────────
function MemberCard({ member }: { member: CommunityMember }) {
  return (
    <div className="group bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-[#8b3a4a] dark:hover:border-rose-400 hover:-translate-y-1 transition-all duration-300">

      {/* Gradient banner */}
      <div className={`h-16 bg-gradient-to-r ${member.gradient} relative`}>
        {member.isPermanent && (
          <span className="absolute top-2 right-2 bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-medium backdrop-blur-sm">
            ★ Featured
          </span>
        )}
      </div>

      {/* Avatar — overlaps banner */}
      <div className="px-5 pb-5">
        <div className="relative -mt-8 mb-3 flex justify-between items-end">
          <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white text-xl font-bold shadow-lg ring-4 ring-white dark:ring-gray-800 shrink-0`}>
            {getInitials(member.name)}
          </div>
          {/* Online dot */}
          <span className={`flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${member.online ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' : 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400'}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${member.online ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
            {member.online ? 'Online' : 'Offline'}
          </span>
        </div>

        {/* Name + role */}
        <h4 className="font-bold text-[#5c2d36] dark:text-white text-base leading-tight group-hover:text-[#8b3a4a] dark:group-hover:text-rose-300 transition-colors duration-200">
          {member.name}
        </h4>
        <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">{member.email}</p>

        <span className={`inline-block text-xs px-2.5 py-0.5 rounded-full font-semibold mb-3 ${roleBadge[member.role]}`}>
          {member.role}
        </span>

        {/* Meta info */}
        <div className="space-y-1 mb-4">
          <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
            <span>📍</span>{member.location}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
            <span>📅</span>Joined {member.joinDate}
          </p>
        </div>

        {/* Stats row */}
        <div className="flex justify-between border-t border-[#d8b6bd] dark:border-gray-600 pt-3">
          <div className="text-center">
            <p className="text-base font-bold text-[#8b3a4a] dark:text-rose-400">{member.orders}</p>
            <p className="text-xs text-gray-400 dark:text-gray-500">Orders</p>
          </div>
          <div className="w-px bg-[#d8b6bd] dark:bg-gray-600" />
          <div className="text-center">
            <p className="text-base font-bold text-[#8b3a4a] dark:text-rose-400">{member.reviews}</p>
            <p className="text-xs text-gray-400 dark:text-gray-500">Reviews</p>
          </div>
          <div className="w-px bg-[#d8b6bd] dark:bg-gray-600" />
          <div className="text-center">
            <p className="text-base font-bold text-[#8b3a4a] dark:text-rose-400">
              {member.online ? '🟢' : '⚫'}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500">Status</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// TAB: COMMUNITY MEMBERS  (visible even before login)
// ─────────────────────────────────────────────────────────────────────────────
function TabMembers({ loggedInUser }: { loggedInUser: UserData | null }) {
  const [search, setSearch]       = useState('')
  const [roleFilter, setRoleFilter] = useState<MemberRole | 'All'>('All')
  const [statusFilter, setStatusFilter] = useState<'All' | 'Online' | 'Offline'>('All')

  // Build the full list: permanent members + logged-in user (if any, not duplicate)
  const allMembers: CommunityMember[] = (() => {
    const base = [...PERMANENT_MEMBERS]
    if (loggedInUser) {
      const alreadyExists = base.some(
        m => m.email.toLowerCase() === loggedInUser.email.toLowerCase()
      )
      if (!alreadyExists) {
        base.push({
          id: 9999,
          name: loggedInUser.name,
          email: loggedInUser.email,
          role: 'New Member',
          location: loggedInUser.address || 'Pakistan',
          joinDate: loggedInUser.memberSince,
          orders: 3,
          reviews: 1,
          online: true,
          gradient: 'from-[#8b3a4a] to-[#c89b3c]',
          isPermanent: false,
        })
      }
    }
    return base
  })()

  const roles: (MemberRole | 'All')[] = ['All', 'Admin', 'VIP Member', 'Gold Member', 'Silver Member', 'New Member']

  const filtered = allMembers.filter(m => {
    const matchSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase()) ||
      m.location.toLowerCase().includes(search.toLowerCase())
    const matchRole   = roleFilter === 'All' || m.role === roleFilter
    const matchStatus =
      statusFilter === 'All' ||
      (statusFilter === 'Online' && m.online) ||
      (statusFilter === 'Offline' && !m.online)
    return matchSearch && matchRole && matchStatus
  })

  const onlineCount  = allMembers.filter(m => m.online).length
  const offlineCount = allMembers.filter(m => !m.online).length

  return (
    <div className="space-y-5">

      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: '👥', value: allMembers.length, label: 'Total Members', color: 'text-[#8b3a4a] dark:text-rose-400' },
          { icon: '🟢', value: onlineCount,        label: 'Online Now',    color: 'text-green-600 dark:text-green-400' },
          { icon: '⚫', value: offlineCount,       label: 'Offline',       color: 'text-gray-500 dark:text-gray-400'  },
        ].map(s => (
          <div key={s.label} className="bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-xl p-4 text-center shadow-sm">
            <p className="text-xl mb-0.5">{s.icon}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-400 dark:text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Search + filters */}
      <SectionCard>
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search input */}
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name, email or location…"
              className="w-full pl-9 pr-3 py-2 border border-[#d8b6bd] dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 dark:text-white text-sm focus:outline-none focus:border-[#c89b3c] transition-colors duration-200"
            />
          </div>
          {/* Role filter */}
          <select
            value={roleFilter}
            onChange={e => setRoleFilter(e.target.value as MemberRole | 'All')}
            className="px-3 py-2 border border-[#d8b6bd] dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 dark:text-white text-sm focus:outline-none focus:border-[#c89b3c] transition-colors duration-200 cursor-pointer"
          >
            {roles.map(r => <option key={r}>{r}</option>)}
          </select>
          {/* Status filter */}
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value as 'All' | 'Online' | 'Offline')}
            className="px-3 py-2 border border-[#d8b6bd] dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 dark:text-white text-sm focus:outline-none focus:border-[#c89b3c] transition-colors duration-200 cursor-pointer"
          >
            <option>All</option>
            <option>Online</option>
            <option>Offline</option>
          </select>
        </div>

        {/* Active filter chips */}
        {(search || roleFilter !== 'All' || statusFilter !== 'All') && (
          <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-[#d8b6bd] dark:border-gray-600">
            <span className="text-xs text-gray-400 dark:text-gray-500 self-center">Active filters:</span>
            {search && (
              <span className="flex items-center gap-1 bg-[#f8e8ec] dark:bg-gray-700 text-[#8b3a4a] dark:text-rose-300 text-xs px-2.5 py-1 rounded-full">
                "{search}"
                <button onClick={() => setSearch('')} className="hover:text-red-500 cursor-pointer font-bold">×</button>
              </span>
            )}
            {roleFilter !== 'All' && (
              <span className="flex items-center gap-1 bg-[#f8e8ec] dark:bg-gray-700 text-[#8b3a4a] dark:text-rose-300 text-xs px-2.5 py-1 rounded-full">
                {roleFilter}
                <button onClick={() => setRoleFilter('All')} className="hover:text-red-500 cursor-pointer font-bold">×</button>
              </span>
            )}
            {statusFilter !== 'All' && (
              <span className="flex items-center gap-1 bg-[#f8e8ec] dark:bg-gray-700 text-[#8b3a4a] dark:text-rose-300 text-xs px-2.5 py-1 rounded-full">
                {statusFilter}
                <button onClick={() => setStatusFilter('All')} className="hover:text-red-500 cursor-pointer font-bold">×</button>
              </span>
            )}
            <button
              onClick={() => { setSearch(''); setRoleFilter('All'); setStatusFilter('All') }}
              className="text-xs text-red-500 hover:underline cursor-pointer"
            >
              Clear all
            </button>
          </div>
        )}
      </SectionCard>

      {/* Results count */}
      <div className="flex items-center justify-between px-1">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Showing <span className="font-semibold text-[#5c2d36] dark:text-rose-300">{filtered.length}</span> of {allMembers.length} members
        </p>
        {loggedInUser && (
          <span className="text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-3 py-1 rounded-full font-medium">
            ✓ You are logged in
          </span>
        )}
      </div>

      {/* Member cards grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-2xl">
          <p className="text-4xl mb-3">🔍</p>
          <p className="text-[#5c2d36] dark:text-rose-300 font-semibold mb-1">No members found</p>
          <p className="text-gray-400 dark:text-gray-500 text-sm">Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map(member => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// TAB: ACCOUNT DETAILS
// ─────────────────────────────────────────────────────────────────────────────
function TabAccount({ user }: { user: UserData }) {
  const [editing, setEditing] = useState(false)
  const [phone, setPhone]     = useState(user.phone)
  const [address, setAddress] = useState(user.address)
  const [saveMsg, setSaveMsg] = useState(false)

  function save() {
    localStorage.setItem('profilePhone', phone)
    localStorage.setItem('profileAddress', address)
    setSaveMsg(true)
    setEditing(false)
    setTimeout(() => setSaveMsg(false), 2500)
  }

  return (
    <div className="space-y-5">
      {saveMsg && (
        <div className="px-4 py-3 bg-green-100 dark:bg-green-900 border border-green-300 dark:border-green-700 text-green-700 dark:text-green-300 rounded-lg text-sm">
          ✓ Profile updated successfully!
        </div>
      )}

      <SectionCard>
        <div className="flex justify-between items-center mb-5 pb-3 border-b border-[#d8b6bd] dark:border-gray-600">
          <h3 className="text-[#5c2d36] dark:text-rose-300 font-semibold text-base">Account Details</h3>
          {!editing && (
            <button
              onClick={() => setEditing(true)}
              className="text-sm border border-[#8b3a4a] text-[#8b3a4a] dark:text-rose-300 dark:border-rose-300 px-4 py-1.5 rounded-lg hover:bg-[#f8e8ec] dark:hover:bg-gray-700 transition-colors duration-200 cursor-pointer"
            >
              ✎ Edit Profile
            </button>
          )}
        </div>
        <div className="space-y-4">
          <InfoRow icon="👤" label="Full Name"     value={user.name}        />
          <InfoRow icon="📧" label="Email Address" value={user.email}       />
          <InfoRow icon="📅" label="Member Since"  value={user.memberSince} />

          {editing ? (
            <>
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">📞 Phone Number</label>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} className={inputCls} placeholder="+92 300 0000000" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">📍 Address</label>
                <input type="text" value={address} onChange={e => setAddress(e.target.value)} className={inputCls} placeholder="Your city, country" />
              </div>
              <div className="flex gap-3 pt-1">
                <button onClick={save} className="bg-[#8b3a4a] hover:bg-[#c89b3c] text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer">
                  Save Changes
                </button>
                <button onClick={() => setEditing(false)} className="border border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 px-5 py-2 rounded-lg text-sm transition-colors duration-200 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <InfoRow icon="📞" label="Phone"   value={phone   || 'Not set — click Edit Profile'} />
              <InfoRow icon="📍" label="Address" value={address || 'Not set — click Edit Profile'} />
            </>
          )}
        </div>
      </SectionCard>

      {/* Quick navigation */}
      <SectionCard>
        <SectionTitle>Quick Navigation</SectionTitle>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { to: '/',          icon: '🏠', label: 'Home'      },
            { to: '/rings',     icon: '💍', label: 'Rings'     },
            { to: '/necklaces', icon: '📿', label: 'Necklaces' },
            { to: '/bracelets', icon: '✨', label: 'Bracelets' },
            { to: '/cart',      icon: '🛒', label: 'My Cart'   },
            { to: '/reviews',   icon: '⭐', label: 'Reviews'   },
            { to: '/dashboard', icon: '📊', label: 'Dashboard' },
            { to: '/about',     icon: 'ℹ️',  label: 'About'     },
            { to: '/contact',   icon: '💬', label: 'Feedback'  },
          ].map(link => (
            <Link
              key={link.to}
              to={link.to}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-[#d8b6bd] dark:border-gray-600 text-[#5c2d36] dark:text-rose-300 hover:bg-[#f8e8ec] dark:hover:bg-gray-700 hover:border-[#8b3a4a] dark:hover:border-rose-400 transition-all duration-200 no-underline text-sm font-medium"
            >
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </Link>
          ))}
        </div>
      </SectionCard>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// TAB: ORDER HISTORY
// ─────────────────────────────────────────────────────────────────────────────
function TabOrders() {
  return (
    <SectionCard>
      <SectionTitle>Order History</SectionTitle>
      <div className="space-y-4">
        {sampleOrders.map(order => (
          <div
            key={order.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-[#d8b6bd] dark:border-gray-600 hover:border-[#8b3a4a] dark:hover:border-rose-400 transition-colors duration-200"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#f8e8ec] dark:bg-gray-700 flex items-center justify-center text-xl shrink-0">
                📦
              </div>
              <div>
                <p className="font-semibold text-[#5c2d36] dark:text-white text-sm">{order.id}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{order.items}</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">{order.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 sm:flex-col sm:items-end">
              <p className="font-bold text-[#8b3a4a] dark:text-[#c89b3c] text-sm">{order.total}</p>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColor[order.status]}`}>
                {order.status}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 pt-4 border-t border-[#d8b6bd] dark:border-gray-600 flex justify-between items-center">
        <p className="text-xs text-gray-400 dark:text-gray-500">Showing {sampleOrders.length} recent orders</p>
        <Link to="/cart" className="text-sm text-[#8b3a4a] dark:text-rose-300 hover:underline no-underline font-medium">
          View Cart →
        </Link>
      </div>
    </SectionCard>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// TAB: WISHLIST
// ─────────────────────────────────────────────────────────────────────────────
function TabWishlist() {
  const [wishlist, setWishlist] = useState<WishlistItem[]>(sampleWishlist)
  const [removed, setRemoved]   = useState<string | null>(null)

  function removeItem(id: number, name: string) {
    setWishlist(prev => prev.filter(i => i.id !== id))
    setRemoved(name)
    setTimeout(() => setRemoved(null), 2500)
  }

  return (
    <SectionCard>
      <SectionTitle>My Wishlist</SectionTitle>

      {removed && (
        <div className="mb-4 px-4 py-3 bg-green-100 dark:bg-green-900 border border-green-300 dark:border-green-700 text-green-700 dark:text-green-300 rounded-lg text-sm">
          ✓ <strong>{removed}</strong> removed from wishlist.
        </div>
      )}

      {wishlist.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-4xl mb-3">💝</p>
          <p className="text-[#5c2d36] dark:text-rose-300 font-semibold mb-1">Your wishlist is empty</p>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Browse our collections and save items you love.</p>
          <div className="flex justify-center gap-3">
            <Link to="/rings"     className="text-sm text-[#8b3a4a] dark:text-rose-300 hover:underline no-underline font-medium">Rings</Link>
            <Link to="/necklaces" className="text-sm text-[#8b3a4a] dark:text-rose-300 hover:underline no-underline font-medium">Necklaces</Link>
            <Link to="/bracelets" className="text-sm text-[#8b3a4a] dark:text-rose-300 hover:underline no-underline font-medium">Bracelets</Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {wishlist.map(item => (
            <div
              key={item.id}
              className="border border-[#d8b6bd] dark:border-gray-600 rounded-xl overflow-hidden hover:border-[#8b3a4a] dark:hover:border-rose-400 hover:shadow-md transition-all duration-200"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-36 object-cover"
                onError={e => { (e.target as HTMLImageElement).src = 'https://placehold.co/200x144/f8e8ec/8b3a4a?text=💍' }}
              />
              <div className="p-3">
                <p className="font-semibold text-[#5c2d36] dark:text-white text-sm">{item.name}</p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mb-1">{item.category}</p>
                <p className="text-[#8b3a4a] dark:text-[#c89b3c] font-bold text-sm mb-3">{item.price}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => alert(`${item.name} added to cart!`)}
                    className="flex-1 bg-[#8b3a4a] hover:bg-[#c89b3c] text-white text-xs py-1.5 rounded-lg font-semibold transition-colors duration-200 cursor-pointer"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => removeItem(item.id, item.name)}
                    className="px-2.5 py-1.5 border border-red-300 dark:border-red-700 text-red-500 hover:bg-red-50 dark:hover:bg-red-900 rounded-lg text-xs transition-colors duration-200 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </SectionCard>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// TAB: SECURITY
// ─────────────────────────────────────────────────────────────────────────────
function TabSecurity() {
  const [currentPw, setCurrentPw]   = useState('')
  const [newPw, setNewPw]           = useState('')
  const [confirmPw, setConfirmPw]   = useState('')
  const [pwMsg, setPwMsg]           = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [twoFA, setTwoFA]           = useState(false)
  const [emailNotif, setEmailNotif] = useState(true)

  function changePassword() {
    if (!currentPw || !newPw || !confirmPw) {
      setPwMsg({ type: 'error', text: 'Please fill in all password fields.' })
      return
    }
    if (newPw.length < 6) {
      setPwMsg({ type: 'error', text: 'New password must be at least 6 characters.' })
      return
    }
    if (newPw !== confirmPw) {
      setPwMsg({ type: 'error', text: 'New passwords do not match.' })
      return
    }
    setCurrentPw(''); setNewPw(''); setConfirmPw('')
    setPwMsg({ type: 'success', text: 'Password changed successfully!' })
    setTimeout(() => setPwMsg(null), 3000)
  }

  return (
    <div className="space-y-5">
      <SectionCard>
        <SectionTitle>Change Password</SectionTitle>
        {pwMsg && (
          <div className={`mb-4 px-4 py-3 rounded-lg text-sm border ${
            pwMsg.type === 'success'
              ? 'bg-green-100 dark:bg-green-900 border-green-300 dark:border-green-700 text-green-700 dark:text-green-300'
              : 'bg-red-100 dark:bg-red-900 border-red-300 dark:border-red-700 text-red-700 dark:text-red-300'
          }`}>
            {pwMsg.type === 'success' ? '✓' : '✕'} {pwMsg.text}
          </div>
        )}
        <div className="space-y-3 max-w-sm">
          <div>
            <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Current Password</label>
            <input type="password" value={currentPw} onChange={e => setCurrentPw(e.target.value)} className={inputCls} placeholder="••••••••" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">New Password</label>
            <input type="password" value={newPw} onChange={e => setNewPw(e.target.value)} className={inputCls} placeholder="Min. 6 characters" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Confirm New Password</label>
            <input type="password" value={confirmPw} onChange={e => setConfirmPw(e.target.value)} className={inputCls} placeholder="Repeat new password" />
          </div>
          <button
            onClick={changePassword}
            className="bg-[#8b3a4a] hover:bg-[#c89b3c] text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer"
          >
            Update Password
          </button>
        </div>
      </SectionCard>

      <SectionCard>
        <SectionTitle>Security Settings</SectionTitle>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-[#d8b6bd] dark:border-gray-600">
            <div>
              <p className="text-sm font-medium text-[#2b2b2b] dark:text-gray-200">Two-Factor Authentication</p>
              <p className="text-xs text-gray-400 dark:text-gray-500">Add an extra layer of security to your account</p>
            </div>
            <Toggle on={twoFA} onToggle={() => setTwoFA(!twoFA)} />
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-medium text-[#2b2b2b] dark:text-gray-200">Email Notifications</p>
              <p className="text-xs text-gray-400 dark:text-gray-500">Receive order updates and promotions via email</p>
            </div>
            <Toggle on={emailNotif} onToggle={() => setEmailNotif(!emailNotif)} />
          </div>
        </div>
      </SectionCard>

      <SectionCard>
        <SectionTitle>Danger Zone</SectionTitle>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => alert('You have been logged out.')}
            className="border border-[#8b3a4a] text-[#8b3a4a] dark:text-rose-300 dark:border-rose-300 hover:bg-[#f8e8ec] dark:hover:bg-gray-700 px-5 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer"
          >
            🚪 Log Out
          </button>
          <button
            onClick={() => alert('Account deletion request submitted.')}
            className="border border-red-400 text-red-500 hover:bg-red-50 dark:hover:bg-red-900 px-5 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer"
          >
            🗑 Delete Account
          </button>
        </div>
      </SectionCard>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// TAB: PREFERENCES
// ─────────────────────────────────────────────────────────────────────────────
function TabPreferences() {
  const [currency, setCurrency]     = useState('USD')
  const [language, setLanguage]     = useState('English')
  const [newsletter, setNewsletter] = useState(true)
  const [smsAlerts, setSmsAlerts]   = useState(false)
  const [saved, setSaved]           = useState(false)

  function savePrefs() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <SectionCard>
      <SectionTitle>Preferences</SectionTitle>

      {saved && (
        <div className="mb-4 px-4 py-3 bg-green-100 dark:bg-green-900 border border-green-300 dark:border-green-700 text-green-700 dark:text-green-300 rounded-lg text-sm">
          ✓ Preferences saved!
        </div>
      )}

      <div className="space-y-5 max-w-sm">
        <div>
          <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">💱 Currency</label>
          <select value={currency} onChange={e => setCurrency(e.target.value)} className={inputCls}>
            <option>USD</option>
            <option>EUR</option>
            <option>GBP</option>
            <option>PKR</option>
          </select>
        </div>
        <div>
          <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">🌐 Language</label>
          <select value={language} onChange={e => setLanguage(e.target.value)} className={inputCls}>
            <option>English</option>
            <option>Urdu</option>
            <option>Arabic</option>
            <option>French</option>
          </select>
        </div>

        <div className="space-y-3 pt-2 border-t border-[#d8b6bd] dark:border-gray-600">
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Notifications</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#2b2b2b] dark:text-gray-200">Newsletter</p>
              <p className="text-xs text-gray-400 dark:text-gray-500">Weekly deals and new arrivals</p>
            </div>
            <Toggle on={newsletter} onToggle={() => setNewsletter(!newsletter)} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#2b2b2b] dark:text-gray-200">SMS Alerts</p>
              <p className="text-xs text-gray-400 dark:text-gray-500">Order status via text message</p>
            </div>
            <Toggle on={smsAlerts} onToggle={() => setSmsAlerts(!smsAlerts)} />
          </div>
        </div>

        <button
          onClick={savePrefs}
          className="bg-[#8b3a4a] hover:bg-[#c89b3c] text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer"
        >
          Save Preferences
        </button>
      </div>
    </SectionCard>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PROFILE COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
type Tab = 'members' | 'account' | 'orders' | 'wishlist' | 'security' | 'preferences'

const TABS: { id: Tab; icon: string; label: string; requiresLogin?: boolean }[] = [
  { id: 'members',     icon: '👥', label: 'Members'     },
  { id: 'account',     icon: '👤', label: 'Account',     requiresLogin: true },
  { id: 'orders',      icon: '📦', label: 'Orders',      requiresLogin: true },
  { id: 'wishlist',    icon: '💝', label: 'Wishlist',    requiresLogin: true },
  { id: 'security',    icon: '🔒', label: 'Security',    requiresLogin: true },
  { id: 'preferences', icon: '⚙️',  label: 'Preferences', requiresLogin: true },
]

function Profile() {
  const [user, setUser]           = useState<UserData | null>(null)
  const [activeTab, setActiveTab] = useState<Tab>('members')

  useEffect(() => {
    const name  = localStorage.getItem('registeredName')
    const email = localStorage.getItem('registeredEmail')
    if (name && email) {
      const memberSince =
        localStorage.getItem('profileMemberSince') ||
        new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
      if (!localStorage.getItem('profileMemberSince')) {
        localStorage.setItem('profileMemberSince', memberSince)
      }
      setUser({
        name,
        email,
        phone:       localStorage.getItem('profilePhone')   || '',
        address:     localStorage.getItem('profileAddress') || '',
        memberSince,
      })
    }
  }, [])

  // If a login-required tab is active but user logs out, fall back to members
  useEffect(() => {
    if (!user) {
      const tab = TABS.find(t => t.id === activeTab)
      if (tab?.requiresLogin) setActiveTab('members')
    }
  }, [user, activeTab])

  return (
    <div className="min-h-screen bg-[#fff8fa] dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      <Header title="My Profile" subtitle="View and manage your account details." />

      <main className="max-w-6xl mx-auto px-5 py-8">

        {/* ── Hero profile banner (only when logged in) ── */}
        {user && (
          <div className="bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-2xl p-6 shadow-sm mb-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
              {/* Avatar */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#8b3a4a] to-[#c89b3c] flex items-center justify-center text-white text-3xl font-bold shadow-lg ring-4 ring-[#f8e8ec] dark:ring-gray-700 shrink-0">
                {getInitials(user.name)}
              </div>
              {/* Info */}
              <div className="flex-1 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                  <h2 className="text-[#5c2d36] dark:text-rose-300 font-bold text-xl">{user.name}</h2>
                  <span className="flex items-center gap-1 text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-2.5 py-0.5 rounded-full font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    Online
                  </span>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-2">{user.email}</p>
                <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                  <span className="bg-[#f8e8ec] dark:bg-rose-900 text-[#8b3a4a] dark:text-rose-300 text-xs px-3 py-1 rounded-full font-medium">
                    ✓ Verified Member
                  </span>
                  <span className="bg-[#f8e8ec] dark:bg-gray-700 text-[#5c2d36] dark:text-gray-300 text-xs px-3 py-1 rounded-full font-medium">
                    📅 Since {user.memberSince}
                  </span>
                </div>
              </div>
              {/* Mini stats */}
              <div className="flex gap-6 text-center">
                {[
                  { icon: '📦', value: '3', label: 'Orders'  },
                  { icon: '💝', value: '3', label: 'Wishlist' },
                  { icon: '⭐', value: '1', label: 'Reviews'  },
                ].map(s => (
                  <div key={s.label}>
                    <p className="text-lg">{s.icon}</p>
                    <p className="text-lg font-bold text-[#8b3a4a] dark:text-rose-400">{s.value}</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Guest banner (not logged in) ── */}
        {!user && (
          <div className="bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-2xl p-5 shadow-sm mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700 flex items-center justify-center text-white text-2xl font-bold shadow shrink-0">
                ?
              </div>
              <div>
                <p className="font-bold text-[#5c2d36] dark:text-rose-300 text-base">Guest Visitor</p>
                <p className="text-gray-400 dark:text-gray-500 text-sm">You are browsing as a guest. Log in to access your profile.</p>
              </div>
            </div>
            <div className="flex gap-3 shrink-0">
              <Link to="/login"    className="bg-[#8b3a4a] hover:bg-[#c89b3c] text-white px-5 py-2 rounded-lg no-underline text-sm font-semibold transition-colors duration-200">Login</Link>
              <Link to="/register" className="border border-[#8b3a4a] text-[#8b3a4a] dark:text-rose-300 dark:border-rose-300 hover:bg-[#f8e8ec] dark:hover:bg-gray-700 px-5 py-2 rounded-lg no-underline text-sm font-semibold transition-colors duration-200">Register</Link>
            </div>
          </div>
        )}

        {/* ── Tab bar ── */}
        <div className="flex gap-2 overflow-x-auto pb-1 mb-6">
          {TABS.map(tab => {
            const locked = tab.requiresLogin && !user
            return (
              <button
                key={tab.id}
                onClick={() => !locked && setActiveTab(tab.id)}
                title={locked ? 'Login required' : undefined}
                className={`${tabBtnCls(activeTab === tab.id)} ${locked ? 'opacity-40 cursor-not-allowed' : ''}`}
              >
                <span className="mr-1.5">{tab.icon}</span>
                {tab.label}
                {locked && <span className="ml-1 text-xs">🔒</span>}
              </button>
            )
          })}
        </div>

        {/* ── Tab content ── */}
        {activeTab === 'members'     && <TabMembers loggedInUser={user} />}
        {activeTab === 'account'     && user && <TabAccount user={user} />}
        {activeTab === 'orders'      && user && <TabOrders />}
        {activeTab === 'wishlist'    && user && <TabWishlist />}
        {activeTab === 'security'    && user && <TabSecurity />}
        {activeTab === 'preferences' && user && <TabPreferences />}

      </main>

      <Footer />
    </div>
  )
}

export default Profile
