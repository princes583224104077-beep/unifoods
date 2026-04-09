import json
import random

# Category Targets:
# Indian (42), American (25), Italian (25), Chinese (20), Mexican (15), 
# Japanese (15), Korean (10), Arabic (10), Thai (10), Healthy (10), Desserts (15), Beverages (10)

dishes = []
dish_id = 1

def add_dish(name, country, category, veg, price_usd, rating_min=4.0):
    global dish_id
    dish_query = name.replace(" ", "%20")
    
    # Use Pollinations AI properly without breaking query params
    img_url = f"https://image.pollinations.ai/prompt/{dish_query}%20delicious%20food"
    
    # Convert Dollar to Rupees (Approx 1 USD = 83 INR)
    price_inr = round(price_usd * 83)
    
    desc_map = {
        "Indian": "Authentic Indian spices and rich flavors.",
        "American": "Classic American comfort food.",
        "Italian": "Traditional Italian recipe made with love.",
        "Chinese": "Delicious and savory Chinese cuisine.",
        "Mexican": "Spicy and tangy Mexican delight.",
        "Japanese": "Fresh and refined Japanese dish.",
        "Korean": "Bold and spicy Korean flavors.",
        "Arabic": "Middle Eastern spices and tender meats.",
        "Thai": "Sweet, spicy, and sour Thai street food.",
        "Healthy": "Nutritious and low-calorie healthy meal.",
        "Desserts": "Sweet and delightful treat.",
        "Beverages": "Refreshing and cool drink."
    }
    
    dishes.append({
        "id": dish_id,
        "name": name,
        "country": country,
        "category": category,
        "cuisine": country, # adding cuisine field as requested
        "description": desc_map.get(country, f"Delicious {name} served hot and fresh."),
        "price": price_inr,
        "rating": round(random.uniform(rating_min, 4.9), 1),
        "image": img_url,
        "isVeg": veg
    })
    dish_id += 1

# 1. Indian (42 items)
indian_items = [
    ("Chicken Biryani", False, 12.99), ("Mutton Biryani", False, 14.99), ("Veg Biryani", True, 10.99),
    ("Butter Chicken", False, 13.99), ("Paneer Butter Masala", True, 11.99), ("Palak Paneer", True, 11.50),
    ("Masala Dosa", True, 7.99), ("Idli Sambar", True, 6.99), ("Medu Vada", True, 6.50),
    ("Chole Bhature", True, 8.99), ("Aloo Paratha", True, 5.99), ("Dal Makhani", True, 9.99),
    ("Rogan Josh", False, 15.99), ("Chicken Tikka Masala", False, 13.50), ("Tandoori Chicken", False, 14.50),
    ("Malai Kofta", True, 11.99), ("Rajma Chawal", True, 8.50), ("Pani Puri", True, 4.99),
    ("Pav Bhaji", True, 7.50), ("Vada Pav", True, 3.99), ("Samosa Chaat", True, 5.50),
    ("Bhel Puri", True, 4.50), ("Dahi Vada", True, 6.00), ("Kadai Paneer", True, 11.99),
    ("Chicken Korma", False, 12.50), ("Fish Curry", False, 14.00), ("Prawn Masala", False, 16.99),
    ("Hyderabadi Haleem", False, 11.50), ("Keema Pav", False, 9.50), ("Mutton Curry", False, 15.50),
    ("South Indian Meals", True, 12.00), ("North Indian Thali", True, 13.50), ("Chicken Chettinad", False, 13.99),
    ("Rasmalai", True, 5.99), ("Gulab Jamun", True, 4.50), ("Jalebi", True, 4.00), 
    ("Gajar Ka Halwa", True, 5.50), ("Kulfi", True, 4.50), ("Mysore Pak", True, 5.00),
    ("Lassi", True, 3.99), ("Masala Chai", True, 2.50), ("Filter Coffee", True, 2.99)
]
for item in indian_items: add_dish(item[0], "Indian", "Main Course" if item[2] > 7 else "Snack", item[1], item[2])

# 2. American (25 items)
american_items = [
    ("Classic Cheeseburger", False, 10.99), ("Double Bacon Burger", False, 13.99), ("Veggie Burger", True, 9.99),
    ("BBQ Ribs", False, 18.99), ("Grilled Steak", False, 22.99), ("Hot Dog", False, 6.99),
    ("Chili Cheese Dog", False, 8.50), ("French Fries", True, 4.99), ("Onion Rings", True, 5.50),
    ("Buffalo Wings", False, 11.99), ("BBQ Chicken Wings", False, 11.99), ("Mac and Cheese", True, 8.99),
    ("Fried Chicken bucket", False, 15.99), ("Chicken Tenders", False, 9.50), ("Clam Chowder", False, 8.99),
    ("Philly Cheesesteak", False, 12.50), ("BLT Sandwich", False, 9.99), ("Grilled Cheese Sandwich", True, 7.50),
    ("Club Sandwich", False, 10.50), ("Mashed Potatoes", True, 5.99), ("Corn on the Cob", True, 4.50),
    ("Apple Pie", True, 6.50), ("Pecan Pie", True, 7.00), ("Brownie Sundae", True, 8.00), ("Milkshake", True, 5.99)
]
for item in american_items: add_dish(item[0], "American", "Main Course" if item[2] > 8 else "Snack", item[1], item[2])

# 3. Italian (25 items)
italian_items = [
    ("Margherita Pizza", True, 12.99), ("Pepperoni Pizza", False, 14.99), ("BBQ Chicken Pizza", False, 15.50),
    ("Four Cheese Pizza", True, 14.50), ("Vegetarian Pizza", True, 13.99), ("Spaghetti Bolognese", False, 13.50),
    ("Fettuccine Alfredo", True, 12.50), ("Penne Arrabbiata", True, 11.50), ("Lasagna Al Forno", False, 14.99),
    ("Vegetable Lasagna", True, 13.99), ("Mushroom Risotto", True, 14.50), ("Seafood Risotto", False, 17.99),
    ("Ravioli with Spinach", True, 12.99), ("Chicken Parmesan", False, 15.50), ("Eggplant Parmesan", True, 13.50),
    ("Bruschetta", True, 6.99), ("Garlic Bread", True, 5.50), ("Caprese Salad", True, 9.50),
    ("Minestrone Soup", True, 7.99), ("Tiramisu", True, 7.50), ("Panna Cotta", True, 6.50),
    ("Gelato", True, 5.50), ("Cannoli", True, 6.00), ("Espresso", True, 3.50), ("Cappuccino", True, 4.50)
]
for item in italian_items: add_dish(item[0], "Italian", "Main Course" if item[2] > 8 else "Snack", item[1], item[2])

# 4. Chinese (20 items)
chinese_items = [
    ("Kung Pao Chicken", False, 12.99), ("Sweet and Sour Pork", False, 13.50), ("Peking Duck", False, 22.99),
    ("Mapo Tofu", True, 11.50), ("Dim Sum Assortment", False, 14.99), ("Chicken Fried Rice", False, 10.99),
    ("Veg Fried Rice", True, 9.50), ("Egg Fried Rice", False, 10.00), ("Shrimp Fried Rice", False, 12.50),
    ("Chow Mein", False, 11.50), ("Veg Hakka Noodles", True, 10.50), ("Spring Rolls", True, 6.50),
    ("Wonton Soup", False, 8.50), ("Hot and Sour Soup", True, 7.50), ("Orange Chicken", False, 12.99),
    ("Beef with Broccoli", False, 14.50), ("General Tso's Chicken", False, 13.50), ("Dumplings (Pork)", False, 9.99),
    ("Veg Dumplings", True, 8.99), ("Fortune Cookies", True, 3.00)
]
for item in chinese_items: add_dish(item[0], "Chinese", "Main Course" if item[2] > 8 else "Snack", item[1], item[2])

# 5. Mexican (15 items)
mexican_items = [
    ("Beef Tacos", False, 8.99), ("Chicken Tacos", False, 8.50), ("Veggie Tacos", True, 7.99),
    ("Chicken Burrito", False, 10.99), ("Bean Burrito", True, 9.50), ("Beef Enchiladas", False, 12.50),
    ("Cheese Quesadilla", True, 8.50), ("Chicken Quesadilla", False, 10.00), ("Nachos Supreme", False, 11.50),
    ("Guacamole and Chips", True, 7.50), ("Fajitas (Chicken)", False, 14.99), ("Fajitas (Steak)", False, 16.99),
    ("Churros", True, 6.00), ("Tres Leches Cake", True, 7.50), ("Margarita (Mocktail)", True, 5.50)
]
for item in mexican_items: add_dish(item[0], "Mexican", "Main Course" if item[2] > 8 else "Snack", item[1], item[2])

# 6. Japanese (15 items)
japanese_items = [
    ("Salmon Sushi", False, 14.99), ("Tuna Sashimi", False, 16.50), ("California Roll", False, 10.99),
    ("Spicy Tuna Roll", False, 12.50), ("Veggie Sushi Roll", True, 9.50), ("Chicken Ramen", False, 13.99),
    ("Pork Tonkotsu Ramen", False, 14.99), ("Miso Soup", True, 5.50), ("Shrimp Tempura", False, 11.50),
    ("Veggie Tempura", True, 9.50), ("Chicken Teriyaki", False, 13.50), ("Beef Teriyaki", False, 15.50),
    ("Gyoza (Pork Dumplings)", False, 8.99), ("Edamame", True, 5.00), ("Matcha Ice Cream", True, 6.50)
]
for item in japanese_items: add_dish(item[0], "Japanese", "Main Course" if item[2] > 8 else "Snack", item[1], item[2])

# 7. Korean (10 items)
korean_items = [
    ("Kimchi", True, 5.50), ("Beef Bibimbap", False, 13.99), ("Veg Bibimbap", True, 12.50),
    ("Korean Fried Chicken", False, 15.99), ("Bulgogi (Marinated Beef)", False, 17.50), ("Tteokbokki", False, 11.50),
    ("Japchae (Glass Noodles)", True, 12.99), ("Kimchi Jjigae (Stew)", False, 13.50), ("Samgyeopsal (Pork Belly)", False, 18.99),
    ("Bingsu (Shaved Ice)", True, 8.50)
]
for item in korean_items: add_dish(item[0], "Korean", "Main Course" if item[2] > 8 else "Snack", item[1], item[2])

# 8. Arabic (10 items)
arabic_items = [
    ("Chicken Shawarma Wrap", False, 9.99), ("Beef Shawarma Plate", False, 13.50), ("Falafel Wrap", True, 8.50),
    ("Hummus with Pita", True, 7.50), ("Mutton Mandi", False, 16.99), ("Chicken Kabsa", False, 14.50),
    ("Shish Taouk", False, 13.99), ("Baba Ganoush", True, 8.00), ("Moutabal", True, 7.50),
    ("Baklava", True, 6.50)
]
for item in arabic_items: add_dish(item[0], "Arabic", "Main Course" if item[2] > 8 else "Snack", item[1], item[2])

# 9. Thai (10 items)
thai_items = [
    ("Pad Thai (Chicken)", False, 12.50), ("Pad Thai (Shrimp)", False, 14.00), ("Veg Pad Thai", True, 11.50),
    ("Tom Yum Goong (Soup)", False, 13.50), ("Green Curry Chicken", False, 14.50), ("Red Curry Veg", True, 13.00),
    ("Massaman Curry", False, 15.00), ("Som Tum (Papaya Salad)", True, 9.50), ("Spring Rolls", True, 7.00),
    ("Mango Sticky Rice", True, 8.50)
]
for item in thai_items: add_dish(item[0], "Thai", "Main Course" if item[2] > 8 else "Snack", item[1], item[2])

# 10. Healthy (10 items)
healthy_items = [
    ("Quinoa Salad bowl", True, 11.99), ("Grilled Chicken Salad", False, 12.50), ("Avocado Toast", True, 8.50),
    ("Acai Bowl", True, 10.99), ("Vegan Buddha Bowl", True, 13.50), ("Greek Salad", True, 9.99),
    ("Roasted Veggie Wrap", True, 9.50), ("Protein Shake", True, 6.50), ("Oatmeal with Berries", True, 7.50),
    ("Steamed Broccoli & Tofu", True, 11.00)
]
for item in healthy_items: add_dish(item[0], "Healthy", "Healthy", item[1], item[2])

# 11. Desserts (15 items)
dessert_items = [
    ("Chocolate Lava Cake", True, 8.50), ("New York Cheesecake", True, 7.99), ("Red Velvet Cake", True, 7.50),
    ("Vanilla Bean Ice Cream", True, 5.00), ("Chocolate Fudge Brownie", True, 6.50), ("Macarons Box", True, 10.00),
    ("Fruit Tart", True, 7.00), ("Crème Brûlée", True, 8.50), ("Donuts Assortment", True, 6.99),
    ("Waffles with Syrup", True, 8.99), ("Crepes with Nutella", True, 9.50), ("Mousse au Chocolat", True, 7.50),
    ("Carrot Cake", True, 6.99), ("Lemon Meringue Pie", True, 7.50), ("Strawberry Shortcake", True, 8.00)
]
for item in dessert_items: add_dish(item[0], "Desserts", "Dessert", item[1], item[2])

# 12. Beverages (10 items)
beverage_items = [
    ("Fresh Orange Juice", True, 5.50), ("Watermelon Juice", True, 5.00), ("Iced Latte", True, 6.00),
    ("Cold Brew Coffee", True, 5.50), ("Mango Smoothie", True, 6.50), ("Berry Blast Smoothie", True, 7.00),
    ("Lemonade", True, 4.50), ("Iced Peach Tea", True, 4.99), ("Chocolate Milkshake", True, 6.50),
    ("Mojito Mocktail", True, 5.99)
]
for item in beverage_items: add_dish(item[0], "Beverages", "Beverage", item[1], item[2])

print(f"Generated {len(dishes)} total dishes matching all categories.")

# Export to JS format for seed_data.js
js_content = "const foodSeedData = " + json.dumps(dishes, indent=2) + ";\n\nmodule.exports = foodSeedData;"

with open(r"c:\Users\prince\OneDrive\Desktop\UNIFOODS\unifoods-backend\data\seed_data.js", "w", encoding="utf-8") as f:
    f.write(js_content)

print("Saved to unifoods-backend/data/seed_data.js")
