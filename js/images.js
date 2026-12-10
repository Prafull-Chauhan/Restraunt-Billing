/**
 * Image Registry Module: Central image mapping for all Menu & Inventory items.
 * Replace any path below with your own .jpg / .webp / .png photo inside images/
 * or a full https:// URL without touching any other JavaScript file.
 */
const ImageRegistry = (() => {
  const PLACEHOLDER = 'images/placeholder.svg';

  const MENU_IMAGES = {
    "THF-101": "images/thf-101-greek-yogurt-bowl-with-homemade-gran.svg",
    "THF-102": "images/thf-102-oatmeal-bowl-with-peanut-butter.svg",
    "THF-103": "images/thf-103-blueberry-pancake.svg",
    "THF-104": "images/thf-104-banana-nutella-crepe.svg",
    "THF-105": "images/thf-105-hummus-and-tangy-chickpea-toastie.svg",
    "THF-106": "images/thf-106-avocado-toastie.svg",
    "THF-107": "images/thf-107-hummus-trio.svg",
    "THF-201": "images/thf-201-fried-rice-noodles-with-chilli-panee.svg",
    "THF-202": "images/thf-202-teriyaki-sauce-with-broccoli-rice-bo.svg",
    "THF-203": "images/thf-203-burrito-bowl.svg",
    "THF-204": "images/thf-204-chickpea-avocado-buddha-bowl.svg",
    "THF-301": "images/thf-301-paneer-tikka-roll.svg",
    "THF-302": "images/thf-302-falafel-roll.svg",
    "THF-303": "images/thf-303-vegetable-paneer-kathi-roll.svg",
    "THF-304": "images/thf-304-grilled-veg-cheese-sandwich-in-multi.svg",
    "THF-305": "images/thf-305-smoky-bbq-cottage-cheese-sandwich-in.svg",
    "THF-306": "images/thf-306-mushroom-sandwich.svg",
    "THF-307": "images/thf-307-falafel-sandwich.svg",
    "THF-401": "images/thf-401-alfredo-fettuccine-pasta.svg",
    "THF-402": "images/thf-402-penne-pink-sauce-pasta.svg",
    "THF-403": "images/thf-403-spaghetti-aglio-e-olio-pasta.svg",
    "THF-404": "images/thf-404-penne-arrabbiata-pasta.svg",
    "THF-405": "images/thf-405-mac-n-cheese-pasta.svg",
    "THF-406": "images/thf-406-farm-fresh-pizza-12-inch-thin-crust.svg",
    "THF-501": "images/thf-501-choco-chip-muffin-150g.svg",
    "THF-502": "images/thf-502-fruit-cherry-muffin-150g.svg",
    "THF-503": "images/thf-503-blueberry-muffin-150g.svg",
    "THF-504": "images/thf-504-drycake-vanilla-150g.svg",
    "THF-505": "images/thf-505-drycake-marble-150g.svg",
    "THF-506": "images/thf-506-drycake-fruit-150g.svg",
    "THF-507": "images/thf-507-drycake-chocochip-150g.svg",
    "THF-508": "images/thf-508-chocolate-brownie.svg",
    "THF-509": "images/thf-509-walnut-brownie.svg",
    "THF-510": "images/thf-510-coffee-brownie.svg",
    "THF-511": "images/thf-511-hazelnut-brownie.svg",
    "THF-512": "images/thf-512-pineapple-pastry.svg",
    "THF-513": "images/thf-513-fresh-fruit-pastry.svg",
    "THF-514": "images/thf-514-glazing-blueberry-pastry.svg",
    "THF-515": "images/thf-515-white-chocolate-mocha-pastry.svg",
    "THF-516": "images/thf-516-black-forest-pastry.svg",
    "THF-517": "images/thf-517-hazelnut-praline-pastry.svg",
    "THF-518": "images/thf-518-dutch-truffle-pastry.svg",
    "THF-519": "images/thf-519-whole-eggless-cake-fresh-fruit.svg",
    "THF-520": "images/thf-520-whole-eggless-cake-pineapple-delight.svg",
    "THF-521": "images/thf-521-whole-eggless-cake-chocolate-dutch-t.svg",
    "THF-522": "images/thf-522-whole-eggless-cake-white-chocolate-m.svg",
    "THF-523": "images/thf-523-whole-eggless-cake-glazing-blueberry.svg",
    "THF-524": "images/thf-524-whole-eggless-cake-hazelnut-praline.svg",
    "THF-525": "images/thf-525-whole-eggless-cake-tiramisu.svg",
    "THF-601": "images/thf-601-honey-oat-crumble-cookies-145g.svg",
    "THF-602": "images/thf-602-coconut-cookies-160g.svg",
    "THF-603": "images/thf-603-mix-dryfruit-cookies-180g.svg",
    "THF-604": "images/thf-604-pista-kaju-cookies-175g.svg",
    "THF-605": "images/thf-605-no-added-sugar-oats-cookies-155g.svg",
    "THF-606": "images/thf-606-no-added-sugar-mix-dryfruit-cookies.svg",
    "THF-607": "images/thf-607-honey-ginger-almond-cookies-160g.svg",
    "THF-608": "images/thf-608-oats-raisins-cookies-175g.svg",
    "THF-609": "images/thf-609-italian-pistachio-biscotti-175g.svg",
    "THF-610": "images/thf-610-orange-almond-biscotti-175g.svg",
    "THF-611": "images/thf-611-roasted-hazelnut-biscotti-190g.svg",
    "THF-701": "images/thf-701-signature-labon-per-piece.svg",
    "THF-702": "images/thf-702-curated-labon-artisanal-mithai-gift.svg",
    "THF-703": "images/thf-703-hand-layered-baklava-per-piece.svg",
    "THF-704": "images/thf-704-tropical-peach-mocktail.svg",
    "THF-705": "images/thf-705-signature-hazelnut-thick-shake.svg",
    "THF-706": "images/thf-706-lotus-biscoff-thick-shake.svg",
    "THF-707": "images/thf-707-specialty-espresso-coffee-hot-cold.svg"
};

  const MENU_NAME_IMAGES = {
    "greek yogurt bowl with homemade granola": "images/thf-101-greek-yogurt-bowl-with-homemade-gran.svg",
    "oatmeal bowl with peanut butter": "images/thf-102-oatmeal-bowl-with-peanut-butter.svg",
    "blueberry pancake": "images/thf-103-blueberry-pancake.svg",
    "banana nutella crepe": "images/thf-104-banana-nutella-crepe.svg",
    "hummus and tangy chickpea toastie": "images/thf-105-hummus-and-tangy-chickpea-toastie.svg",
    "avocado toastie": "images/thf-106-avocado-toastie.svg",
    "hummus trio": "images/thf-107-hummus-trio.svg",
    "fried rice / noodles with chilli paneer / manchurian": "images/thf-201-fried-rice-noodles-with-chilli-panee.svg",
    "teriyaki sauce with broccoli rice bowl": "images/thf-202-teriyaki-sauce-with-broccoli-rice-bo.svg",
    "burrito bowl": "images/thf-203-burrito-bowl.svg",
    "chickpea & avocado buddha bowl": "images/thf-204-chickpea-avocado-buddha-bowl.svg",
    "paneer tikka roll": "images/thf-301-paneer-tikka-roll.svg",
    "falafel roll": "images/thf-302-falafel-roll.svg",
    "vegetable paneer kathi roll": "images/thf-303-vegetable-paneer-kathi-roll.svg",
    "grilled veg & cheese sandwich in multigrain panini": "images/thf-304-grilled-veg-cheese-sandwich-in-multi.svg",
    "smoky bbq cottage cheese sandwich in sourdough": "images/thf-305-smoky-bbq-cottage-cheese-sandwich-in.svg",
    "mushroom sandwich": "images/thf-306-mushroom-sandwich.svg",
    "falafel sandwich": "images/thf-307-falafel-sandwich.svg",
    "alfredo fettuccine pasta": "images/thf-401-alfredo-fettuccine-pasta.svg",
    "penne pink sauce pasta": "images/thf-402-penne-pink-sauce-pasta.svg",
    "spaghetti aglio-e-olio pasta": "images/thf-403-spaghetti-aglio-e-olio-pasta.svg",
    "penne arrabbiata pasta": "images/thf-404-penne-arrabbiata-pasta.svg",
    "mac n cheese pasta": "images/thf-405-mac-n-cheese-pasta.svg",
    "farm fresh pizza (12-inch thin crust)": "images/thf-406-farm-fresh-pizza-12-inch-thin-crust.svg",
    "choco chip muffin (150g)": "images/thf-501-choco-chip-muffin-150g.svg",
    "fruit cherry muffin (150g)": "images/thf-502-fruit-cherry-muffin-150g.svg",
    "blueberry muffin (150g)": "images/thf-503-blueberry-muffin-150g.svg",
    "drycake vanilla (150g)": "images/thf-504-drycake-vanilla-150g.svg",
    "drycake marble (150g)": "images/thf-505-drycake-marble-150g.svg",
    "drycake fruit (150g)": "images/thf-506-drycake-fruit-150g.svg",
    "drycake chocochip (150g)": "images/thf-507-drycake-chocochip-150g.svg",
    "chocolate brownie": "images/thf-508-chocolate-brownie.svg",
    "walnut brownie": "images/thf-509-walnut-brownie.svg",
    "coffee brownie": "images/thf-510-coffee-brownie.svg",
    "hazelnut brownie": "images/thf-511-hazelnut-brownie.svg",
    "pineapple pastry": "images/thf-512-pineapple-pastry.svg",
    "fresh fruit pastry": "images/thf-513-fresh-fruit-pastry.svg",
    "glazing blueberry pastry": "images/thf-514-glazing-blueberry-pastry.svg",
    "white chocolate mocha pastry": "images/thf-515-white-chocolate-mocha-pastry.svg",
    "black forest pastry": "images/thf-516-black-forest-pastry.svg",
    "hazelnut praline pastry": "images/thf-517-hazelnut-praline-pastry.svg",
    "dutch truffle pastry": "images/thf-518-dutch-truffle-pastry.svg",
    "whole eggless cake - fresh fruit": "images/thf-519-whole-eggless-cake-fresh-fruit.svg",
    "whole eggless cake - pineapple delight": "images/thf-520-whole-eggless-cake-pineapple-delight.svg",
    "whole eggless cake - chocolate dutch truffle": "images/thf-521-whole-eggless-cake-chocolate-dutch-t.svg",
    "whole eggless cake - white chocolate mocha": "images/thf-522-whole-eggless-cake-white-chocolate-m.svg",
    "whole eggless cake - glazing blueberry": "images/thf-523-whole-eggless-cake-glazing-blueberry.svg",
    "whole eggless cake - hazelnut praline": "images/thf-524-whole-eggless-cake-hazelnut-praline.svg",
    "whole eggless cake - tiramisu": "images/thf-525-whole-eggless-cake-tiramisu.svg",
    "honey oat crumble cookies (145g)": "images/thf-601-honey-oat-crumble-cookies-145g.svg",
    "coconut cookies (160g)": "images/thf-602-coconut-cookies-160g.svg",
    "mix dryfruit cookies (180g)": "images/thf-603-mix-dryfruit-cookies-180g.svg",
    "pista kaju cookies (175g)": "images/thf-604-pista-kaju-cookies-175g.svg",
    "no added sugar oats cookies (155g)": "images/thf-605-no-added-sugar-oats-cookies-155g.svg",
    "no added sugar mix dryfruit cookies (170g)": "images/thf-606-no-added-sugar-mix-dryfruit-cookies.svg",
    "honey, ginger & almond cookies (160g)": "images/thf-607-honey-ginger-almond-cookies-160g.svg",
    "oats & raisins cookies (175g)": "images/thf-608-oats-raisins-cookies-175g.svg",
    "italian pistachio biscotti (175g)": "images/thf-609-italian-pistachio-biscotti-175g.svg",
    "orange almond biscotti (175g)": "images/thf-610-orange-almond-biscotti-175g.svg",
    "roasted hazelnut biscotti (190g)": "images/thf-611-roasted-hazelnut-biscotti-190g.svg",
    "signature labon\u00ae (per piece)": "images/thf-701-signature-labon-per-piece.svg",
    "curated labon\u00ae & artisanal mithai gift box": "images/thf-702-curated-labon-artisanal-mithai-gift.svg",
    "hand-layered baklava (per piece)": "images/thf-703-hand-layered-baklava-per-piece.svg",
    "tropical peach mocktail": "images/thf-704-tropical-peach-mocktail.svg",
    "signature hazelnut thick shake": "images/thf-705-signature-hazelnut-thick-shake.svg",
    "lotus biscoff thick shake": "images/thf-706-lotus-biscoff-thick-shake.svg",
    "specialty espresso coffee (hot / cold)": "images/thf-707-specialty-espresso-coffee-hot-cold.svg"
};

  const INVENTORY_IMAGES = {
    "INV-01": "images/inv-01-roasted-turkish-hazelnuts.svg",
    "INV-02": "images/inv-02-belgian-dark-couverture-chocolate.svg",
    "INV-03": "images/inv-03-fresh-hass-avocados.svg",
    "INV-04": "images/inv-04-specialty-arabica-espresso-beans.svg"
};

  const INVENTORY_NAME_IMAGES = {
    "roasted turkish hazelnuts": "images/inv-01-roasted-turkish-hazelnuts.svg",
    "belgian dark couverture chocolate": "images/inv-02-belgian-dark-couverture-chocolate.svg",
    "fresh hass avocados": "images/inv-03-fresh-hass-avocados.svg",
    "specialty arabica espresso beans": "images/inv-04-specialty-arabica-espresso-beans.svg"
};

  const CATEGORY_FALLBACKS = {
    "All-Day Breakfast & Toasties": "images/thf-101-greek-yogurt-bowl-with-homemade-gran.svg",
    "Wholesome Bowls": "images/thf-201-fried-rice-noodles-with-chilli-panee.svg",
    "Sandwiches & Rolls": "images/thf-301-paneer-tikka-roll.svg",
    "Pasta & Pizza (12-Inch Thin Crust)": "images/thf-406-farm-fresh-pizza-12-inch-thin-crust.svg",
    "Bakery, Eggless Cakes & Pastries": "images/thf-518-dutch-truffle-pastry.svg",
    "Cookies & Biscotti (Retail Packs)": "images/thf-601-honey-oat-crumble-cookies-145g.svg",
    "Artisanal Mithai & Beverages": "images/thf-705-signature-hazelnut-thick-shake.svg"
};

  function isUsableUrl(src) {
    if (!src || typeof src !== 'string') return false;
    const trimmed = src.trim();
    if (!trimmed) return false;
    if (trimmed.includes('via.placeholder.com')) return false;
    return true;
  }

  function getMenuImage(itemOrId) {
    if (!itemOrId) return PLACEHOLDER;

    if (typeof itemOrId === 'object') {
      if (isUsableUrl(itemOrId.image)) return itemOrId.image.trim();
      if (itemOrId.id && MENU_IMAGES[itemOrId.id]) return MENU_IMAGES[itemOrId.id];
      if (itemOrId.name) {
        const byName = MENU_NAME_IMAGES[String(itemOrId.name).toLowerCase().trim()];
        if (byName) return byName;
      }
      if (itemOrId.category && CATEGORY_FALLBACKS[itemOrId.category]) {
        return CATEGORY_FALLBACKS[itemOrId.category];
      }
      return PLACEHOLDER;
    }

    const key = String(itemOrId).trim();
    return MENU_IMAGES[key] || MENU_NAME_IMAGES[key.toLowerCase()] || PLACEHOLDER;
  }

  function getInventoryImage(itemOrId) {
    if (!itemOrId) return PLACEHOLDER;

    if (typeof itemOrId === 'object') {
      if (isUsableUrl(itemOrId.image)) return itemOrId.image.trim();
      if (itemOrId.id && INVENTORY_IMAGES[itemOrId.id]) return INVENTORY_IMAGES[itemOrId.id];
      if (itemOrId.name) {
        const byName = INVENTORY_NAME_IMAGES[String(itemOrId.name).toLowerCase().trim()];
        if (byName) return byName;
      }
      return PLACEHOLDER;
    }

    const key = String(itemOrId).trim();
    return INVENTORY_IMAGES[key] || INVENTORY_NAME_IMAGES[key.toLowerCase()] || PLACEHOLDER;
  }

  return {
    PLACEHOLDER,
    MENU_IMAGES,
    INVENTORY_IMAGES,
    CATEGORY_FALLBACKS,
    getMenuImage,
    getInventoryImage
  };
})();
