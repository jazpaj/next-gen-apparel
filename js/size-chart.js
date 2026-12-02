/* Body measurements in inches, per size (XS–2XL). Used by the product quick view's
   size guide. Keep in step with the Size Guide page (src/partials/legal-size-guide.html). */
window.NGSizeChart = {
  sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
  charts: {
    'men-tops': { title: 'Men’s tops', anchor: 'mens-tops', rows: [
      ['Chest', ['33–35', '35–37', '38–40', '41–43', '44–46', '47–49']],
      ['Waist', ['27–29', '29–31', '32–34', '35–37', '38–40', '41–43']],
      ['Sleeve', ['32', '33', '34', '35', '36', '36.5']],
    ] },
    'women-tops': { title: 'Women’s tops', anchor: 'womens-tops', rows: [
      ['Bust', ['31–32', '33–34', '35–36', '37–39', '40–42', '43–45']],
      ['Waist', ['24–25', '26–27', '28–29', '30–32', '33–35', '36–38']],
      ['Hips', ['34–35', '36–37', '38–39', '40–42', '43–45', '46–48']],
    ] },
    'men-bottoms': { title: 'Men’s bottoms', anchor: 'mens-bottoms', rows: [
      ['Waist', ['27–28', '29–30', '31–32', '33–34', '35–37', '38–40']],
      ['Hips', ['34–35', '36–37', '38–39', '40–41', '42–44', '45–47']],
      ['Inseam', ['30', '30.5', '31', '31.5', '32', '32']],
    ] },
    'women-bottoms': { title: 'Women’s bottoms', anchor: 'womens-bottoms', rows: [
      ['Waist', ['24–25', '26–27', '28–29', '30–32', '33–35', '36–38']],
      ['Hips', ['34–35', '36–37', '38–39', '40–42', '43–45', '46–48']],
      ['Inseam', ['29', '29.5', '30', '30', '30.5', '30.5']],
    ] },
  },
  // category -> chart group; accessories are one size
  group: { tees: 'tops', hoodies: 'tops', jackets: 'tops', pants: 'bottoms' },
};
