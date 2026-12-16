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
    label: 'All-Day Breakfast & Fry-Ups',
    items: [
      {
        name: 'The Wanstead Full English',
        description: 'Two free-range eggs, crispy back bacon, Cumberland sausages, hash browns, baked beans, grilled tomato & buttered toast.',
        price: '£10.95',
        image:
          'https://images.pexels.com/photos/30925494/pexels-photo-30925494.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        popular: true,
      },
      {
        name: 'Egg Benedict',
        description: 'Two soft poached eggs, carved Wiltshire ham & rich hollandaise sauce on a toasted English muffin.',
        price: '£9.95',
        image:
          'https://images.pexels.com/photos/5620668/pexels-photo-5620668.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        popular: true,
      },
      {
        name: 'Eggs Royale with Smoked Salmon',
        description: 'Poached eggs & Oak-smoked Scottish salmon on toasted sourdough, finished with velvety hollandaise.',
        price: '£11.50',
        image:
          'https://images.pexels.com/photos/3768001/pexels-photo-3768001.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        popular: true,
      },
      {
        name: 'Garden Veggie Breakfast',
        description: 'Poached or fried eggs, grilled halloumi, smashed avocado, mushrooms, grilled tomato, beans & sourdough toast.',
        price: '£10.25',
        image:
          'https://images.pexels.com/photos/4109532/pexels-photo-4109532.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Smashed Avocado & Poached Eggs',
        description: 'Seasoned Hass avocado on artisan toasted sourdough with two runny poached eggs & chilli flakes.',
        price: '£9.50',
        image:
          'https://images.pexels.com/photos/793785/pexels-photo-793785.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Spanish Omelette',
        description: 'Three-egg fluffy omelette folded with diced potatoes, sweet onions, peppers & melted cheddar, served with salad.',
        price: '£8.95',
        image:
          'https://images.pexels.com/photos/8480765/pexels-photo-8480765.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
  {
    id: 'sweet',
    label: 'Pancakes, French Toast & Bowls',
    items: [
      {
        name: 'American Pancake Stack',
        description: 'Fluffy buttermilk pancakes layered with crispy streaky bacon or fresh seasonal berries & pure maple syrup.',
        price: '£8.95',
        image:
          'https://images.pexels.com/photos/22873812/pexels-photo-22873812.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        popular: true,
      },
      {
        name: 'Brioche French Toast',
        description: 'Thick-cut golden brioche dipped in vanilla-cinnamon egg batter, topped with berries, honey & Greek yoghurt.',
        price: '£8.75',
        image:
          'https://images.pexels.com/photos/11243321/pexels-photo-11243321.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Berry Granola & Greek Yoghurt Bowl',
        description: 'Crunchy toasted oat granola layered with thick Greek yoghurt, wildflower honey & fresh forest berries.',
        price: '£6.95',
        image:
          'https://images.pexels.com/photos/30529077/pexels-photo-30529077.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Warm Honey & Banana Porridge',
        description: 'Creamy rolled oats slow-cooked to order with sliced banana, cinnamon & a drizzle of blossom honey.',
        price: '£5.95',
        image:
          'https://images.pexels.com/photos/1321884/pexels-photo-1321884.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
  {
    id: 'lunch',
    label: 'Lunch, Burgers & Melts',
    items: [
      {
        name: 'Chicken Escalope Ciabatta',
        description: 'Crispy golden chicken breast with melted cheddar, crisp lettuce & garlic mayo on warm toasted ciabatta.',
        price: '£9.50',
        image:
          'https://images.pexels.com/photos/14410236/pexels-photo-14410236.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        popular: true,
      },
      {
        name: 'Grilled Chicken & Halloumi Plate',
        description: 'Herb-marinated chicken breast, griddled Cypriot halloumi, seasoned rice & fresh Mediterranean house salad.',
        price: '£11.95',
        image:
          'https://images.pexels.com/photos/6646078/pexels-photo-6646078.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
  {
    id: 'drinks',
    label: 'Barista Coffee, Shakes & Juices',
    items: [
      {
        name: 'Flat White',
        description: 'Double shot of freshly ground espresso topped with silky, micro-foamed whole or oat milk.',
        price: '£3.30',
        image:
          'https://images.pexels.com/photos/9949102/pexels-photo-9949102.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        popular: true,
      },
      {
        name: 'Iced Caramel & White Mocha Latte',
        description: 'Chilled double espresso over ice with creamy milk & sweet white chocolate syrup.',
        price: '£4.25',
        image:
          'https://images.pexels.com/photos/5337017/pexels-photo-5337017.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Freshly Squeezed Orange Juice',
        description: '100% pure Valencia oranges pressed fresh behind the counter every morning.',
        price: '£3.60',
        image:
          'https://images.pexels.com/photos/158053/fresh-orange-juice-squeezed-refreshing-citrus-158053.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
  {
    id: 'catering',
    label: 'Group Bookings & Local Catering',
    items: [
      {
        name: 'Breakfast & Pastry Platters',
        description: 'Freshly baked croissants, fruit pots & hot breakfast rolls prepared for Wanstead offices and family gatherings.',
        price: 'from £7.50 pp',
        image:
          'https://images.pexels.com/photos/5814953/pexels-photo-5814953.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Afternoon Sandwich & Wrap Boxes',
        description: 'Assorted freshly made ciabattas, wraps, salads & cakes ready for collection on High Street.',
        price: 'from £10.50 pp',
        image:
          'https://images.pexels.com/photos/34618704/pexels-photo-34618704.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
];
