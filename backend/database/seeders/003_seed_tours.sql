-- Seed 003: Tours (5 example tours, destination_id refs above seeds)
INSERT INTO tours (title, description, price, duration_days, max_persons, destination_id, image_url) VALUES
(
  'Angkor Wat Sunrise Tour',
  'Witness the magical sunrise over Angkor Wat, explore Angkor Thom, Bayon Temple, Ta Prohm and other major temple complexes with an expert guide. Includes breakfast and transportation.',
  89.00,
  2,
  20,
  1,
  'https://images.unsplash.com/photo-1582747426460-5f47d38c3a1f'
),
(
  'Phnom Penh City Tour',
  'A full-day tour of Cambodia\'s vibrant capital including the Royal Palace, Silver Pagoda, National Museum, Central Market, and the Killing Fields Memorial.',
  35.00,
  1,
  15,
  6,
  'https://images.unsplash.com/photo-1555921015-5532091f6026'
),
(
  'Koh Rong Beach Getaway',
  'Three days of paradise on Koh Rong Island. Includes ferry tickets, beach bungalow accommodation, snorkeling trips, and bioluminescent plankton night swim.',
  150.00,
  3,
  12,
  3,
  'https://images.unsplash.com/photo-1544551763-46a013bb70d5'
),
(
  'Kampot & Kep Countryside',
  'Explore the charming French colonial town of Kampot, ride through pepper plantations, taste Kep crab at the famous crab market, and enjoy Bokor Mountain views.',
  75.00,
  2,
  10,
  5,
  'https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5'
),
(
  'Battambang Heritage Tour',
  'Discover Battambang\'s French colonial architecture, ride the unique bamboo train, visit bat cave exodus at sunset, and explore ancient temples in the countryside.',
  45.00,
  1,
  15,
  10,
  'https://images.unsplash.com/photo-1509316785289-025f5b846b35'
);
