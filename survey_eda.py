"""
Project: Ecommerce Intelligence
Description: Exploratory Data Analysis (EDA) of survey responses 
             from Elizade University students and external respondents.
"""

import os
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# 1. Load the Survey Datasets
file_students = "Students  - Form Responses 1.csv"
file_external = "Online survey non elizade student (Responses) - Form Responses 1.csv"

print("--- [1/4] Loading Survey Files ---")
df_students = pd.read_csv(file_students)
df_external = pd.read_csv(file_external)

# 2. Tag Cohorts & Clean Column Headers
df_students["Cohort"] = "Elizade Students"
df_external["Cohort"] = "External (Mixed Cohort)"

df_students.columns = [c.strip() for c in df_students.columns]
df_external.columns = [c.strip() for c in df_external.columns]

# Combine both surveys into one DataFrame
df = pd.concat([df_students, df_external], ignore_index=True)
print(f"Total respondents loaded: {len(df)}")
print(f"Elizade Students: {len(df_students)}")
print(f"External Cohort: {len(df_external)}")

# 3. Categorization & Extraction Logic
def clean_platform(val):
    if pd.isna(val):
        return "Not Specified"
    v = str(val).strip().title()
    if "Jumia" in v or "Jumai" in v:
        return "Jumia"
    elif "Temu" in v:
        return "Temu"
    elif "Shein" in v:
        return "Shein"
    elif "Amazon" in v:
        return "Amazon"
    elif "Ali" in v:
        return "AliExpress"
    elif "Whatsapp" in v:
        return "WhatsApp"
    elif "Bag" in v:
        return "Bags / Niche"
    return v

def categorize_why_fav(text):
    if pd.isna(text):
        return []
    t = str(text).lower()
    cats = []
    if any(k in t for k in ["cheap", "price", "afford", "discount", "cost"]):
        cats.append("Affordability / Cheap Prices")
    if any(k in t for k in ["fast", "ship", "deliver", "quick", "speed"]):
        cats.append("Fast Shipping / Delivery Speed")
    if any(k in t for k in ["trust", "reliab", "safe", "secur", "scam", "authent"]):
        cats.append("Trust / Reliability")
    if any(k in t for k in ["variety", "option", "choice", "availab", "range"]):
        cats.append("Product Variety / Wide Selection")
    if any(k in t for k in ["quality", "good product"]):
        cats.append("Product Quality")
    if any(k in t for k in ["easy", "convenien", "user", "interf"]):
        cats.append("Convenience / Ease of Use")
    if not cats:
        cats.append("Other")
    return cats

def clean_categories(val):
    if pd.isna(val):
        return "Not Specified"
    t = str(val).lower()
    cats = []
    if any(k in t for k in ["cloth", "wear", "dress", "shirt", "jean", "hoodie", "apparel", "fashion"]):
        cats.append("Fashion & Clothing")
    if any(k in t for k in ["shoe", "footwear", "sneaker", "crocs", "heel", "slide"]):
        cats.append("Footwear / Shoes")
    if any(k in t for k in ["gadget", "phone", "electr", "tech", "laptop", "charger", "pod", "airpod"]):
        cats.append("Gadgets & Electronics")
    if any(k in t for k in ["bag", "watch", "jewel", "accessori"]):
        cats.append("Accessories & Bags")
    if any(k in t for k in ["beauty", "hair", "skin", "cosmetic", "makeup", "perfume", "cream"]):
        cats.append("Beauty & Personal Care")
    if not cats:
        cats.append("Other / Niche Goods")
    return cats

# 4. Compute Metrics
shoppers = df[df["Do you shop online?"] == "Yes"].copy()
non_shoppers = df[df["Do you shop online?"] == "No"].copy()

shoppers["Platform_Cleaned"] = shoppers["Which one is your absolute favorite?"].apply(clean_platform)
why_fav_series = shoppers["Why? (e.g., cheap prices, trust, product variety, fast shipping e.t.c)"].apply(categorize_why_fav).explode()
bought_series = shoppers["What do you buy online the MOST?"].apply(clean_categories).explode()

print("\n--- [2/4] Key Findings ---")
print(f"Online Shopping Adoption Rate: {len(shoppers)/len(df)*100:.2f}%")
print("\nTop 5 Platforms:")
print(shoppers["Platform_Cleaned"].value_counts().head(5))

print("\nTop Reasons for Store Preference:")
print(why_fav_series.value_counts().head(5))

print("\nTop Purchased Categories:")
print(bought_series.value_counts().head(5))

# 5. Visualizations
print("\n--- [3/4] Generating Charts ---")
plt.style.use("seaborn-v0_8-whitegrid" if "seaborn-v0_8-whitegrid" in plt.style.available else "default")
fig, axes = plt.subplots(2, 2, figsize=(15, 11))

# Chart 1: Cohort participation
adoption = df.groupby(["Cohort", "Do you shop online?"]).size().unstack()
adoption.plot(kind="bar", stacked=True, ax=axes[0, 0], color=["#e74c3c", "#2ecc71"], edgecolor="black")
axes[0, 0].set_title("Shopping Participation by Cohort (N = 276)", fontweight="bold")
# 5. Visualizations
print("\n--- [3/4] Generating Charts ---")
plt.style.use("seaborn-v0_8-whitegrid" if "seaborn-v0_8-whitegrid" in plt.style.available else "default")
fig, axes = plt.subplots(2, 2, figsize=(15, 11))

# Chart 1: Cohort participation
adoption = df.groupby(["Cohort", "Do you shop online?"]).size().unstack()
adoption.plot(kind="bar", stacked=True, ax=axes[0, 0], color=["#e74c3c", "#2ecc71"], edgecolor="black")
axes[0, 0].set_title("Shopping Participation by Cohort (N = 276)", fontweight="bold")
axes[0, 0].set_ylabel("Count")
axes[0, 0].set_xlabel("")
axes[0, 0].legend(["Non-Shoppers", "Active Shoppers"])
axes[0, 0].tick_params(axis="x", rotation=0)

# Chart 2: Top Platforms
top_p = shoppers["Platform_Cleaned"].value_counts().head(6)
sns.barplot(x=top_p.values, y=top_p.index, hue=top_p.index, ax=axes[0, 1], palette="Blues_r", edgecolor="black", legend=False)
axes[0, 1].set_title("Top Favorite Platforms", fontweight="bold")
axes[0, 1].set_xlabel("Count")

# Chart 3: Reasons
top_w = why_fav_series.value_counts().head(5)
sns.barplot(x=top_w.values, y=top_w.index, hue=top_w.index, ax=axes[1, 0], palette="viridis", edgecolor="black", legend=False)
axes[1, 0].set_title("Primary Preference Factors", fontweight="bold")
axes[1, 0].set_xlabel("Mentions")

# Chart 4: Categories
top_c = bought_series.value_counts().head(5)
sns.barplot(x=top_c.values, y=top_c.index, hue=top_c.index, ax=axes[1, 1], palette="magma", edgecolor="black", legend=False)
axes[1, 1].set_title("Top Purchased Categories", fontweight="bold")
axes[1, 1].set_xlabel("Mentions")

plt.tight_layout()
output_img = "survey_eda_charts.png"
plt.savefig(output_img, dpi=300)
print(f"--- [4/4] Done! Chart saved as '{output_img}' in your folder ---")

plt.tight_layout()
output_img = "survey_eda_charts.png"
plt.savefig(output_img, dpi=300)
print(f"--- [4/4] Done! Chart saved as '{output_img}' in your folder ---")