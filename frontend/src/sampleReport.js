
export const sampleReport = {
  isDemo: true,

  coverage: {
    pagesScanned: 1,
    scope: 'Homepage only'
  },

  categories: [
    {
      name: 'Customer Trust & Safety',
      maxScore: 35,
      checks: [
        {
          name: 'Return and refund policy',
          points: 15,
          status: 'Not detected',
          evidence: 'No refund policy link found.'
        },
        {
          name: 'Contact information',
          points: 10,
          status: 'Detected',
          evidence: 'Contact email found.'
        },
        {
          name: 'Customer reviews',
          points: 10,
          status: 'Detected',
          evidence: 'Customer review section found.'
        }
      ]
    },
    {
      name: 'Pricing & Value',
      maxScore: 25,
      checks: [
        {
          name: 'Visible prices and discounts',
          points: 15,
          status: 'Detected',
          evidence: 'Promotional prices displayed.'
        },
        {
          name: 'Prominent call to action',
          points: 10,
          status: 'Detected',
          evidence: 'Shop Now button found.'
        }
      ]
    },
    {
      name: 'Delivery & Convenience',
      maxScore: 20,
      checks: [
        {
          name: 'Delivery timelines',
          points: 10,
          status: 'Not detected',
          evidence: 'No delivery estimate found.'
        },
        {
          name: 'Shipping costs',
          points: 10,
          status: 'Detected',
          evidence: 'Free shipping notice found.'
        }
      ]
    },
    {
      name: 'Product Discoverability & Variety',
      maxScore: 20,
      checks: [
        {
          name: 'Search bar',
          points: 10,
          status: 'Detected',
          evidence: 'Search input found in header.'
        },
        {
          name: 'Category navigation',
          points: 10,
          status: 'Detected',
          evidence: 'Product category menu found.'
        }
      ]
    }
  ],

  surveyInsights: [
    {
      factor: 'Delivery speed',
      mentions: 88,
      description: 'Fast delivery was a leading store preference factor.'
    },
    {
      factor: 'Affordability',
      mentions: 88,
      description: 'Affordable prices were a leading store preference factor.'
    },
    {
      factor: 'Trust and reliability',
      mentions: 64,
      description: 'Customers value reliable online stores.'
    },
    {
      factor: 'Product variety',
      mentions: 37,
      description: 'Customers value a wide selection of products.'
    }
  ],

  productIntelligence: [
    {
      name: 'Product variety',
      status: 'Not evaluated'
    },
    {
      name: 'Price distribution',
      status: 'Not evaluated'
    },
    {
      name: 'Local product visibility',
      status: 'Not evaluated'
    },
    {
      name: 'Product category distribution',
      status: 'Not evaluated'
    }
  ],

  technicalChecks: [
    {
      name: 'Mobile responsiveness',
      status: 'Not evaluated'
    },
    {
      name: 'Page loading performance',
      status: 'Not evaluated'
    },
    {
      name: 'Broken links',
      status: 'Not evaluated'
    },
    {
      name: 'Basic SEO',
      status: 'Not evaluated'
    },
    {
      name: 'Accessibility',
      status: 'Not evaluated'
    }
  ],

  references: [],

  recommendations: [
    {
      priority: 'High',
      category: 'Customer Trust & Safety',
      title: 'Improve refund policy visibility',
      evidence: 'No refund policy link was detected.',
      reason: 'Trust and product quality concerns discourage online shopping.',
      action: 'Add a clear return and refund policy link to the website footer.'
    },
    {
      priority: 'High',
      category: 'Delivery & Convenience',
      title: 'Display estimated delivery times',
      evidence: 'No delivery timeline was detected.',
      reason: 'Delivery speed received 88 mentions in our consumer survey.',
      action: 'Display estimated delivery times on relevant shopping pages.'
    }
  ],

  limitations: [
    'This report contains demonstration website findings.',
    'No live website analysis has been performed.',
    'Product catalog analysis is not yet implemented.',
    'Reference website comparisons are pending.',
    'The assessment score does not predict actual sales or conversion rates.'
  ]
}
