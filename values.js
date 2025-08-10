/**
 * Field configurations for different products
 */
const fieldConfigs = {
  RCN: {
    productInfo: [      { label: "Underlying Asset", name: "underlyingAsset", type: "text", defaultValue: "Vodafone Group PLC Bond" },
      { label: "Currency", name: "currency", type: "text", defaultValue: "GBP" },
      { label: "Face Value", name: "faceValue", type: "text", defaultValue: "10,000,000" },
      { label: "Ask Price", name: "askPrice", type: "text", defaultValue: "108.714" },
      { label: "Coupon Rate (p.a.)", name: "couponRate", type: "text", defaultValue: "8.00%" },
      { label: "Next Call Date", name: "nextCallDate", type: "text", defaultValue: "30/05/2031" },
      { label: "Call Price", name: "callPrice", type: "text", defaultValue: "100.00" },
      { label: "Ask Yield to Worst (YTW)", name: "askYieldToWorst", type: "text", defaultValue: 6.2 }
    ],
    fundingOptions: [      { label: "Funding Currency", name: "fundingCurrency", type: "text", defaultValue: "USD" },
      { label: "Spot Rate", name: "spotRate", type: "text", defaultValue: "1.3600" },
      { label: "Lombard Loan Interest Rate (p.a.)", name: "lombardLoanInterestRate", type: "text", defaultValue: "5%" },
      { label: "Investment Lending Value", name: "investmentLendingValue", type: "text", defaultValue: "75%" }
    ],
    fundingSituation: [      { label: "Available Cash Liquidity", name: "availableCashLiquidity", type: "text", defaultValue: "USD 5,000,000" },
      { label: "Total Approved Credit Limit", name: "totalApprovedCreditLimit", type: "text", defaultValue: "USD 25,000,000" },
      { label: "Current Lombard Loan Exposure", name: "currentLombardLoanExposure", type: "text", defaultValue: "USD 5,000,000" }
    ]
  },
  Bond: {
    productInfo: [      { label: "Ask Price", name: "askPrice", type: "text" },
      { label: "Next Call Date", name: "nextCallDate", type: "text" },
      { label: "Call Price", name: "callPrice", type: "text" },
      { label: "Ask Yield to Worst", name: "askYieldToWorst", type: "text" }
    ],
    fundingOptions: [      { label: "Funding Currency", name: "fundingCurrency", type: "text", defaultValue: "USD" },
      { label: "Spot Rate", name: "spotRate", type: "text" },
      { label: "Lombard Loan Interest Rate (p.a.)", name: "lombardLoanInterestRate", type: "text", defaultValue: "5%" },
      { label: "Investment Lending Value", name: "investmentLendingValue", type: "text" }
    ],
    fundingSituation: [      { label: "Available Cash Liquidity", name: "availableCashLiquidity", type: "text" },
      { label: "Total Approved Credit Limit", name: "totalApprovedCreditLimit", type: "text" },
      { label: "Current Lombard Loan Exposure", name: "currentLombardLoanExposure", type: "text" }
    ]
  }
};

/**
 * Prompt field configuration with default values
 */
const promptFields = [  { label: "Introduction", name: "introduction", defaultValue: "this is the intro" },
  { label: "Part A: Pre-Calculation & Analysis", name: "partA" },
  { label: "Part B: The Funding Options", name: "partB" },
  { label: "Part C: Scenario Analysis", name: "partC" },
  { label: "Part D: FX Sensitivity Analysis", name: "partD", defaultValue: "# this is a header\n- this is part d\n- this is another item " },
  { label: "Part E: Full Narrative Generation", name: "partE", defaultValue: "this is part e" }
];
