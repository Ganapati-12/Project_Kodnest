import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { areAllTestsPassed } from '../utils/testChecklist'
import { getProjectStatus } from '../utils/projectStatus'

export default function ShipPage() {
  const unlocked = useMemo(() => areAllTestsPassed(), [])
  const status = useMemo(() => getProjectStatus(), [])

  if (!unlocked) {
    return (
      <div className="kn-page-content">
        <h1 className="kn-heading-1">Ship</h1>
        <div className="kn-ship-locked">
          <p className="kn-ship-locked__title">Ship is locked</p>
          <p className="kn-ship-locked__text">
            Complete all 10 items on the Test Checklist to unlock this page.
          </p>
          <Link to="/jt/07-test" className="kn-btn kn-btn-primary">
            Go to Test Checklist
          </Link>
        </div>
      </div>
    )
  }

  const isShipped = status === 'Shipped'

  return (
    <div className="kn-page-content">
      <h1 className="kn-heading-1">Ship</h1>
      <div className="kn-ship-unlocked">
        {isShipped && (
          <p className="kn-proof-shipped-msg">Project 1 Shipped Successfully.</p>
        )}
        <p className="kn-ship-unlocked__title">All tests passed. Ready to ship.</p>
        <p className="kn-ship-unlocked__text">
          You have verified the built-in checklist. Proceed with your release process.
        </p>
        <Link to="/jt/proof" className="kn-btn kn-btn-secondary">
          Proof & Submission
        </Link>
      </div>
    </div>
  )
}
