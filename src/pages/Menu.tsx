import ItemCard from '../components/ItemCard';
import WavyLine from '../components/WavyLine';
import BlobShape from '../components/BlobShape';

export default function Menu() {
  const menuSections = [
    {
      title: 'Pastries',
      items: [
        {
          name: 'Chocolate Croissant',
          description: 'Flaky, buttery layers with rich dark chocolate. Perfection in every bite.',
          category: 'Pastries',
          isSpecial: true,
        },
        {
          name: 'Raspberry Cream Cheese Croissant',
          description: 'Sweet-tart raspberry jam and creamy cheese filling in a golden croissant.',
          category: 'Pastries',
        },
        {
          name: 'Peach Cream Cheese Croissant',
          description: 'Fresh peach and smooth cream cheese wrapped in buttery pastry.',
          category: 'Pastries',
        },
        {
          name: 'Pizza Croissant',
          description: 'Savory twist on the classic. Cheese, herbs, and a hint of tomato.',
          category: 'Pastries',
        },
        {
          name: 'Lemon Curd Croissant',
          description: 'Bright, tangy lemon curd in a flaky croissant shell.',
          category: 'Pastries',
        },
        {
          name: 'Apple Cider Morning Bun',
          description: 'Crunchy with sugar, sticky and tart with apple cider. Weekend magic.',
          category: 'Pastries',
          isSpecial: true,
        },
        {
          name: 'Bear Claw',
          description: 'Almond-filled pastry with a crispy sugar topping.',
          category: 'Pastries',
        },
        {
          name: 'Cinnamon Roll',
          description: 'Soft, swirled, and generously frosted. Pure comfort.',
          category: 'Pastries',
        },
      ],
    },
    {
      title: 'Breads',
      items: [
        {
          name: 'Pumpernickel',
          description: 'Dense, dark rye with deep, earthy flavor. Perfect for sandwiches.',
          category: 'Breads',
        },
        {
          name: 'Jewish Rye',
          description: 'Classic caraway-studded rye with a tender crumb.',
          category: 'Breads',
        },
        {
          name: 'Seeded Grit Sourdough',
          description: 'Tangy sourdough studded with seeds and grits for texture.',
          category: 'Breads',
        },
        {
          name: 'Black Pepper Cheddar',
          description: 'Sharp cheddar and cracked black pepper in a savory loaf.',
          category: 'Breads',
        },
        {
          name: 'Black Garlic Gouda',
          description: 'Aged gouda and umami-rich black garlic. Pairs perfectly with everything.',
          category: 'Breads',
          isSpecial: true,
        },
        {
          name: 'Black Garlic Grit',
          description: 'Black garlic and stone-ground grits in a rustic artisan loaf.',
          category: 'Breads',
        },
      ],
    },
    {
      title: 'Sweet Treats',
      items: [
        {
          name: 'Dulce de Leche Brownies',
          description: 'Chocolatey, fudgey, with a hint of salt. The star of the show.',
          category: 'Sweet Treats',
          isSpecial: true,
        },
        {
          name: 'Ginger Molasses Cookies',
          description: 'Warm spices, chewy centers, crispy edges. Pure comfort.',
          category: 'Sweet Treats',
        },
        {
          name: 'Mint Chocolate Cookies',
          description: 'Rich chocolate with a cool mint finish. Addictive.',
          category: 'Sweet Treats',
        },
        {
          name: 'Chocolate Coffee Toffee Cookies',
          description: 'Bold coffee, crunchy toffee, and deep chocolate. For the adventurous.',
          category: 'Sweet Treats',
        },
        {
          name: 'Lemon Bars',
          description: 'Bright, tangy lemon curd on a buttery shortbread base.',
          category: 'Sweet Treats',
        },
        {
          name: 'Blueberry Pie Bars',
          description: 'All the joy of pie in a handheld bar. Jammy, sweet, perfect.',
          category: 'Sweet Treats',
        },
        {
          name: 'Peanut Butter Cup Cheesecake',
          description: 'Creamy cheesecake meets peanut butter and chocolate. Decadent.',
          category: 'Sweet Treats',
        },
        {
          name: 'Oreo Brownie Cheesecake',
          description: 'Layers of brownie, Oreo, and cheesecake. Yes, really.',
          category: 'Sweet Treats',
        },
      ],
    },
    {
      title: 'Savory Bites',
      items: [
        {
          name: 'Everything Pretzel',
          description: 'Soft, chewy, loaded with everything bagel seasoning.',
          category: 'Savory',
        },
        {
          name: 'Jalapeño Cheddar Pretzel',
          description: 'Sharp cheddar and spicy jalapeños in a soft pretzel.',
          category: 'Savory',
        },
        {
          name: 'Jalapeño Pepper Jack Pretzel',
          description: 'Melty pepper jack and jalapeños for extra kick.',
          category: 'Savory',
        },
        {
          name: 'Mom Tarts (Savory)',
          description: 'Hand pies with savory fillings that change weekly.',
          category: 'Savory',
        },
      ],
    },
    {
      title: 'Seasonal Specials',
      items: [
        {
          name: 'Nog Logs',
          description: 'Holiday special. Eggnog-flavored cake rolls. Only in December.',
          category: 'Seasonal',
          isSpecial: true,
        },
        {
          name: 'Seasonal Pies',
          description: 'Rotating fruit and custard pies based on what is fresh and inspiring us.',
          category: 'Seasonal',
          isSpecial: true,
        },
        {
          name: 'Mom Tarts (Sweet)',
          description: 'Sweet hand pies with seasonal fruit fillings.',
          category: 'Seasonal',
        },
      ],
    },
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="bg-brown-700 text-warm-cream py-20 relative overflow-hidden">
        <BlobShape variant={1} color="#FFE24D" className="absolute top-10 right-10 opacity-25" size={300} />
        <BlobShape variant={3} color="#FF8F6E" className="absolute bottom-10 left-10 opacity-25" size={250} />
        <div className="container mx-auto px-6 text-center relative z-10">
          <WavyLine color="#FFE24D" className="max-w-md mx-auto mb-8" />
          <h1 className="mb-6 text-shadow">Our Menu</h1>
          <p className="text-xl text-warm-cream font-heading max-w-2xl mx-auto">
            Artisan pastries, breads, and treats made from scratch every weekend. First come, first served.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20">
        {menuSections.map((section, index) => (
          <div key={index} className="mb-20 last:mb-0">
            <div className="text-center mb-8">
              <h2 className="text-brown-800 mb-4">{section.title}</h2>
              <WavyLine color="#FFE24D" className="max-w-xs mx-auto" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {section.items.map((item, itemIndex) => (
                <ItemCard key={itemIndex} {...item} />
              ))}
            </div>
          </div>
        ))}

        <div className="mt-16 text-center bg-golden-100 rounded-3xl p-8">
          <p className="text-brown-800 text-lg font-heading font-semibold">
            Menu changes weekly based on what inspires us. First come, first served!
          </p>
        </div>
      </div>
    </div>
  );
}
