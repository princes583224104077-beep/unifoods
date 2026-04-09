import json
import random
import urllib.parse
import os

categories = ['American', 'Italian', 'Japanese', 'Healthy', 'Indian', 'Mexican', 'Chinese', 'Desserts', 'Beverages', 'Korean']

# actually Categories.jsx shows: Italian, Japanese, Indian, American, Mexican, Healthy, Desserts, Beverages
# So 8 categories from Categories.jsx + Explore.jsx also has Chinese, Korean, All.
# Let's do the main 10 categories found in Explore.jsx:
# ['American', 'Italian', 'Japanese', 'Healthy', 'Indian', 'Mexican', 'Chinese', 'Korean', 'Desserts', 'Beverages']

explore_categories = ['American', 'Italian', 'Japanese', 'Healthy', 'Indian', 'Mexican', 'Chinese', 'Korean', 'Desserts', 'Beverages']

adjectives = ['Spicy', 'Sweet', 'Savory', 'Classic', 'Traditional', 'Modern', 'Delicious', 'Premium', 'Signature', 'Home-style', 'Ultimate', 'Fresh', 'Crispy', 'Cheesy', 'Loaded', 'Gourmet', 'Special', 'Supreme']
methods = ['Grilled', 'Baked', 'Fried', 'Roasted', 'Steamed', 'Slow-cooked', 'Pan-seared', 'Smoked', 'Braised']

base_dishes = {
    'American': ['Burger', 'Hot Dog', 'BBQ Ribs', 'Mac and Cheese', 'Fried Chicken', 'Steak', 'Wings', 'Brisket', 'Meatloaf', 'Clam Chowder'],
    'Italian': ['Pizza', 'Pasta', 'Lasagna', 'Risotto', 'Tiramisu', 'Ravioli', 'Gnocchi', 'Focaccia', 'Bruschetta', 'Gelato'],
    'Japanese': ['Sushi', 'Ramen', 'Tempura', 'Udon', 'Sashimi', 'Takoyaki', 'Tonkatsu', 'Yakitori', 'Mochi', 'Onigiri'],
    'Healthy': ['Salad Bowl', 'Quinoa Bowl', 'Smoothie', 'Avocado Toast', 'Tofu Stir-fry', 'Acaí Bowl', 'Keto Wrap', 'Grilled Veggies', 'Protein Shake', 'Chia Pudding'],
    'Indian': ['Biryani', 'Butter Chicken', 'Paneer Tikka', 'Dosa', 'Samosa', 'Dal Makhani', 'Naan', 'Chole Bhature', 'Rogan Josh', 'Vindaloo'],
    'Mexican': ['Tacos', 'Burrito', 'Quesadilla', 'Enchiladas', 'Guacamole', 'Fajitas', 'Churros', 'Tamales', 'Nachos', 'Carnitas'],
    'Chinese': ['Dim Sum', 'Peking Duck', 'Dumplings', 'Chow Mein', 'Kung Pao Chicken', 'Mapo Tofu', 'Spring Rolls', 'Baozi', 'Hot Pot', 'Wontons'],
    'Korean': ['Bibimbap', 'Kimchi', 'Bulgogi', 'Tteokbokki', 'Kimbap', 'Japchae', 'Korean Fried Chicken', 'Samgyeopsal', 'Bingsu', 'Gochujang Pork'],
    'Desserts': ['Cheesecake', 'Brownie', 'Cupcake', 'Ice Cream Sundae', 'Macarons', 'Donut', 'Pancakes', 'Waffles', 'Crepes', 'Chocolate Tart'],
    'Beverages': ['Milkshake', 'Iced Coffee', 'Matcha Latte', 'Boba Tea', 'Lemonade', 'Fruit Smoothie', 'Cold Brew', 'Mojito Mocktail', 'Frappuccino', 'Sparkling Punch']
}

output = []
dish_id = 1

for cat in explore_categories:
    # generate exactly 205 dishes per category to satisfy "more than 200 dishes for each"
    base = base_dishes.get(cat, ['Dish'])
    for i in range(205):
        base_name = random.choice(base)
        adj = random.choice(adjectives)
        method = random.choice(methods) if cat not in ['Desserts', 'Beverages', 'Healthy'] else ''
        
        # Add variation index or mix to make it completely unique
        name_parts = [adj]
        if method and random.random() > 0.5:
            name_parts.append(method)
        name_parts.append(base_name)
        if random.random() > 0.7:
            name_parts.append(f"V{random.randint(2, 9)}") # Version number just for uniqueness
            
        final_name = " ".join(name_parts).replace("  ", " ").strip()
        
        # Ensure name uniqueness by appending a unique number if it's identical
        final_name = f"{final_name} #{i+1}"
        
        desc = f"A {adj.lower()} and delicious {cat.lower()} style {base_name.lower()} prepared to perfection. Order #{dish_id}."
        price = round(random.uniform(5.99, 29.99) * 83, 0) # INR conversion approx
        rating = round(random.uniform(3.8, 5.0), 1)
        
        prompt = f"Delicious {final_name} {cat} food photography highly detailed realistic appetizing 4k"
        encoded_prompt = urllib.parse.quote(prompt)
        # using a random seed so pollination fetches it reliably
        image_url = f"https://image.pollinations.ai/prompt/{encoded_prompt}?width=400&height=300&nologo=true&seed={dish_id}"
        
        obj = {
            "id": dish_id,
            "name": final_name,
            "category": cat,
            "cuisine": cat,
            "description": desc,
            "price": int(price),
            "rating": rating,
            "image": image_url
        }
        output.append(obj)
        dish_id += 1

out_path = r"c:\Users\prince\OneDrive\Desktop\UNIFOODS\unifoods-app\src\data\dishes.json"
os.makedirs(os.path.dirname(out_path), exist_ok=True)
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(output, f, indent=2)

print(f"Generated {len(output)} massive foods to {out_path}.")
