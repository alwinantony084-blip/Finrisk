"use client";

import React from "react";
import { Landmark, FileSpreadsheet, BarChart3, HelpCircle, BookOpen } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import Sidebar from "@/components/Sidebar";
import CodeBlock from "@/components/CodeBlock";
import FAQAccordion from "@/components/FAQAccordion";

export default function DocsPage() {
  const navItems = [
    { name: "Predictor", href: "/predict", icon: Landmark },
    { name: "Workspace", href: "/workspace", icon: BarChart3 },
    { name: "Dataset Explorer", href: "/dataset", icon: FileSpreadsheet },
    { name: "Jupyter Docs", href: "/docs", icon: HelpCircle },
  ];

  const codeSnippets = {
    cleaning: `# Stripping leading/trailing spaces from column names
df.columns = df.columns.str.strip()
print(df.columns)`,
    encoding: `# Label Encoding categorical variables
from sklearn.preprocessing import LabelEncoder

le = LabelEncoder()
df["education"] = le.fit_transform(df["education"])
df["self_employed"] = le.fit_transform(df["self_employed"])
df["loan_status"] = le.fit_transform(df["loan_status"])`,
    scaling: `# Train/test split and Standard Scaling
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

X = df.drop(["loan_status", "loan_id"], axis=1)
y = df["loan_status"]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

sc = StandardScaler()
X_train = sc.fit_transform(X_train)
X_test = sc.transform(X_test)`,
    dt: `# Training Decision Tree Classifier (Recommended Model)
from sklearn.tree import DecisionTreeClassifier

dt = DecisionTreeClassifier(max_depth=4, random_state=42)
dt.fit(X_train, y_train)

# High testing accuracy: 96.72%
y_pred = dt.predict(X_test)`,
  };

  const faqItems = [
    {
      question: "Why do we use Standard Scaling?",
      answer:
        "Features like Annual Income (₹100,000s) have much larger numerical scales than Dependents (0-5) or CIBIL scores (300-900). Machine learning algorithms like Logistic Regression, SVM, and KNN calculate coefficients or distances based on values. Scaling standardizes them with a mean of 0 and variance of 1, preventing high-magnitude columns from dominating the model coefficients.",
    },
    {
      question: "How does the TypeScript model inference run in the browser?",
      answer:
        "Instead of running a bulky Python flask server, the scaler and model weights are serialized into a light JSON structure. The Next.js app scales the raw values dynamically using mean/standard deviation arrays and traverses the decision tree or performs linear vector multiplications instantly in client-side TypeScript. This matches scikit-learn's floating point logic with 100% accuracy.",
    },
    {
      question: "What is the CIBIL score and why is it so dominant in predictions?",
      answer:
        "CIBIL (Credit Information Bureau India Limited) is a 3-digit score reflecting credit history and rating. In the loan dataset, applicant approvals correlate very highly with CIBIL score boundaries (typically scores above 550 get approved). Decision Tree feature importances confirm CIBIL represents over 80% of the initial splitting weight.",
    },
    {
      question: "Can I use this for real-world banking decisions?",
      answer:
        "This project represents an educational workspace using a synthetically balanced Kaggle loan approval dataset. While it demonstrates advanced predictive patterns and pipeline compilation, real banking decision systems integrate deep external integrations (credit reports, tax histories, ID checks) and strict regulatory rules beyond static model classifications.",
    },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ name: "Jupyter Docs" }]} />

      <div className="flex flex-col md:flex-row gap-8">
        <Sidebar items={navItems} title="FinRisk Navigator" />

        {/* Documentation Content */}
        <div className="flex-1 space-y-8 max-w-4xl text-left">
          <div className="border-b border-border/40 pb-4">
            <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <span>Pipeline Documentation</span>
            </h1>
            <p className="text-xs text-muted-foreground">
              Trace code steps from Jupyter cells to the serverless TypeScript predictor
            </p>
          </div>

          {/* Section 1 */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-foreground">1. Data Cleansing & Stripping</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              The dataset contains extra spaces inside column labels (e.g. <code>' cibil_score'</code> instead of <code>'cibil_score'</code>). We strip these first to prevent index mapping errors.
            </p>
            <CodeBlock code={codeSnippets.cleaning} language="python" title="Jupyter Cell 16" />
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-foreground">2. Categorical Variable Encoding</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Categorical columns like <code>education</code> and <code>self_employed</code> are encoded alphabetically using <code>LabelEncoder</code>. Status targets are similarly mapped to 0 (Approved) and 1 (Rejected).
            </p>
            <CodeBlock code={codeSnippets.encoding} language="python" title="Jupyter Cell 17" />
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-foreground">3. Features Splitting & Scaling</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Applicant lists are divided into 80% training and 20% validation sets. Fits from the <code>StandardScaler</code> are stored to normalize incoming simulator requests.
            </p>
            <CodeBlock code={codeSnippets.scaling} language="python" title="Jupyter Cell 20 & 22" />
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-foreground">4. Model Training</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              The Decision Tree Classifier trains with <code>max_depth=4</code>, securing 96.72% accuracy. This structured boundary tree translates into nested structures for client-side traversal.
            </p>
            <CodeBlock code={codeSnippets.dt} language="python" title="Jupyter Cell 26" />
          </section>

          {/* FAQ Accordion */}
          <section className="space-y-4 pt-4 border-t border-border/40">
            <h3 className="text-base font-bold text-foreground">Pipeline FAQs</h3>
            <FAQAccordion items={faqItems} />
          </section>
        </div>
      </div>
    </div>
  );
}
