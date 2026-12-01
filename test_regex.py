import re

text = "4.3 (1003), 4 (151), 15.5 (200), 8.2 (50), 5.9 (10)"

pattern = r"(?<![\w.])([0-4](?:\.\d)?|5(?:\.0)?)\s*\((\d+)\)"

ratings = re.findall(pattern, text)
structured_ratings = []

for rating, count in ratings:
    structured_ratings.append({
        "rating": float(rating),
        "rating_count": int(count)
    })

print(structured_ratings)

print(ratings)