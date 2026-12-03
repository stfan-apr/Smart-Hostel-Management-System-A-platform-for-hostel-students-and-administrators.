
import { useState, type FormEvent } from 'react';
import {
  Home,
  WashingMachine,
  CalendarDays,
  MessageSquare,
  Utensils,
  Bell,
  Search,
  Package,
  Leaf,
  Users,
  ClipboardList,
  Plus,
  X,
  Menu,
  CheckCircle2,
  ArrowUpRight,
  Clock3,
  MapPin,
  Sparkles,
  ChevronRight,
  Sun,
  BookOpen,
  Coffee,
  CircleHelp,
  Settings,
  LayoutGrid
} from 'lucide-react';

type Entry = {
  id: number;
  title: string;
  detail: string;
  status: string;
};

const modules = [
  'Laundry',
  'Bookings',
  'Complaints',
  'Mess & Food',
  'Notices',
  'Lost & Found',
  'Marketplace',
  'Parcels',
  'Events',
  'Reminders',
  'Sustainability'
];

const icons = [
  WashingMachine,
  CalendarDays,
  MessageSquare,
  Utensils,
  Bell,
  Search,
  Users,
  Package,
  CalendarDays,
  ClipboardList,
  Leaf
];

const initialData: Record<string, Entry[]> = {
  Laundry: [
    {
      id: 1,
      title: 'Washing Machine A',
      detail: '2 students ahead · Estimated wait 30 min',
      status: 'Waiting'
    }
  ],
  Bookings: [
    {
      id: 2,
      title: 'Study Room 2',
      detail: 'Today · 4:00 PM – 5:00 PM',
      status: 'Confirmed'
    }
  ],
  Complaints: [
    {
      id: 3,
      title: 'Wi-Fi connectivity',
      detail: 'Block B · Common area',
      status: 'In progress'
    }
  ],
  'Mess & Food': [
    {
      id: 4,
      title: 'Dinner menu',
      detail: 'Chapati, dal, rice and vegetables',
      status: 'Published'
    }
  ],
  Notices: [
    {
      id: 5,
      title: 'Water maintenance',
      detail: 'Block A · 10:00 AM to 12:00 PM',
      status: 'Important'
    }
  ],
  'Lost & Found': [
    {
      id: 6,
      title: 'Blue water bottle',
      detail: 'Found near library study area',
      status: 'Awaiting claim'
    }
  ],
  Marketplace: [
    {
      id: 7,
      title: 'Engineering mathematics book',
      detail: 'Available for borrowing · Block C',
      status: 'Open'
    }
  ],
  Parcels: [
    {
      id: 8,
      title: 'Parcel #SS-1042',
      detail: 'Available at reception',
      status: 'Ready for pickup'
    }
  ],
  Events: [
    {
      id: 9,
      title: 'Inter-hostel badminton',
      detail: 'Sports court · Saturday',
      status: 'Registration open'
    }
  ],
  Reminders: [
    {
      id: 10,
      title: 'Return library book',
      detail: 'Personal reminder',
      status: 'Pending'
    }
  ],
  Sustainability: [
    {
      id: 11,
      title: 'Report leaking tap',
      detail: 'Block A · Floor 2',
      status: 'Submitted'
    }
  ]
};

export default function App() {
  const [role, setRole] = useState('Student');
  const [page, setPage] = useState('Overview');
  const [data, setData] = useState<Record<string, Entry[]>>(initialData);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(false);
  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');
  const [toast, setToast] = useState('');

  const list = data[page] ?? [];

  const filtered = list.filter((item) =>
    `${item.title} ${item.detail}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(''), 2500);
  }

  function go(nextPage: string) {
    setPage(nextPage);
    setSearch('');

    document.querySelector('.sidebar')?.classList.remove('open');
  }

  function addRecord(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    const newRecord: Entry = {
      id: Date.now(),
      title: title.trim(),
      detail: detail.trim() || 'Added just now',
      status: 'New'
    };

    setData((current) => ({
      ...current,
      [page]: [newRecord, ...(current[page] ?? [])]
    }));

    setTitle('');
    setDetail('');
    setModal(false);
    notify('Record added successfully');
  }

  function updateStatus(id: number) {
    setData((current) => ({
      ...current,
      [page]: (current[page] ?? []).map((item) =>
        item.id === id
          ? {
              ...item,
              status:
                item.status === 'Completed'
                  ? 'In progress'
                  : 'Completed'
            }
          : item
      )
    }));
  }

  return (
    <div className="app-shell">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="brand">
        <div className="brand-mark">
  <img
    src="/staysphere-logo.png"
    alt="StaySphere"
    
  />
</div>
          <div>
            <strong>StaySphere</strong>
            <small>HOSTEL, SIMPLIFIED</small>
          </div>
        </div>

        <div className="side-scroll">

          <p className="nav-label">WORKSPACE</p>

          <button
            className={`nav-item ${page === 'Overview' ? 'active' : ''}`}
            onClick={() => go('Overview')}
          >
            <Home />
            <span>Overview</span>
          </button>

          <p className="nav-label">HOSTEL SERVICES</p>

          {modules.map((module, index) => {
            const Icon = icons[index];

            return (
              <button
                key={module}
                className={`nav-item ${page === module ? 'active' : ''}`}
                onClick={() => go(module)}
              >
                <Icon />
                <span>{module}</span>

                {module === 'Notices' && <i className="nav-dot" />}
              </button>
            );
          })}

        </div>

        <div className="sidebar-bottom">

          <div className="help-card">
            <div className="help-icon">
              <CircleHelp size={17} />
            </div>

            <div>
              <b>Need a hand?</b>
              <small>Visit the help centre</small>
            </div>

            <ArrowUpRight size={15} />
          </div>

          <div className="user-profile">

            <div className="avatar">
              {role === 'Student' ? 'ST' : 'AD'}
            </div>

            <div className="user-meta">
              <b>Demo {role}</b>
              <small>{role} account</small>
            </div>

            <button
              className="profile-more"
              title="Switch role"
              onClick={() =>
                setRole(role === 'Student' ? 'Administrator' : 'Student')
              }
            >
              <Settings size={17} />
            </button>

          </div>

        </div>
      </aside>

      {/* MAIN CONTENT */}

      <main className="main-area">

        <header className="topbar">

          <div className="top-left">

            <button
              className="hamb"
              onClick={() => {
                document.querySelector('.sidebar')?.classList.toggle('open');
              }}
            >
              <Menu />
            </button>

            <div className="breadcrumbs">
              <span>Workspace</span>
              <i>/</i>
              <b>{page}</b>
            </div>

          </div>

          <div className="top-right">

            <span className="date-chip">
              <Sun size={15} />
              Wednesday, December 2
            </span>

            <div className="role-switch">
              <span>View as</span>

              <select
                value={role}
                onChange={(event) => setRole(event.target.value)}
              >
                <option value="Student">Student</option>
                <option value="Administrator">Administrator</option>
              </select>
            </div>

            <div className="top-avatar">
              {role === 'Student' ? 'ST' : 'AD'}
            </div>

          </div>
        </header>

        <section className="page-content">

          {/* PAGE HEADING */}

          <div className="page-heading">

            <div>

              <div className="eyebrow">
                <span className="eyebrow-line" />

                {page === 'Overview'
                  ? 'YOUR CAMPUS, AT A GLANCE'
                  : 'STAY ON TOP OF YOUR HOSTEL LIFE'}
              </div>

              <h1>
                {page === 'Overview' ? 'Good evening' : page}
                {page === 'Overview' && <span> ✦</span>}
              </h1>

              <p>
                {page === 'Overview'
                  ? 'A little more organised, a little less stressful. Welcome back.'
                  : `Everything happening with your ${page.toLowerCase()}, in one place.`}
              </p>

            </div>

            {page !== 'Overview' && (
              <button
                className="primary-btn"
                onClick={() => setModal(true)}
              >
                <Plus size={17} />
                Add new
              </button>
            )}

          </div>

          {toast && (
            <div className="toast">
              <CheckCircle2 size={17} />
              {toast}
            </div>
          )}

          {/* DASHBOARD */}

          {page === 'Overview' ? (

            <>

              <section className="welcome-banner">

                <div className="welcome-copy">

                  <div className="banner-tag">
                    <Sparkles size={13} />
                    YOUR HOSTEL, YOUR SPACE
                  </div>

                  <h2>
                    Make room for
                    <br />
                    <em>what matters.</em>
                  </h2>

                  <p>
                    All the little things that make hostel life easier,
                    together in one place.
                  </p>

                  <button
                    className="banner-btn"
                    onClick={() => go('Laundry')}
                  >
                    Explore services
                    <ArrowUpRight size={16} />
                  </button>

                </div>

                <div className="banner-art" aria-hidden="true">

                  <div className="art-orbit orbit-one" />
                  <div className="art-orbit orbit-two" />
                  <div className="art-sun" />

                  <div className="art-window">
                    <div />
                    <div />
                    <div />
                    <div />
                  </div>

                  <div className="art-plant">
                    <i />
                    <i />
                    <i />
                    <b />
                  </div>

                  <div className="art-book book-one" />
                  <div className="art-book book-two" />

                  <div className="art-lamp">
                    <i />
                    <b />
                  </div>

                  <div className="art-caption">
                    A BETTER DAY STARTS HERE
                  </div>

                </div>

                <div className="banner-stamp">
                  <span>✳</span>
                  <small>
                    LIVE
                    <br />
                    BETTER
                  </small>
                </div>

              </section>

              {/* STATISTICS */}

              <div className="section-heading">

                <div>
                  <h2>Your snapshot</h2>
                  <p>The essentials, without the extra searching.</p>
                </div>

                <button
                  className="text-link"
                  onClick={() => go('Bookings')}
                >
                  View activity
                  <ArrowUpRight size={15} />
                </button>

              </div>

              <div className="stats-grid">

                {[
                  {
                    label: 'Active laundry queue',
                    value: '03',
                    note: 'Across 2 machines',
                    icon: WashingMachine,
                    tone: 'peach',
                    trend: 'Live'
                  },
                  {
                    label: 'Upcoming bookings',
                    value: '02',
                    note: 'Next: Study Room 2',
                    icon: CalendarDays,
                    tone: 'lavender',
                    trend: 'Today'
                  },
                  {
                    label: 'Open complaints',
                    value: '05',
                    note: '1 needs attention',
                    icon: MessageSquare,
                    tone: 'mint',
                    trend: 'Tracking'
                  },
                  {
                    label: 'Parcels to collect',
                    value: '01',
                    note: 'Waiting at reception',
                    icon: Package,
                    tone: 'butter',
                    trend: 'Ready'
                  }
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <article className="stat-card" key={item.label}>

                      <div className="stat-top">

                        <div className={`stat-icon ${item.tone}`}>
                          <Icon size={19} />
                        </div>

                        <span className="stat-trend">
                          {item.trend}
                        </span>

                      </div>

                      <div className="stat-value">
                        {item.value}
                      </div>

                      <b>{item.label}</b>
                      <small>{item.note}</small>

                    </article>
                  );
                })}

              </div>

              {/* QUICK ACTIONS AND ACTIVITIES */}

              <div className="dashboard-grid">

                <section className="surface quick-panel">

                  <div className="section-heading compact">

                    <div>
                      <h2>Quick actions</h2>
                      <p>Jump straight into what you need.</p>
                    </div>

                    <div className="round-icon">
                      <LayoutGrid size={17} />
                    </div>

                  </div>

                  <div className="action-grid">

                    {[
                      {
                        name: 'Join laundry queue',
                        desc: 'Find an available machine',
                        icon: WashingMachine,
                        tone: 'peach',
                        page: 'Laundry'
                      },
                      {
                        name: 'Book a facility',
                        desc: 'Reserve a shared space',
                        icon: CalendarDays,
                        tone: 'lavender',
                        page: 'Bookings'
                      },
                      {
                        name: 'Raise a complaint',
                        desc: 'Let the team know',
                        icon: MessageSquare,
                        tone: 'mint',
                        page: 'Complaints'
                      },
                      {
                        name: 'Check today’s menu',
                        desc: 'See what’s cooking',
                        icon: Utensils,
                        tone: 'butter',
                        page: 'Mess & Food'
                      }
                    ].map((item) => {
                      const Icon = item.icon;

                      return (
                        <button
                          className="action-tile"
                          key={item.name}
                          onClick={() => go(item.page)}
                        >

                          <div className={`action-icon ${item.tone}`}>
                            <Icon size={20} />
                          </div>

                          <div>
                            <b>{item.name}</b>
                            <small>{item.desc}</small>
                          </div>

                          <ChevronRight size={17} />

                        </button>
                      );
                    })}

                  </div>

                </section>

                <section className="surface activity-panel">

                  <div className="section-heading compact">

                    <div>
                      <h2>Coming up</h2>
                      <p>Your next hostel activities.</p>
                    </div>

                    <span className="mini-pill">Today</span>

                  </div>

                  <div className="activity-item">

                    <div className="activity-time">
                      <b>04:00</b>
                      <small>PM</small>
                    </div>

                    <div className="activity-mark orange-mark">
                      <BookOpen size={17} />
                    </div>

                    <div className="activity-info">
                      <b>Study Room 2</b>
                      <small>
                        <Clock3 size={12} />
                        4:00 PM – 5:00 PM
                      </small>
                    </div>

                    <span className="status-pill confirmed">
                      Booked
                    </span>

                  </div>

                  <div className="activity-item">

                    <div className="activity-time">
                      <b>06:30</b>
                      <small>PM</small>
                    </div>

                    <div className="activity-mark green-mark">
                      <Coffee size={17} />
                    </div>

                    <div className="activity-info">
                      <b>Dinner at the mess</b>
                      <small>
                        <MapPin size={12} />
                        Main dining hall
                      </small>
                    </div>

                    <span className="status-pill upcoming">
                      Upcoming
                    </span>

                  </div>

                  <button
                    className="activity-link"
                    onClick={() => go('Bookings')}
                  >
                    See all activity
                    <ArrowUpRight size={14} />
                  </button>

                </section>

              </div>

              {/* NOTICE */}

              <section className="notice-strip">

                <div className="notice-symbol">
                  <Bell size={18} />
                </div>

                <div>
                  <b>A quick hostel update</b>
                  <p>
                    Water maintenance in Block A · 10:00 AM to 12:00 PM
                  </p>
                </div>

                <button onClick={() => go('Notices')}>
                  Read notice
                  <ArrowUpRight size={14} />
                </button>

              </section>

            </>

          ) : (

            /* MODULE PAGES */

            <section className="surface records-panel">

              <div className="records-head">

                <div>

                  <div className="eyebrow">
                    <span className="eyebrow-line" />
                    YOUR WORKSPACE
                  </div>

                  <h2>{page} overview</h2>

                  <p>
                    {list.length} demo record{list.length === 1 ? '' : 's'}
                    {' '}in this section
                  </p>

                </div>

                <label className="search-box">
                  <Search size={17} />

                  <input
                    placeholder="Search records..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </label>

              </div>

              {filtered.length > 0 ? (

                filtered.map((item) => (

                  <div className="record-row" key={item.id}>

                    <div className="record-symbol">
                      <ClipboardList size={19} />
                    </div>

                    <div className="record-main">
                      <b>{item.title}</b>
                      <p>{item.detail}</p>
                    </div>

                    <span
                      className={`record-status ${item.status
                        .toLowerCase()
                        .replace(/ /g, '-')}`}
                    >
                      {item.status}
                    </span>

                    <button
                      className="outline-btn"
                      onClick={() => updateStatus(item.id)}
                    >
                      Update status
                    </button>

                  </div>

                ))

              ) : (

                <div className="empty-state">

                  <div>
                    <Search size={25} />
                  </div>

                  <b>No matching records</b>

                  <p>
                    Try another search or add a new item to get started.
                  </p>

                </div>

              )}

            </section>

          )}

          <footer>
            <span>© 2026 StaySphere</span>

            <span>
              Made for better hostel living
              <span className="footer-heart"> ✳</span>
            </span>
          </footer>

        </section>
      </main>

      {/* ADD RECORD MODAL */}

      {modal && (

        <div className="modal-backdrop">

          <form className="modal" onSubmit={addRecord}>

            <div className="modal-head">

              <div>
                <div className="eyebrow">NEW ENTRY</div>
                <h3>Add to {page}</h3>
              </div>

              <button
                type="button"
                className="close-btn"
                onClick={() => setModal(false)}
              >
                <X size={19} />
              </button>

            </div>

            <label>
              Title

              <input
                required
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Give it a clear title"
              />
            </label>

            <label>
              Details

              <textarea
                value={detail}
                onChange={(event) => setDetail(event.target.value)}
                placeholder="Add location, time or useful details"
              />
            </label>

            <div className="modal-actions">

              <button
                type="button"
                className="secondary-btn"
                onClick={() => setModal(false)}
              >
                Cancel
              </button>

              <button type="submit" className="primary-btn">
                <Plus size={16} />
                Create record
              </button>

            </div>

          </form>

        </div>

      )}

    </div>
  );
}
