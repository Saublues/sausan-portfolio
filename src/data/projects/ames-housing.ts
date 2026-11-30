import type { Project } from "@/types/project";

export const amesHousingProject: Project = {
  slug: "ames-housing",
  tier: "archive",
  title: "Ames Housing Data Mining",
  year: "2026",
  discipline: "Data Mining & ML",
  metadataLine: "R, K-Means, Regression, CART, 2026",
  role: "Data Scientist & Quantitative Analyst",
  client: "Econometrics & Applied Machine Learning Study",
  summary:
    "Integrated EDA, K-Means segmentation, multivariate regression (88.33% R²), and CART price-tier classification across 2,930 properties in R.",
  cover: {
    src: "/images/projects/ameshousing-1.jpg",
    alt: "Ames Housing Pearson correlation rankings and price drivers",
    width: 1440,
    height: 900,
  },
  previewVideo: "/videos/archive/ames-housing.mp4",
  links: [],
  context: [
    "The Ames Housing dataset spans 2,930 property observations across 82 architectural and geographic variables, introducing high multicollinearity in raw form.",
    "Through functional feature engineering (total usable area, building age, consolidated bath counts, and missing-value sanitation), the study pairs deep EDA with three complementary ML paradigms.",
  ],
  slides: [
    {
      src: "/images/projects/ameshousing-1.jpg",
      alt: "Pearson correlation coefficient ranking of housing price drivers",
      title: "Key Price Driver Correlations",
      caption:
        "Overall Quality (0.80) and Total SqFt (0.79) dominate sale price, while Building Age correlates negatively (-0.56).",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/ameshousing-2.jpg",
      alt: "2D PCA projection of three K-Means property clusters",
      title: "K-Means Market Segmentation (K=3)",
      caption:
        "PCA projection validated by Elbow and Silhouette metrics separating Economy ($125K), Mid-Range ($185K), and Premium ($312K) tiers.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/ameshousing-3.jpg",
      alt: "Multivariate linear regression residual diagnostics",
      title: "Regression Diagnostics (88.33% R²)",
      caption:
        "Residuals vs Fitted, Q-Q, Scale-Location, and Cook's Distance checks yielding $18.4K MAE and $27.2K RMSE.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/ameshousing-4.jpg",
      alt: "CART decision tree classification rules",
      title: "White-Box CART Decision Tree",
      caption:
        "79.49% classification accuracy (Kappa 0.69) partitioning Low, Medium, and High price tiers.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/ameshousing-5.jpg",
      alt: "Outlier detection and sale price density distribution",
      title: "Distribution & Outlier Analysis",
      caption:
        "Right-skewed sale distribution ($160K median) isolating upper-whisker luxury outliers.",
      width: 1440,
      height: 900,
    },
  ],
  approach: [
    {
      title: "Functional Feature Engineering",
      detail:
        "Distilled 82 raw columns into engineered predictors such as total_sqft (boosting correlation from 0.54 to 0.63).",
    },
    {
      title: "Unsupervised Segmentation (K-Means)",
      detail:
        "Standardized variables via Z-score scaling and validated K=3 market clusters using Elbow and Silhouette methods.",
    },
    {
      title: "Dual Supervised Valuation Models",
      detail:
        "Trained Multivariate Linear Regression for continuous price estimation alongside an interpretable CART Decision Tree for business tiers.",
    },
  ],
  coreInsight:
    "Upgrading construction quality from score 4 to 5 adds marginal value, whereas jumping from score 8 to 9 exponentially multiplies property valuation.",
  outcomes: [
    {
      label: "Regression Fit",
      metric: "88.33% R²",
      description: "Generalization performance on the held-out test split.",
    },
    {
      label: "Error Margin",
      metric: "±$27.2K",
      description: "Test RMSE ($18.4K MAE) bounding real-world valuation variance.",
    },
    {
      label: "Classification",
      metric: "79.49%",
      description: "CART accuracy across Low, Medium, and High property price tiers.",
    },
  ],
  stack: ["R", "tidyverse", "caret", "rpart", "factoextra", "corrplot", "K-Means"],
};
