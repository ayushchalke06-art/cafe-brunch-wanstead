export interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  popular?: boolean;
}

export interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'breakfast',
    label: 'Breakfast & Brunch',
    items: [
      {
        name: 'Egg Benedict',
        description: 'Poached eggs, ham & silky hollandaise on a toasted English muffin.',
        price: '£11.50',
        image:
          'https://images.pexels.com/photos/5620668/pexels-photo-5620668.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        popular: true,
      },
      {
        name: 'Vegan VG Breakfast',
        description: 'Grilled tomatoes, mushrooms, avocado, baked beans & sourdough — fully plant-based.',
        price: '£10.50',
        image:
          'https://images.pexels.com/photos/6955642/pexels-photo-6955642.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        popular: true,
      },
      {
        name: 'English Breakfast Veggie Set 5',
        description: 'Our five vegetarian favourites, served together on one generous plate.',
        price: '£11.00',
        image:
          'https://images.pexels.com/photos/4109532/pexels-photo-4109532.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Breakfast Platter',
        description: 'A spread of eggs, bacon, sausage, tomato & toast — made for sharing.',
        price: '£14.90',
        image:
          'https://images.pexels.com/photos/30925494/pexels-photo-30925494.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Bacon Egg Sausage',
        description: 'The classic trio, cooked to order and stacked on buttered toast.',
        price: '£9.90',
        image:
          'https://images.pexels.com/photos/8480765/pexels-photo-8480765.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Scrambled Eggs with Scottish Smoked Salmon',
        description: 'Soft scrambled eggs with delicately smoked Scottish salmon on sourdough.',
        price: '£12.90',
        image:
          'https://images.pexels.com/photos/3768001/pexels-photo-3768001.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Poached Eggs and Bacon Toast',
        description: 'Runny poached eggs & crispy bacon atop thick-cut granary toast.',
        price: '£9.50',
        image:
          'https://images.pexels.com/photos/7244372/pexels-photo-7244372.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Tartine Avocat Bacon',
        description: 'Smashed avocado & bacon on open-faced toasted bread, with a lemon kick.',
        price: '£10.20',
        image:
          'https://images.pexels.com/photos/793785/pexels-photo-793785.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
  {
    id: 'sweet',
    label: 'Sweet, Bakery & Bowls',
    items: [
      {
        name: 'Homemade Granola',
        description: 'Baked in-house, served with Greek yoghurt, honey & fresh berries.',
        price: '£7.50',
        image:
          'https://images.pexels.com/photos/30529077/pexels-photo-30529077.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        popular: true,
      },
      {
        name: 'Porridge',
        description: 'Slow-cooked oats with your choice of compote, honey or banana & nut butter.',
        price: '£6.50',
        image:
          'https://images.pexels.com/photos/1321884/pexels-photo-1321884.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        popular: true,
      },
      {
        name: 'Homemade Almond Croissant Cookies',
        description: 'Buttery, frangipane-filled treats baked fresh every morning.',
        price: '£3.20',
        image:
          'https://images.pexels.com/photos/20002837/pexels-photo-20002837.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'French Toast',
        description: 'Brioche soaked in vanilla custard, griddled & dusted with cinnamon sugar.',
        price: '£8.90',
        image:
          'https://images.pexels.com/photos/11243321/pexels-photo-11243321.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Pancake (with Maple Syrup)',
        description: 'A stack of fluffy pancakes with proper Canadian maple syrup & butter.',
        price: '£8.50',
        image:
          'https://images.pexels.com/photos/22873812/pexels-photo-22873812.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
  {
    id: 'lunch',
    label: 'Lunch & Sandwiches',
    items: [
      {
        name: 'Roasted Aubergine Focaccia Sandwich',
        description: 'Mediterranean roasted aubergine, rocket & pesto on our own focaccia.',
        price: '£9.50',
        image:
          'https://images.pexels.com/photos/14410236/pexels-photo-14410236.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Chicken with Rice and Salad',
        description: 'Herb-marinated grilled chicken with seasoned rice & a crisp side salad.',
        price: '£12.50',
        image:
          'https://images.pexels.com/photos/6646078/pexels-photo-6646078.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
  {
    id: 'drinks',
    label: 'Coffee & Fresh Drinks',
    items: [
      {
        name: 'Flat White',
        description: 'Double shot of our house espresso with velvety steamed milk.',
        price: '£3.40',
        image:
          'https://images.pexels.com/photos/9949102/pexels-photo-9949102.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        popular: true,
      },
      {
        name: 'Espresso',
        description: 'Rich, chocolatey single origin — short, strong & satisfying.',
        price: '£2.20',
        image:
          'https://images.pexels.com/photos/2159123/pexels-photo-2159123.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'White Iced Mocha Latte',
        description: 'Espresso over ice with white chocolate & cold milk. Sweet and smooth.',
        price: '£4.50',
        image:
          'https://images.pexels.com/photos/5337017/pexels-photo-5337017.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Fresh Orange Juice in Cup',
        description: 'Squeezed fresh every morning — nothing added, nothing taken away.',
        price: '£3.50',
        image:
          'https://images.pexels.com/photos/158053/fresh-orange-juice-squeezed-refreshing-citrus-158053.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
  {
    id: 'catering',
    label: 'Corporate & Event Catering',
    items: [
      {
        name: 'Office Breakfast Boxes',
        description: 'Individual breakfast boxes delivered to your desk — pastries, granola pots & fruit.',
        price: 'from £8 pp',
        image:
          'https://images.pexels.com/photos/5814953/pexels-photo-5814953.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Corporate Lunch Platters',
        description: 'Focaccia sandwiches, salads & sweets, arranged for sharing in the boardroom.',
        price: 'from £12 pp',
        image:
          'https://images.pexels.com/photos/34618704/pexels-photo-34618704.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Seasonal Dinner Catering',
        description: 'Mediterranean menus for evening events, from intimate dinners to full receptions.',
        price: 'from £20 pp',
        image:
          'https://images.pexels.com/photos/4005229/pexels-photo-4005229.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Hampers & Gift Boxes',
        description: 'Beautifully packed hampers of our cakes, cookies & preserves — for clients or teams.',
        price: 'from £25',
        image:
          'https://images.pexels.com/photos/20699855/pexels-photo-20699855.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
];
