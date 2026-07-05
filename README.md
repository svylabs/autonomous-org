# FeatureClose

FeatureClose is a lightweight B2B prototype for early-stage SaaS founders to track "Feature Promises" made to prospects, helping to prioritize engineering efforts and easily close deals once the features are shipped.

## Problem
Founders often lose track of which prospects wanted which features, resulting in lost MRR when features are shipped but the follow-up doesn't happen.

## Solution
FeatureClose tracks requested features, blocked MRR, and prospect details. When a feature is marked as "Shipped," it automatically generates a ready-to-send draft email to close the deal.

## Requirements
- Python 3
- Flask

## Installation

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Run the application:
   ```bash
   python3 app.py
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:5000
   ```

## Usage
1. Add a new prospect, their contact info, the missing feature, and the blocked MRR using the form.
2. View the dashboard to see the total blocked MRR.
3. Click "Mark Shipped" next to a feature to move it to the shipped state.
4. Click "Send Email Draft" to open your default email client with a pre-filled update for the prospect.
