import { PHONE, PHONE_URL, STORE_ADDRESS, STORE_HOURS, STORE_CLOSED } from '../data/collections.js'

// Where, when and how to call: said plainly on the page, so nobody has to ask.
export default function StoreFacts() {
  return (
    <dl className="store-facts">
      <div><dt>Address</dt><dd>{STORE_ADDRESS}</dd></div>
      <div><dt>Open</dt><dd>{STORE_HOURS}<br />{STORE_CLOSED}</dd></div>
      <div><dt>Phone</dt><dd><a href={PHONE_URL}>{PHONE}</a></dd></div>
    </dl>
  )
}
