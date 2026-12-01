
import './Report.css'

function Report({ website, category, data, onRestart }) {

  const sections = [
    ['overview', 'Overview'],
    ['findings', 'Website Findings'],
    ['insights', 'Customer Insights'],
    ['products', 'Product Intelligence'],
    ['technical', 'Technical Assessment'],
    ['references', 'Reference Websites'],
    ['recommendations', 'Recommendations'],
    ['limitations', 'Limitations']
  ]

  const allChecks = data.categories.flatMap(
    category => category.checks
  )

  const detected = allChecks.filter(
    check => check.status === 'Detected'
  ).length

  const notDetected = allChecks.filter(
    check => check.status === 'Not detected'
  ).length

  const evaluated = detected + notDetected

  const score = allChecks.reduce(
    (total, check) =>
      total + (check.status === 'Detected' ? check.points : 0),
    0
  )

  const maxScore = allChecks.reduce(
    (total, check) => total + check.points,
    0
  )

  const scoreAvailable = evaluated === allChecks.length
    && maxScore > 0

  function statusClass(status) {
    return status.toLowerCase().replaceAll(' ', '-')
  }

  return (
    <div className="report-page">

      <header className="report-header">
        <div className="report-brand">
          ▥ StoreInsight
        </div>

        <button
          className="report-primary-btn"
          onClick={onRestart}
        >
          New analysis
        </button>
      </header>

      <div className="report-layout">

        <aside className="report-sidebar">
          <p>INTELLIGENCE REPORT</p>

          <nav>
            {sections.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
        </aside>

        <main className="report-main">

          <div className="report-intro">
            <span className="report-eyebrow">
              WEBSITE INTELLIGENCE
            </span>

            <h1>Website Intelligence Report</h1>

            <p>{website}</p>
            <p>{category}</p>
          </div>

          {data.isDemo && (
            <div className="report-demo">
              Demonstration report — website findings
              and recommendations are sample data,
              not results from a live website analysis.
            </div>
          )}

          {/* ANALYSIS OVERVIEW */}

          <section
            id="overview"
            className="report-section"
          >
            <h2>Analysis overview</h2>

            <p className="report-description">
              A summary of your website assessment.
            </p>

            <div className="report-overview-grid">

              <div className="report-score-card">
                <div
                  className="report-score-ring"
                  style={{
                    '--score': scoreAvailable
                      ? `${score / maxScore * 100}%`
                      : '0%'
                  }}
                >
                  <div className="report-score-inner">
                    <strong>
                      {scoreAvailable ? score : 'N/A'}
                    </strong>
                    <span>
                      {scoreAvailable
                        ? `out of ${maxScore}`
                        : 'Incomplete'}
                    </span>
                  </div>
                </div>

                <h3>Website assessment score</h3>

                <p>
                  Based on survey-informed
                  website feature checks.
                </p>
              </div>

              <div className="report-metrics">

                <div className="report-metric">
                  <strong>{evaluated}</strong>
                  <span>Checks performed</span>
                </div>

                <div className="report-metric">
                  <strong>{detected}</strong>
                  <span>Features detected</span>
                </div>

                <div className="report-metric">
                  <strong>{notDetected}</strong>
                  <span>Features not detected</span>
                </div>

                <div className="report-metric">
                  <strong>
                    {data.coverage.pagesScanned}
                  </strong>
                  <span>Pages scanned</span>
                </div>

              </div>
            </div>

            <div className="report-breakdown">

              {data.categories.map(item => {
                const categoryScore = item.checks.reduce(
                  (total, check) =>
                    total + (
                      check.status === 'Detected'
                        ? check.points
                        : 0
                    ),
                  0
                )

                const complete = item.checks.every(
                  check => ['Detected', 'Not detected']
                    .includes(check.status)
                )

                return (
                  <div
                    className="report-breakdown-item"
                    key={item.name}
                  >
                    <div className="report-between">
                      <span>{item.name}</span>

                      <strong>
                        {complete
                          ? `${categoryScore}/${item.maxScore}`
                          : 'Incomplete'}
                      </strong>
                    </div>

                    <div className="report-track">
                      <div
                        className="report-track-fill"
                        style={{
                          width: complete
                            ? `${categoryScore / item.maxScore * 100}%`
                            : '0%'
                        }}
                      />
                    </div>
                  </div>
                )
              })}

            </div>
          </section>

          {/* WEBSITE FINDINGS */}

          <section
            id="findings"
            className="report-section"
          >
            <h2>Detailed website findings</h2>

            <p className="report-description">
              Individual assessment checks
              and supporting evidence.
            </p>

            {data.categories.map(item => (
              <div
                className="report-finding-group"
                key={item.name}
              >
                <h3>{item.name}</h3>

                {item.checks.map(check => (
                  <div
                    className="report-finding"
                    key={check.name}
                  >
                    <div>
                      <h4>{check.name}</h4>
                      <p>{check.evidence}</p>
                    </div>

                    <span className={
                      `report-status ${statusClass(check.status)}`
                    }>
                      {check.status}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </section>

          {/* CUSTOMER INSIGHTS */}

          <section
            id="insights"
            className="report-section"
          >
            <h2>Customer-informed insights</h2>

            <p className="report-description">
              Customer preferences identified
              through our consumer research.
            </p>

            <div className="report-survey-summary">
              <div>
                <strong>276</strong>
                <span>Survey respondents</span>
              </div>

              <div>
                <strong>234</strong>
                <span>Active online shoppers</span>
              </div>
            </div>

            {data.surveyInsights.map(item => (
              <div
                className="report-insight"
                key={item.factor}
              >
                <div className="report-between">
                  <h3>{item.factor}</h3>
                  <strong>{item.mentions} mentions</strong>
                </div>

                <div className="report-track">
                  <div
                    className="report-track-fill"
                    style={{
                      width: `${item.mentions / Math.max(
                        1,
                        ...data.surveyInsights.map(
                          insight => insight.mentions
                        )
                      ) * 100}%`
                    }}
                  />
                </div>

                <p>{item.description}</p>
              </div>
            ))}
          </section>

          {/* PRODUCT INTELLIGENCE */}

          <section
            id="products"
            className="report-section"
          >
            <h2>Product & category intelligence</h2>

            <p className="report-description">
              Product availability, variety,
              pricing and discoverability.
            </p>

            {data.productIntelligence.map(item => (
              <div
                className="report-finding"
                key={item.name}
              >
                <h4>{item.name}</h4>

                <span className={
                  `report-status ${statusClass(item.status)}`
                }>
                  {item.status}
                </span>
              </div>
            ))}
          </section>

          {/* TECHNICAL ASSESSMENT */}

          <section
            id="technical"
            className="report-section"
          >
            <h2>Usability & technical assessment</h2>

            <p className="report-description">
              Supporting assessments that do not
              contribute to the core score.
            </p>

            {data.technicalChecks.map(item => (
              <div
                className="report-finding"
                key={item.name}
              >
                <h4>{item.name}</h4>

                <span className={
                  `report-status ${statusClass(item.status)}`
                }>
                  {item.status}
                </span>
              </div>
            ))}
          </section>

          {/* REFERENCE WEBSITES */}

          <section
            id="references"
            className="report-section"
          >
            <h2>Reference websites</h2>

            <p className="report-description">
              Relevant e-commerce practices
              your business could learn from.
            </p>

            {data.references.length === 0 ? (
              <div className="report-empty">
                Verified reference website comparisons
                will appear here when the reference
                engine is connected.
              </div>
            ) : (
              data.references.map(item => (
                <div
                  className="report-reference"
                  key={item.url}
                >
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit website
                  </a>
                </div>
              ))
            )}
          </section>

          {/* RECOMMENDATIONS */}

          <section
            id="recommendations"
            className="report-section"
          >
            <h2>Prioritized recommendations</h2>

            <p className="report-description">
              Practical improvements supported
              by website evidence and customer research.
            </p>

            {data.recommendations.map(item => (
              <article
                className="report-recommendation"
                key={item.title}
              >
                <span className={
                  `report-priority ${item.priority.toLowerCase()}`
                }>
                  {item.priority} priority
                </span>

                <h3>{item.title}</h3>

                <p className="report-rec-category">
                  {item.category}
                </p>

                <h4>Website finding</h4>
                <p>{item.evidence}</p>

                <h4>Why it matters</h4>
                <p>{item.reason}</p>

                <h4>Recommended action</h4>
                <p>{item.action}</p>
              </article>
            ))}
          </section>

          {/* LIMITATIONS */}

          <section
            id="limitations"
            className="report-section"
          >
            <h2>Analysis coverage & limitations</h2>

            <p>
              Analysis scope: {data.coverage.scope}
            </p>

            <ul className="report-limitations">
              {data.limitations.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <footer className="report-footer">
            © 2026 StoreInsight.
            Customer-informed e-commerce intelligence.
          </footer>

        </main>
      </div>
    </div>
  )
}

export default Report
