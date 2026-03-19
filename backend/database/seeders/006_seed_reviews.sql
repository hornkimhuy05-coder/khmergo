-- Seed 006: Reviews (sample reviews for various items)
-- user_id 2 = Sokha Chea, user_id 3 = Dara Pich
-- review_type: destination/tour/hotel/restaurant
-- reference_id matches seed IDs

INSERT INTO reviews (user_id, review_type, reference_id, rating, comment) VALUES
(
  2,
  'destination',
  1,
  5,
  'Angkor Wat is absolutely breathtaking! Watching the sunrise reflected in the moat is one of the most magical experiences I have ever had. A must-visit for anyone coming to Cambodia.'
),
(
  3,
  'destination',
  1,
  5,
  'Truly a world wonder. The sheer scale and artistry of the carvings is mind-blowing. Hire a local guide to understand the history — it makes the experience so much richer.'
),
(
  2,
  'destination',
  3,
  4,
  'Koh Rong is paradise! The beaches are stunning and the bioluminescent plankton at night is like nothing else on earth. Can get crowded in peak season but still worth every penny.'
),
(
  3,
  'destination',
  6,
  4,
  'The Royal Palace is a beautiful slice of Cambodian history and culture. The Silver Pagoda is stunning. Dress code is strictly enforced so bring appropriate clothing.'
),
(
  2,
  'restaurant',
  1,
  5,
  'Malis serves the best Khmer fine dining I have ever tasted. The amok fish was perfectly spiced and the setting is gorgeous. A bit pricey but absolutely worth it for a special occasion.'
),
(
  3,
  'restaurant',
  2,
  5,
  'Sugar Palm is a Siem Reap institution. The food is authentic and delicious, the staff are friendly, and the prices are very reasonable. Order the fish amok!'
),
(
  2,
  'hotel',
  1,
  5,
  'Staying at Raffles Grand Hotel d\'Angkor was a dream. The colonial elegance, impeccable service, and stunning pool create an unforgettable experience. The Elephant Bar is iconic!'
),
(
  3,
  'hotel',
  5,
  4,
  'Sokha Beach Resort has an amazing private beach and the rooms are very comfortable. Great value for a 5-star beach resort in Cambodia. The breakfast buffet is excellent.'
),
(
  2,
  'tour',
  1,
  5,
  'The Angkor Wat Sunrise Tour was perfectly organised. Our guide was incredibly knowledgeable and passionate about Khmer history. The sunrise was magical. Highly recommend!'
),
(
  3,
  'tour',
  3,
  4,
  'Koh Rong Beach Getaway was an amazing escape. The bungalow was simple but charming, the beaches were pristine, and the snorkeling was fantastic. Just watch out for the sand flies!'
);
