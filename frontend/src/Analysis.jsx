
import './Analysis.css'

function Analysis({
  website,
  category,
  onCancel,
  onPreview
}) {
  const stages = [
    'Connecting to your website',
    'Extracting website information',
    'Evaluating customer buying factors',
    'Comparing reference websites',
    'Generating recommendations'
  ]

  return (
    <div className="analysis-page">

      <header className="analysis-header">
        <span className="analysis-brand">▥ StoreInsight</span>
        <button onClick={onCancel} className="cancel-btn">
          Back to home
        </button>
      </header>

      <main className="analysis-main">
        <div className="analysis-panel">

          <div className="analysis-spinner"></div>

          <span className="analysis-label">
            WEBSITE INTELLIGENCE
          </span>

          <h1>Analyzing your website</h1>

          <div className="analysis-website">
            {website}
          </div>

          <p className="analysis-category">{category}</p>

          <p className="analysis-description">
            Examining your store to uncover insights
            and opportunities for improvement.
          </p>

          <div className="analysis-progress">
            <div className="analysis-progress-fill"></div>
          </div>

          <div className="analysis-stages">
            <h3>Analysis process</h3>

            {stages.map((stage, index) => (
              <div className="analysis-stage" key={stage}>
                <span className="stage-number">
                  {index + 1}
                </span>
                <span>{stage}</span>
              </div>
            ))}
          </div>

          <p className="analysis-notice">
            Preview mode — live analysis will begin
            when the intelligence engine is connected.
          </p>

          <button
            className="preview-report-btn"
            onClick={onPreview}
            >
            View demonstration report
          </button>

          <button className="cancel-btn" onClick={onCancel}>
            Cancel analysis
          </button>

        </div>
      </main>

      <footer className="analysis-footer">
        © 2026 StoreInsight. All rights reserved.
      </footer>

    </div>
  )
}

export default Analysis
