import { Bell, CheckCircle2, Inbox, WalletCards } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useDemoStore } from '../../store/useDemoStore'
import { formatDateTime } from '../../utils/formatters'

export default function Notifications() {
  const navigate = useNavigate()
  const notifications = useDemoStore((state) => state.notifications)
  const markRead = useDemoStore((state) => state.markNotificationRead)
  function openNotification(notification) {
    markRead(notification.id)
    navigate(`/beneficiary/applications/${notification.applicationId}`)
  }
  return (
    <section className="page-pad">
      <p className="eyebrow">Mock notifications</p>
      <h1 className="mt-1 text-2xl font-extrabold">Application updates</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">Created locally in this browser. No SMS, email, push, or eMessage delivery occurred.</p>
      {notifications.length === 0 ? (
        <div className="card mt-6 py-10 text-center"><Inbox className="mx-auto text-slate-300" size={38} /><p className="mt-3 font-bold">No updates yet</p><p className="mt-1 text-sm text-slate-500">Application and reviewer events will appear here.</p></div>
      ) : <div className="mt-6 space-y-3">{[...notifications].reverse().map((notification) => {
        const Icon = notification.type === 'disbursement' ? WalletCards : notification.type === 'submission' ? CheckCircle2 : Bell
        return <button type="button" key={notification.id} onClick={() => openNotification(notification)} className={`card flex w-full gap-3 text-left transition hover:border-blue-300 ${notification.read ? 'opacity-75' : 'border-blue-200 bg-blue-50/50'}`}><span className={`grid size-11 shrink-0 place-items-center rounded-full ${notification.type === 'disbursement' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-civic-600'}`}><Icon size={21} /></span><span className="min-w-0 flex-1"><span className="flex items-start justify-between gap-2"><strong className="text-sm">{notification.title}</strong>{!notification.read && <span className="mt-1 size-2 shrink-0 rounded-full bg-civic-600" aria-label="Unread" />}</span><span className="mt-1 block text-sm leading-relaxed text-slate-600">{notification.message}</span><span className="mt-2 block text-xs text-slate-500">{formatDateTime(notification.createdAt)} · Mock notification</span></span></button>
      })}</div>}
    </section>
  )
}
