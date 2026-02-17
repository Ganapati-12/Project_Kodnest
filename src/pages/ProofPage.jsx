import { Link } from 'react-router-dom'

export default function ProofPage() {
  return (
    <div className="kn-page-content">
      <h1 className="kn-heading-1">Proof</h1>
      <div className="kn-empty-state">
        <p className="kn-empty-state__title">Artifact collection</p>
        <p className="kn-empty-state__text">
          Placeholder for proof and artifact collection. Will be built in a later step.
        </p>
        <p className="kn-empty-state__action">
          <Link to="/jt/07-test" className="kn-btn kn-btn-secondary">
            Run test checklist
          </Link>
          {' '}
          <Link to="/jt/proof" className="kn-btn kn-btn-secondary">
            Proof & Submission
          </Link>
        </p>
      </div>
    </div>
  )
}
