import { PHONE, PHONE_URL, STORE_ADDRESS, STORE_HOURS, STORE_CLOSED } from '../data/collections.js'

// Where, when and how to call, set like the foot of an invitation. The labels are there for screen readers.
export default function StoreFacts() {
  return (
    <dl className="store-facts">
      <div><dt className="visually-hidden">Address</dt><dd>{STORE_ADDRESS}</dd></div>
      <div><dt className="visually-hidden">Open</dt><dd>{STORE_HOURS}</dd><dd className="store-facts__closed">{STORE_CLOSED}</dd></div>
      <div><dt className="visually-hidden">Phone</dt><dd className="store-facts__phone"><a href={PHONE_URL}>{PHONE}</a></dd></div>
    </dl>
  )
}
