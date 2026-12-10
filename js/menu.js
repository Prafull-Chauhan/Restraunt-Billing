/**
 * Menu Management Module: Full CRUD for dishes and categories.
 * Pre-configured with The Hazelnut Factory (THF) Haldwani complete menu.
 */
const Menu = (() => {
  let activeCatFilter = 'ALL';
  let searchQuery = '';

  const THF_CATEGORIES = [
    'All-Day Breakfast & Toasties',
    'Wholesome Bowls',
    'Sandwiches & Rolls',
    'Pasta & Pizza (12-Inch Thin Crust)',
    'Bakery, Eggless Cakes & Pastries',
    'Cookies & Biscotti (Retail Packs)',
    'Artisanal Mithai & Beverages'
  ];

  const THF_MENU_ITEMS = [
    // --- All-Day Breakfast & Toasties ---
    { id: 'THF-101', name: 'Greek Yogurt Bowl with Homemade Granola', category: 'All-Day Breakfast & Toasties', price: 350, tag: 'VEG', image: 'images/thf-101-greek-yogurt-bowl-with-homemade-gran.svg', description: 'Non-fat Greek yogurt topped with blueberries, fresh seasonal fruits, crunchy homemade granola, and multigrain seeds.', available: true },
    { id: 'THF-102', name: 'Oatmeal Bowl with Peanut Butter', category: 'All-Day Breakfast & Toasties', price: 350, tag: 'VEG', image: 'images/thf-102-oatmeal-bowl-with-peanut-butter.svg', description: 'Creamy milk-soaked oats served with sliced banana, fresh berries, homemade granola, and peanut butter.', available: true },
    { id: 'THF-103', name: 'Blueberry Pancake', category: 'All-Day Breakfast & Toasties', price: 350, tag: 'VEG', image: 'images/thf-103-blueberry-pancake.svg', description: 'Fluffy golden pancakes folded with juicy blueberries and served warm (₹350–₹470).', available: true },
    { id: 'THF-104', name: 'Banana Nutella Crepe', category: 'All-Day Breakfast & Toasties', price: 350, tag: 'VEG', image: 'images/thf-104-banana-nutella-crepe.svg', description: 'Delicate warm crepe filled with fresh bananas and rich Nutella, finished with a chocolate drizzle.', available: true },
    { id: 'THF-105', name: 'Hummus and Tangy Chickpea Toastie', category: 'All-Day Breakfast & Toasties', price: 450, tag: 'VEG', image: 'images/thf-105-hummus-and-tangy-chickpea-toastie.svg', description: 'Tangy spiced chickpea and aromatic pesto hummus spread generously over crisp toasted bread.', available: true },
    { id: 'THF-106', name: 'Avocado Toastie', category: 'All-Day Breakfast & Toasties', price: 500, tag: 'VEG', image: 'images/thf-106-avocado-toastie.svg', description: 'Creamy tartar sauce base topped with freshly sliced ripe avocado on artisan toast.', available: true },
    { id: 'THF-107', name: 'Hummus Trio', category: 'All-Day Breakfast & Toasties', price: 570, tag: 'VEG', image: 'images/thf-107-hummus-trio.svg', description: 'Assortment of classic, beetroot, and roasted bell pepper hummus served alongside crisp garlic baguette slices.', available: true },

    // --- Wholesome Bowls ---
    { id: 'THF-201', name: 'Fried Rice / Noodles with Chilli Paneer / Manchurian', category: 'Wholesome Bowls', price: 450, tag: 'VEG', image: 'images/thf-201-fried-rice-noodles-with-chilli-panee.svg', description: 'Steamed long-grain rice or noodles tossed with ginger, garlic, and crisp vegetables, paired with your choice of gravy.', available: true },
    { id: 'THF-202', name: 'Teriyaki Sauce with Broccoli Rice Bowl', category: 'Wholesome Bowls', price: 470, tag: 'VEG', image: 'images/thf-202-teriyaki-sauce-with-broccoli-rice-bo.svg', description: 'Steamed rice bowl topped with teriyaki-glazed tofu or cottage cheese, tender broccoli, and aromatic spices.', available: true },
    { id: 'THF-203', name: 'Burrito Bowl', category: 'Wholesome Bowls', price: 520, tag: 'VEG', image: 'images/thf-203-burrito-bowl.svg', description: 'Seasoned Mexican-style rice layered with black beans, sweet corn, fajita vegetables, sour cream, and fresh guacamole.', available: true },
    { id: 'THF-204', name: 'Chickpea & Avocado Buddha Bowl', category: 'Wholesome Bowls', price: 570, tag: 'VEG', image: 'images/thf-204-chickpea-avocado-buddha-bowl.svg', description: 'Nourishing vegan couscous bowl packed with roasted chickpeas, fresh avocado slices, and a tangy house dressing.', available: true },

    // --- Sandwiches & Rolls ---
    { id: 'THF-301', name: 'Paneer Tikka Roll', category: 'Sandwiches & Rolls', price: 370, tag: 'VEG', image: 'images/thf-301-paneer-tikka-roll.svg', description: 'Smoky and spiced grilled paneer tikka wrapped inside a freshly cooked whole wheat paratha.', available: true },
    { id: 'THF-302', name: 'Falafel Roll', category: 'Sandwiches & Rolls', price: 370, tag: 'VEG', image: 'images/thf-302-falafel-roll.svg', description: 'Crispy herb falafel, crisp garden vegetables, and tangy house sauces rolled in a whole wheat paratha.', available: true },
    { id: 'THF-303', name: 'Vegetable Paneer Kathi Roll', category: 'Sandwiches & Rolls', price: 370, tag: 'VEG', image: 'images/thf-303-vegetable-paneer-kathi-roll.svg', description: 'Spiced sautéed vegetables and soft cottage cheese wrapped in a flaky whole wheat paratha.', available: true },
    { id: 'THF-304', name: 'Grilled Veg & Cheese Sandwich in Multigrain Panini', category: 'Sandwiches & Rolls', price: 380, tag: 'VEG', image: 'images/thf-304-grilled-veg-cheese-sandwich-in-multi.svg', description: 'Pressed multigrain panini generously filled with char-grilled vegetables and melted cheese.', available: true },
    { id: 'THF-305', name: 'Smoky BBQ Cottage Cheese Sandwich in Sourdough', category: 'Sandwiches & Rolls', price: 400, tag: 'VEG', image: 'images/thf-305-smoky-bbq-cottage-cheese-sandwich-in.svg', description: 'Barbeque-marinated grilled cottage cheese layered inside freshly baked artisan sourdough bread.', available: true },
    { id: 'THF-306', name: 'Mushroom Sandwich', category: 'Sandwiches & Rolls', price: 380, tag: 'VEG', image: 'images/thf-306-mushroom-sandwich.svg', description: "Dine-in Guests' Favorite seasoned mushroom sandwich.", available: true },
    { id: 'THF-307', name: 'Falafel Sandwich', category: 'Sandwiches & Rolls', price: 380, tag: 'VEG', image: 'images/thf-307-falafel-sandwich.svg', description: "Dine-in Guests' Favorite crispy herb falafel sandwich.", available: true },

    // --- Pasta & Pizza (12-Inch Thin Crust) ---
    { id: 'THF-401', name: 'Alfredo Fettuccine Pasta', category: 'Pasta & Pizza (12-Inch Thin Crust)', price: 500, tag: 'VEG', image: 'images/thf-401-alfredo-fettuccine-pasta.svg', description: 'Fettuccine ribbons coated in a rich, creamy Alfredo sauce finished with aged Parmesan.', available: true },
    { id: 'THF-402', name: 'Penne Pink Sauce Pasta', category: 'Pasta & Pizza (12-Inch Thin Crust)', price: 500, tag: 'VEG', image: 'images/thf-402-penne-pink-sauce-pasta.svg', description: 'Penne pasta tossed in a balanced fusion of tangy tomato sauce and velvety cream.', available: true },
    { id: 'THF-403', name: 'Spaghetti Aglio-e-Olio Pasta', category: 'Pasta & Pizza (12-Inch Thin Crust)', price: 500, tag: 'VEG', image: 'images/thf-403-spaghetti-aglio-e-olio-pasta.svg', description: 'Classic spaghetti sautéed with golden garlic, extra-virgin olive oil, herbs, and red pepper flakes.', available: true },
    { id: 'THF-404', name: 'Penne Arrabbiata Pasta', category: 'Pasta & Pizza (12-Inch Thin Crust)', price: 500, tag: 'VEG', image: 'images/thf-404-penne-arrabbiata-pasta.svg', description: 'Al dente penne simmered in a bold, spicy tomato, garlic, and Italian herb sauce.', available: true },
    { id: 'THF-405', name: 'Mac N Cheese Pasta', category: 'Pasta & Pizza (12-Inch Thin Crust)', price: 520, tag: 'VEG', image: 'images/thf-405-mac-n-cheese-pasta.svg', description: 'Comforting elbow macaroni folded into a smooth, velvety melted cheese sauce.', available: true },
    { id: 'THF-406', name: 'Farm Fresh Pizza (12-Inch Thin Crust)', category: 'Pasta & Pizza (12-Inch Thin Crust)', price: 520, tag: 'VEG', image: 'images/thf-406-farm-fresh-pizza-12-inch-thin-crust.svg', description: 'Crisp 12-inch hand-stretched thin-crust pizza topped with mozzarella and fresh farm vegetables.', available: true },

    // --- Bakery, Eggless Cakes & Pastries ---
    { id: 'THF-501', name: 'Choco Chip Muffin (150g)', category: 'Bakery, Eggless Cakes & Pastries', price: 48, tag: 'VEG', image: 'images/thf-501-choco-chip-muffin-150g.svg', description: 'Freshly baked soft individual vanilla muffin studded with dark chocolate chips.', available: true },
    { id: 'THF-502', name: 'Fruit Cherry Muffin (150g)', category: 'Bakery, Eggless Cakes & Pastries', price: 48, tag: 'VEG', image: 'images/thf-502-fruit-cherry-muffin-150g.svg', description: 'Soft bakery muffin folded with sweet candied cherries.', available: true },
    { id: 'THF-503', name: 'Blueberry Muffin (150g)', category: 'Bakery, Eggless Cakes & Pastries', price: 58, tag: 'VEG', image: 'images/thf-503-blueberry-muffin-150g.svg', description: 'Moist bakery muffin bursting with sweet-tart blueberries.', available: true },
    { id: 'THF-504', name: 'Drycake Vanilla (150g)', category: 'Bakery, Eggless Cakes & Pastries', price: 96, tag: 'VEG', image: 'images/thf-504-drycake-vanilla-150g.svg', description: 'Classic tea-time vanilla pound cake loaf slice.', available: true },
    { id: 'THF-505', name: 'Drycake Marble (150g)', category: 'Bakery, Eggless Cakes & Pastries', price: 105, tag: 'VEG', image: 'images/thf-505-drycake-marble-150g.svg', description: 'Swirled chocolate and vanilla marbled tea cake.', available: true },
    { id: 'THF-506', name: 'Drycake Fruit (150g)', category: 'Bakery, Eggless Cakes & Pastries', price: 105, tag: 'VEG', image: 'images/thf-506-drycake-fruit-150g.svg', description: 'Traditional spiced tea cake studded with candied fruits and nuts.', available: true },
    { id: 'THF-507', name: 'Drycake Chocochip (150g)', category: 'Bakery, Eggless Cakes & Pastries', price: 143, tag: 'VEG', image: 'images/thf-507-drycake-chocochip-150g.svg', description: 'Rich butter tea cake loaded with dark chocolate chips.', available: true },
    { id: 'THF-508', name: 'Chocolate Brownie', category: 'Bakery, Eggless Cakes & Pastries', price: 110, tag: 'VEG', image: 'images/thf-508-chocolate-brownie.svg', description: 'Dense, fudgy dark chocolate brownie baked with rich cocoa.', available: true },
    { id: 'THF-509', name: 'Walnut Brownie', category: 'Bakery, Eggless Cakes & Pastries', price: 110, tag: 'VEG', image: 'images/thf-509-walnut-brownie.svg', description: 'Fudgy dark chocolate brownie studded with toasted walnut halves.', available: true },
    { id: 'THF-510', name: 'Coffee Brownie', category: 'Bakery, Eggless Cakes & Pastries', price: 120, tag: 'VEG', image: 'images/thf-510-coffee-brownie.svg', description: 'Rich chocolate brownie infused with aromatic roasted espresso.', available: true },
    { id: 'THF-511', name: 'Hazelnut Brownie', category: 'Bakery, Eggless Cakes & Pastries', price: 120, tag: 'VEG', image: 'images/thf-511-hazelnut-brownie.svg', description: 'Fudgy chocolate brownie topped and folded with roasted hazelnuts.', available: true },
    { id: 'THF-512', name: 'Pineapple Pastry', category: 'Bakery, Eggless Cakes & Pastries', price: 96, tag: 'VEG', image: 'images/thf-512-pineapple-pastry.svg', description: 'Light vanilla sponge layered with whipped cream and sweet pineapple compote.', available: true },
    { id: 'THF-513', name: 'Fresh Fruit Pastry', category: 'Bakery, Eggless Cakes & Pastries', price: 96, tag: 'VEG', image: 'images/thf-513-fresh-fruit-pastry.svg', description: 'Soft cream sponge layered and topped with seasonal fresh fruits.', available: true },
    { id: 'THF-514', name: 'Glazing Blueberry Pastry', category: 'Bakery, Eggless Cakes & Pastries', price: 120, tag: 'VEG', image: 'images/thf-514-glazing-blueberry-pastry.svg', description: 'Single-serve vanilla cream pastry finished with a glossy blueberry glaze (₹120–₹205).', available: true },
    { id: 'THF-515', name: 'White Chocolate Mocha Pastry', category: 'Bakery, Eggless Cakes & Pastries', price: 120, tag: 'VEG', image: 'images/thf-515-white-chocolate-mocha-pastry.svg', description: 'Artisan patisserie slice blending velvety white chocolate mousse and espresso notes (₹120–₹205).', available: true },
    { id: 'THF-516', name: 'Black Forest Pastry', category: 'Bakery, Eggless Cakes & Pastries', price: 152, tag: 'VEG', image: 'images/thf-516-black-forest-pastry.svg', description: 'Classic dark chocolate sponge layered with whipped cream, cherries, and chocolate shavings.', available: true },
    { id: 'THF-517', name: 'Hazelnut Praline Pastry', category: 'Bakery, Eggless Cakes & Pastries', price: 152, tag: 'VEG', image: 'images/thf-517-hazelnut-praline-pastry.svg', description: 'Layered chocolate and roasted hazelnut praline crunch patisserie slice.', available: true },
    { id: 'THF-518', name: 'Dutch Truffle Pastry', category: 'Bakery, Eggless Cakes & Pastries', price: 205, tag: 'VEG', image: 'images/thf-518-dutch-truffle-pastry.svg', description: 'Decadent dark chocolate sponge layered with silky Dutch chocolate ganache.', available: true },
    { id: 'THF-519', name: 'Whole Eggless Cake - Fresh Fruit', category: 'Bakery, Eggless Cakes & Pastries', price: 643, tag: 'VEG', image: 'images/thf-519-whole-eggless-cake-fresh-fruit.svg', description: 'Celebration eggless vanilla sponge cake layered with cream and fresh seasonal fruits (starting price ₹643–₹690).', available: true },
    { id: 'THF-520', name: 'Whole Eggless Cake - Pineapple Delight', category: 'Bakery, Eggless Cakes & Pastries', price: 643, tag: 'VEG', image: 'images/thf-520-whole-eggless-cake-pineapple-delight.svg', description: 'Classic eggless pineapple cream celebration cake (starting price ₹643–₹690).', available: true },
    { id: 'THF-521', name: 'Whole Eggless Cake - Chocolate Dutch Truffle', category: 'Bakery, Eggless Cakes & Pastries', price: 691, tag: 'VEG', image: 'images/thf-521-whole-eggless-cake-chocolate-dutch-t.svg', description: 'Rich multi-layered dark chocolate ganache celebration cake (starting price ₹691–₹738).', available: true },
    { id: 'THF-522', name: 'Whole Eggless Cake - White Chocolate Mocha', category: 'Bakery, Eggless Cakes & Pastries', price: 738, tag: 'VEG', image: 'images/thf-522-whole-eggless-cake-white-chocolate-m.svg', description: 'Signature specialty white chocolate and coffee-infused eggless celebration cake (starting price).', available: true },
    { id: 'THF-523', name: 'Whole Eggless Cake - Glazing Blueberry', category: 'Bakery, Eggless Cakes & Pastries', price: 738, tag: 'VEG', image: 'images/thf-523-whole-eggless-cake-glazing-blueberry.svg', description: 'Eggless cream celebration cake finished with a rich blueberry glaze (starting price).', available: true },
    { id: 'THF-524', name: 'Whole Eggless Cake - Hazelnut Praline', category: 'Bakery, Eggless Cakes & Pastries', price: 757, tag: 'VEG', image: 'images/thf-524-whole-eggless-cake-hazelnut-praline.svg', description: 'Gourmet roasted hazelnut crunch and chocolate praline celebration cake (starting price).', available: true },
    { id: 'THF-525', name: 'Whole Eggless Cake - Tiramisu', category: 'Bakery, Eggless Cakes & Pastries', price: 757, tag: 'VEG', image: 'images/thf-525-whole-eggless-cake-tiramisu.svg', description: 'Coffee-soaked sponge and mascarpone-inspired cream eggless celebration cake (starting price).', available: true },

    // --- Cookies & Biscotti (Retail Packs) ---
    { id: 'THF-601', name: 'Honey Oat Crumble Cookies (145g)', category: 'Cookies & Biscotti (Retail Packs)', price: 238, tag: 'VEG', image: 'images/thf-601-honey-oat-crumble-cookies-145g.svg', description: 'Crisp golden oat cookies sweetened with natural honey.', available: true },
    { id: 'THF-602', name: 'Coconut Cookies (160g)', category: 'Cookies & Biscotti (Retail Packs)', price: 238, tag: 'VEG', image: 'images/thf-602-coconut-cookies-160g.svg', description: 'Buttery baked cookies infused with toasted desiccated coconut.', available: true },
    { id: 'THF-603', name: 'Mix Dryfruit Cookies (180g)', category: 'Cookies & Biscotti (Retail Packs)', price: 238, tag: 'VEG', image: 'images/thf-603-mix-dryfruit-cookies-180g.svg', description: 'Handcrafted shortbread cookies loaded with assorted roasted dry fruits.', available: true },
    { id: 'THF-604', name: 'Pista Kaju Cookies (175g)', category: 'Cookies & Biscotti (Retail Packs)', price: 238, tag: 'VEG', image: 'images/thf-604-pista-kaju-cookies-175g.svg', description: 'Rich bakery cookies studded with green pistachios and cashews.', available: true },
    { id: 'THF-605', name: 'No Added Sugar Oats Cookies (155g)', category: 'Cookies & Biscotti (Retail Packs)', price: 262, tag: 'VEG', image: 'images/thf-605-no-added-sugar-oats-cookies-155g.svg', description: 'Wholesome baked oat cookies formulated with no added refined sugar.', available: true },
    { id: 'THF-606', name: 'No Added Sugar Mix Dryfruit Cookies (170g)', category: 'Cookies & Biscotti (Retail Packs)', price: 262, tag: 'VEG', image: 'images/thf-606-no-added-sugar-mix-dryfruit-cookies.svg', description: 'Nut-rich bakery cookies crafted without added refined sugar.', available: true },
    { id: 'THF-607', name: 'Honey, Ginger & Almond Cookies (160g)', category: 'Cookies & Biscotti (Retail Packs)', price: 286, tag: 'VEG', image: 'images/thf-607-honey-ginger-almond-cookies-160g.svg', description: 'Aromatic spiced ginger and honey cookies finished with sliced almonds.', available: true },
    { id: 'THF-608', name: 'Oats & Raisins Cookies (175g)', category: 'Cookies & Biscotti (Retail Packs)', price: 286, tag: 'VEG', image: 'images/thf-608-oats-raisins-cookies-175g.svg', description: 'Classic hearty rolled oat cookies studded with plump raisins.', available: true },
    { id: 'THF-609', name: 'Italian Pistachio Biscotti (175g)', category: 'Cookies & Biscotti (Retail Packs)', price: 333, tag: 'VEG', image: 'images/thf-609-italian-pistachio-biscotti-175g.svg', description: 'Twice-baked crisp Italian coffee biscuits studded with roasted pistachios.', available: true },
    { id: 'THF-610', name: 'Orange Almond Biscotti (175g)', category: 'Cookies & Biscotti (Retail Packs)', price: 333, tag: 'VEG', image: 'images/thf-610-orange-almond-biscotti-175g.svg', description: 'Twice-baked crisp biscotti flavored with zesty candied orange peel and almonds.', available: true },
    { id: 'THF-611', name: 'Roasted Hazelnut Biscotti (190g)', category: 'Cookies & Biscotti (Retail Packs)', price: 429, tag: 'VEG', image: 'images/thf-611-roasted-hazelnut-biscotti-190g.svg', description: 'Signature twice-baked artisan biscotti loaded with whole roasted hazelnuts.', available: true },

    // --- Artisanal Mithai & Beverages ---
    { id: 'THF-701', name: 'Signature Labon® (Per Piece)', category: 'Artisanal Mithai & Beverages', price: 76, tag: 'VEG', image: 'images/thf-701-signature-labon-per-piece.svg', description: 'THF signature artisanal fusion mithai shells crafted with premium nut and chocolate fillings: Pistachio, French Cranberry, Chocolate Hazelnut, Mango Chocolate & White Chocolate (starting price per piece).', available: true },
    { id: 'THF-702', name: 'Curated Labon® & Artisanal Mithai Gift Box', category: 'Artisanal Mithai & Beverages', price: 1120, tag: 'VEG', image: 'images/thf-702-curated-labon-artisanal-mithai-gift.svg', description: 'Assorted luxury festive and gifting hampers featuring signature Labon® varieties (₹1,120–₹2,800).', available: true },
    { id: 'THF-703', name: 'Hand-Layered Baklava (Per Piece)', category: 'Artisanal Mithai & Beverages', price: 43, tag: 'VEG', image: 'images/thf-703-hand-layered-baklava-per-piece.svg', description: 'Crisp golden filo pastry layers filled with chopped nuts and lightly sweetened syrup (₹43–₹143 per piece).', available: true },
    { id: 'THF-704', name: 'Tropical Peach Mocktail', category: 'Artisanal Mithai & Beverages', price: 325, tag: 'VEG', image: 'images/thf-704-tropical-peach-mocktail.svg', description: 'Refreshing house-crafted peach cooler from the beverage bar.', available: true },
    { id: 'THF-705', name: 'Signature Hazelnut Thick Shake', category: 'Artisanal Mithai & Beverages', price: 325, tag: 'VEG', image: 'images/thf-705-signature-hazelnut-thick-shake.svg', description: 'Indulgent signature thick shake from the Specialty Coffee Bar & Thick Shakes menu.', available: true },
    { id: 'THF-706', name: 'Lotus Biscoff Thick Shake', category: 'Artisanal Mithai & Beverages', price: 325, tag: 'VEG', image: 'images/thf-706-lotus-biscoff-thick-shake.svg', description: 'Indulgent caramelized Lotus Biscoff thick shake from the Specialty Coffee Bar & Thick Shakes menu.', available: true },
    { id: 'THF-707', name: 'Specialty Espresso Coffee (Hot / Cold)', category: 'Artisanal Mithai & Beverages', price: 220, tag: 'VEG', image: 'images/thf-707-specialty-espresso-coffee-hot-cold.svg', description: 'Selection from the espresso-based hot and cold specialty coffee bar (priced as listed).', available: true }
  ];

  function resolveItemImage(item) {
    if (typeof ImageRegistry !== 'undefined' && ImageRegistry.getMenuImage) {
      return ImageRegistry.getMenuImage(item);
    }
    return (item && item.image) || 'images/placeholder.svg';
  }

  function getPlaceholder() {
    return (typeof ImageRegistry !== 'undefined' && ImageRegistry.PLACEHOLDER)
      ? ImageRegistry.PLACEHOLDER
      : 'images/placeholder.svg';
  }

  function init(forceReset = false) {
    const existingItems = StorageEngine.get(StorageEngine.KEYS.MENU_ITEMS) || [];
    const hasTHFMenu = existingItems.some(i => String(i.id).startsWith('THF-'));

    if (forceReset || !hasTHFMenu) {
      const hydrated = THF_MENU_ITEMS.map(item => ({
        ...item,
        image: resolveItemImage(item)
      }));
      StorageEngine.set(StorageEngine.KEYS.CATEGORIES, THF_CATEGORIES);
      StorageEngine.set(StorageEngine.KEYS.MENU_ITEMS, hydrated);

      const settings = StorageEngine.get(StorageEngine.KEYS.SETTINGS) || {};
      settings.currency = '₹';
      if (!settings.restaurantName || settings.restaurantName === 'RESTAURANT OS') {
        settings.restaurantName = 'The Hazelnut Factory (THF)';
      }
      if (!settings.address) {
        settings.address = 'Haldwani, Uttarakhand';
      }
      if (settings.taxRate === undefined || settings.taxRate === 8.5) {
        settings.taxRate = 5;
      }
      StorageEngine.set(StorageEngine.KEYS.SETTINGS, settings);
    } else {
      // Backfill missing images on previously saved localStorage menu items
      let changed = false;
      const synced = existingItems.map(item => {
        if (!item.image || String(item.image).includes('via.placeholder.com')) {
          changed = true;
          return { ...item, image: resolveItemImage(item) };
        }
        return item;
      });
      if (changed) {
        StorageEngine.set(StorageEngine.KEYS.MENU_ITEMS, synced);
      }
    }
  }

  function render() {
    init(false);
    renderCategoryFilters();
    renderMenuItems();
    setupModals();
  }

  function renderCategoryFilters() {
    const pillContainer = document.getElementById('menu-admin-category-pills');
    if (!pillContainer) return;

    const categories = ['ALL', ...(StorageEngine.get(StorageEngine.KEYS.CATEGORIES) || [])];
    pillContainer.innerHTML = categories.map(cat => `
      <button class="category-pill ${cat === activeCatFilter ? 'active' : ''}" onclick="Menu.setFilter('${cat.replace(/'/g, "\\'")}')">
        ${cat}
      </button>
    `).join('');
  }

  function setFilter(cat) {
    activeCatFilter = cat;
    render();
  }

  function renderMenuItems() {
    const grid = document.getElementById('menu-items-grid');
    if (!grid) return;

    const searchInput = document.getElementById('menu-admin-search');
    if (searchInput && !searchInput.dataset.bound) {
      searchInput.dataset.bound = 'true';
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderMenuItems();
      });
    }

    const items = StorageEngine.get(StorageEngine.KEYS.MENU_ITEMS) || [];
    const settings = StorageEngine.get(StorageEngine.KEYS.SETTINGS) || {};
    const sym = settings.currency || '₹';
    const fallback = getPlaceholder();

    const filtered = items.filter(i => {
      const matchCat = activeCatFilter === 'ALL' || i.category === activeCatFilter;
      const matchSearch = !searchQuery ||
        i.name.toLowerCase().includes(searchQuery) ||
        (i.description || '').toLowerCase().includes(searchQuery) ||
        (i.category || '').toLowerCase().includes(searchQuery);
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-cart-state" style="grid-column: 1 / -1;">
          <i class="fa-solid fa-book-open"></i>
          <p>No menu items match your filter.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(i => {
      const imgSrc = resolveItemImage(i);
      const isAvailable = i.available !== false;
      return `
        <div class="product-card catalog-card ${isAvailable ? '' : 'sold-out'}">
          <div class="product-img-wrapper">
            <img
              src="${imgSrc}"
              alt="${i.name}"
              loading="lazy"
              onerror="this.onerror=null;this.src='${fallback}';"
            />
            <span class="status-pill-overlay ${isAvailable ? 'available' : 'sold-out'}">
              ${isAvailable ? 'Available' : 'Sold Out'}
            </span>
            <span class="tag-badge ${i.tag === 'NON_VEG' ? 'non-veg' : 'veg'}">${i.tag}</span>
          </div>
          <div class="product-content">
            <div class="product-category-label">${i.category || ''}</div>
            <div class="product-name" title="${i.name}">${i.name}</div>
            <div class="product-desc">${i.description || 'No description'}</div>
            <div class="product-bottom-row">
              <span class="product-price">${sym}${Number(i.price).toFixed(2)}</span>
              <div class="card-action-btns">
                <button type="button" class="card-icon-btn" title="Edit Item" onclick="Menu.openEditModal('${i.id}')">
                  <i class="fa-solid fa-pen"></i>
                </button>
                <button type="button" class="card-icon-btn danger" title="Delete Item" onclick="Menu.deleteItem('${i.id}')">
                  <i class="fa-solid fa-trash"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function setupModals() {
    const addCatBtn = document.getElementById('btn-add-category');
    if (addCatBtn) {
      addCatBtn.onclick = () => {
        const name = prompt('Enter new menu category name:');
        if (!name || !name.trim()) return;
        const cats = StorageEngine.get(StorageEngine.KEYS.CATEGORIES) || [];
        if (!cats.includes(name.trim())) {
          cats.push(name.trim());
          StorageEngine.set(StorageEngine.KEYS.CATEGORIES, cats);
          App.showToast(`Category "${name.trim()}" added.`, 'success');
          render();
        }
      };
    }

    const addBtn = document.getElementById('btn-add-food-item');
    const modal = document.getElementById('menu-modal');
    const form = document.getElementById('menu-item-form');

    if (addBtn) {
      addBtn.onclick = () => {
        form.reset();
        document.getElementById('menu-item-id').value = '';
        document.getElementById('menu-modal-title').textContent = 'Add Menu Item';
        populateCategorySelect();
        modal.classList.remove('hidden');
      };
    }

    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        saveItem();
      };
    }
  }

  function populateCategorySelect() {
    const categorySelect = document.getElementById('menu-item-category');
    const categories = StorageEngine.get(StorageEngine.KEYS.CATEGORIES) || [];
    categorySelect.innerHTML = categories.map(c => `<option value="${c}">${c}</option>`).join('');
  }

  function openEditModal(itemId) {
    const items = StorageEngine.get(StorageEngine.KEYS.MENU_ITEMS) || [];
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    populateCategorySelect();
    document.getElementById('menu-item-id').value = item.id;
    document.getElementById('menu-item-name').value = item.name;
    document.getElementById('menu-item-category').value = item.category;
    document.getElementById('menu-item-price').value = item.price;
    document.getElementById('menu-item-tag').value = item.tag;
    document.getElementById('menu-item-image').value = resolveItemImage(item);
    document.getElementById('menu-item-desc').value = item.description || '';
    document.getElementById('menu-item-available').checked = item.available;

    document.getElementById('menu-modal-title').textContent = 'Edit Menu Item';
    document.getElementById('menu-modal').classList.remove('hidden');
  }

  function saveItem() {
    const id = document.getElementById('menu-item-id').value;
    const items = StorageEngine.get(StorageEngine.KEYS.MENU_ITEMS) || [];

    const itemId = id || `THF-${Date.now().toString().slice(-4)}`;
    const name = document.getElementById('menu-item-name').value.trim();
    const category = document.getElementById('menu-item-category').value;
    const rawImage = document.getElementById('menu-item-image').value.trim();

    const itemData = {
      id: itemId,
      name,
      category,
      price: parseFloat(document.getElementById('menu-item-price').value),
      tag: document.getElementById('menu-item-tag').value,
      image: rawImage || resolveItemImage({ id: itemId, name, category }),
      description: document.getElementById('menu-item-desc').value.trim(),
      available: document.getElementById('menu-item-available').checked
    };

    if (id) {
      const idx = items.findIndex(i => i.id === id);
      if (idx !== -1) items[idx] = itemData;
    } else {
      items.push(itemData);
    }

    StorageEngine.set(StorageEngine.KEYS.MENU_ITEMS, items);
    document.getElementById('menu-modal').classList.add('hidden');
    App.showToast('Menu item updated successfully.', 'success');
    render();
    if (typeof POS !== 'undefined' && POS.renderProducts) POS.renderProducts();
  }

  function deleteItem(itemId) {
    if (!confirm('Are you sure you want to delete this menu item?')) return;
    let items = StorageEngine.get(StorageEngine.KEYS.MENU_ITEMS) || [];
    items = items.filter(i => i.id !== itemId);
    StorageEngine.set(StorageEngine.KEYS.MENU_ITEMS, items);
    App.showToast('Item deleted.', 'warning');
    render();
    if (typeof POS !== 'undefined' && POS.renderProducts) POS.renderProducts();
  }

  return {
    init,
    render,
    setFilter,
    openEditModal,
    deleteItem,
    resetToTHFMenu: () => {
      init(true);
      render();
      if (typeof POS !== 'undefined' && POS.renderProducts) POS.renderProducts();
      App.showToast('THF Haldwani menu loaded.', 'success');
    }
  };
})();
