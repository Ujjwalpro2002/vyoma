import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { PAYMENT_LINKS, PAYMENT_URL } from '../config'
import { useLanguage } from '../i18n/LanguageContext'

export default function PaymentButton({
  linkKey = 'fullReport',
  children,
  className = 'btn btn-oxide btn-lg',
  showNote = true,
}) {
  const { t } = useLanguage()
  const [showConfigNote, setShowConfigNote] = useState(false)
  const href = PAYMENT_LINKS[linkKey] || PAYMENT_URL

  if (href) {
    return (
      <a className={className} href={href} target="_blank" rel="noopener noreferrer">
        <span>{children}</span>
        <ArrowUpRight size={15} strokeWidth={1.5} />
      </a>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <button type="button" className={className} onClick={() => setShowConfigNote((v) => !v)}>
        <span>{children}</span>
        <ArrowUpRight size={15} strokeWidth={1.5} />
      </button>
      {showConfigNote && showNote && (
        <span className="mono-sm" style={{ color: '#e08a72' }}>
          {t.common.noPaymentLink}
        </span>
      )}
    </div>
  )
}
