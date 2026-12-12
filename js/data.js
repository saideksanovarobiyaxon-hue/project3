/* Lily Korean Cosmetics — 50 ta mahsulot ma'lumoti */
const PRODUCTS = [
 {
  "id": 1,
  "brand": "COSRX",
  "name": "Advanced Snail 96 Mucin Power Essence",
  "category": "Serum",
  "price": 320000,
  "discount": 15,
  "image": "https://www.hebe.pl/on/demandware.static/-/Sites-PL_Master_Catalog/default/dw17b1520c/images/hi-res/454111_nawilzajaca_esencja_do_twarzy_100_ml_2_4836251_j.jpg",
  "verified": true
 },
 {
  "id": 44,
  "brand": "SKIN1004",
  "name": "Scalp Care Shampoo",
  "category": "Soch parvarishi",
  "price": 112514,
  "discount": 20,
  "image": "assets/products/p44.svg"
 },
 {
  "id": 2,
  "brand": "Torriden",
  "name": "Dive-In Low Molecular Hyaluronic Serum",
  "category": "Serum",
  "price": 295000,
  "discount": 15,
  "image": "https://medias.watsons.com.ph/publishing/TORRIDEN_50054300_DIVE%20IN%20SERUM%2050ML_2-X2bprj5T-zoom.png?version=1765356815",
  "verified": true
 },
 {
  "id": 28,
  "brand": "Round Lab",
  "name": "Dynasty Cream",
  "category": "Krem",
  "price": 231355,
  "discount": 15,
  "image": "assets/products/p28.svg"
 },
 {
  "id": 3,
  "brand": "SKIN1004",
  "name": "Madagascar Centella Ampoule 100ml",
  "category": "Serum",
  "price": 285000,
  "discount": 15,
  "image": "https://www.adorebeauty.com.au/pim_media/000/545/903/SKIN1004_Madagascar_Centella_Ampoule_100ml_001.png?fmt=webp&h=772&w=772",
  "verified": true
 },
 {
  "id": 18,
  "brand": "Round Lab",
  "name": "Rice Milk Toner",
  "category": "Toner",
  "price": 183785,
  "discount": 25,
  "image": "assets/products/p18.svg"
 },
 {
  "id": 4,
  "brand": "Beauty of Joseon",
  "name": "Relief Sun: Rice + Probiotics SPF50+",
  "category": "SPF",
  "price": 180000,
  "discount": 20,
  "image": "https://image-cdn.ubuy.com/sunscreen-korean-skin-care-korean/400_400_100/697378960e228be23c043b0f.jpg",
  "verified": true
 },
 {
  "id": 27,
  "brand": "Purito",
  "name": "Moisturizing Cream",
  "category": "Krem",
  "price": 175922,
  "discount": 20,
  "image": "assets/products/p27.svg"
 },
 {
  "id": 5,
  "brand": "Round Lab",
  "name": "Birch Juice Moisturizing Sunscreen SPF50+",
  "category": "SPF",
  "price": 275000,
  "discount": 10,
  "image": "https://allaboutskindoha.com/cdn/shop/files/ROUNDLAB_BirchJuiceMoisturizingSunscreenSPF50_PA_50mlAllAboutSkinDohaQatar.webp?v=1709653837&width=1946",
  "verified": true
 },
 {
  "id": 39,
  "brand": "COSRX",
  "name": "Low pH Gel Cleanser",
  "category": "Yuz yuvish",
  "price": 231299,
  "discount": 15,
  "image": "assets/products/p39.svg"
 },
 {
  "id": 6,
  "brand": "Anua",
  "name": "Heartleaf 77% Soothing Toner",
  "category": "Toner",
  "price": 260000,
  "discount": 18,
  "image": "https://koreanskincare.com/cdn/shop/files/Product-page-sizes_a6f733ca-d0cb-4dd2-9876-6705b69886e5.jpg?v=1771921350",
  "verified": true
 },
 {
  "id": 49,
  "brand": "COSRX",
  "name": "Argan Hair Oil",
  "category": "Soch parvarishi",
  "price": 199679,
  "discount": 15,
  "image": "assets/products/p49.svg"
 },
 {
  "id": 42,
  "brand": "Anua",
  "name": "Low pH Gel Cleanser",
  "category": "Yuz yuvish",
  "price": 207598,
  "discount": 20,
  "image": "assets/products/p42.svg"
 },
 {
  "id": 11,
  "brand": "Torriden",
  "name": "Glow Deep Serum",
  "category": "Serum",
  "price": 223436,
  "discount": 10,
  "image": "assets/products/p11.svg"
 },
 {
  "id": 22,
  "brand": "Some By Mi",
  "name": "Soothing Toner",
  "category": "Toner",
  "price": 215517,
  "discount": 25,
  "image": "assets/products/p22.svg"
 },
 {
  "id": 25,
  "brand": "Torriden",
  "name": "Dynasty Cream",
  "category": "Krem",
  "price": 65056,
  "discount": 10,
  "image": "assets/products/p25.svg"
 },
 {
  "id": 20,
  "brand": "Etude",
  "name": "Hydrating Toner",
  "category": "Toner",
  "price": 104651,
  "discount": 15,
  "image": "assets/products/p20.svg"
 },
 {
  "id": 46,
  "brand": "Beauty of Joseon",
  "name": "Argan Hair Oil",
  "category": "Soch parvarishi",
  "price": 223380,
  "discount": 10,
  "image": "assets/products/p46.svg"
 },
 {
  "id": 30,
  "brand": "Etude",
  "name": "Rice Wash-Off Mask",
  "category": "Niqob",
  "price": 215461,
  "discount": 25,
  "image": "assets/products/p30.svg"
 },
 {
  "id": 10,
  "brand": "Isntree",
  "name": "Centella Ampoule",
  "category": "Serum",
  "price": 168003,
  "discount": 15,
  "image": "assets/products/p10.svg"
 },
 {
  "id": 29,
  "brand": "Anua",
  "name": "Snail All In One Cream",
  "category": "Krem",
  "price": 96788,
  "discount": 10,
  "image": "assets/products/p29.svg"
 },
 {
  "id": 19,
  "brand": "Anua",
  "name": "Soothing Toner",
  "category": "Toner",
  "price": 239218,
  "discount": 20,
  "image": "assets/products/p19.svg"
 },
 {
  "id": 36,
  "brand": "COSRX",
  "name": "Rice Wash-Off Mask",
  "category": "Niqob",
  "price": 168059,
  "discount": 15,
  "image": "assets/products/p36.svg"
 },
 {
  "id": 48,
  "brand": "Torriden",
  "name": "Repair Hair Treatment",
  "category": "Soch parvarishi",
  "price": 144246,
  "discount": 20,
  "image": "assets/products/p48.svg"
 },
 {
  "id": 40,
  "brand": "Purito",
  "name": "Pore Deep Cleansing Foam",
  "category": "Yuz yuvish",
  "price": 96732,
  "discount": 10,
  "image": "assets/products/p40.svg"
 },
 {
  "id": 33,
  "brand": "Beauty of Joseon",
  "name": "Rice Wash-Off Mask",
  "category": "Niqob",
  "price": 191760,
  "discount": 10,
  "image": "assets/products/p33.svg"
 },
 {
  "id": 43,
  "brand": "Etude",
  "name": "Pore Deep Cleansing Foam",
  "category": "Yuz yuvish",
  "price": 73031,
  "discount": 15,
  "image": "assets/products/p43.svg"
 },
 {
  "id": 14,
  "brand": "Round Lab",
  "name": "Daily Sun Cream SPF50+",
  "category": "SPF",
  "price": 72975,
  "discount": 15,
  "image": "assets/products/p14.svg"
 },
 {
  "id": 26,
  "brand": "COSRX",
  "name": "Snail All In One Cream",
  "category": "Krem",
  "price": 120489,
  "discount": 25,
  "image": "assets/products/p26.svg"
 },
 {
  "id": 38,
  "brand": "Torriden",
  "name": "Green Plum Refreshing Cleanser",
  "category": "Yuz yuvish",
  "price": 175866,
  "discount": 20,
  "image": "assets/products/p38.svg"
 },
 {
  "id": 16,
  "brand": "Etude",
  "name": "Relief Sun SPF50+",
  "category": "SPF",
  "price": 183841,
  "discount": 25,
  "image": "assets/products/p16.svg"
 },
 {
  "id": 37,
  "brand": "Isntree",
  "name": "Pore Deep Cleansing Foam",
  "category": "Yuz yuvish",
  "price": 120433,
  "discount": 25,
  "image": "assets/products/p37.svg"
 },
 {
  "id": 12,
  "brand": "COSRX",
  "name": "Watery Sun Gel SPF50+",
  "category": "SPF",
  "price": 152109,
  "discount": 25,
  "image": "assets/products/p12.svg"
 },
 {
  "id": 23,
  "brand": "Beauty of Joseon",
  "name": "Snail All In One Cream",
  "category": "Krem",
  "price": 144190,
  "discount": 20,
  "image": "assets/products/p23.svg"
 },
 {
  "id": 7,
  "brand": "SKIN1004",
  "name": "Centella Ampoule",
  "category": "Serum",
  "price": 191704,
  "discount": 10,
  "image": "assets/products/p07.svg"
 },
 {
  "id": 35,
  "brand": "Torriden",
  "name": "Calming Face Mask",
  "category": "Niqob",
  "price": 112626,
  "discount": 20,
  "image": "assets/products/p35.svg"
 },
 {
  "id": 15,
  "brand": "Anua",
  "name": "Watery Sun Gel SPF50+",
  "category": "SPF",
  "price": 128408,
  "discount": 10,
  "image": "assets/products/p15.svg"
 },
 {
  "id": 21,
  "brand": "SKIN1004",
  "name": "Rice Milk Toner",
  "category": "Toner",
  "price": 160084,
  "discount": 10,
  "image": "assets/products/p21.svg"
 },
 {
  "id": 50,
  "brand": "Purito",
  "name": "Scalp Care Shampoo",
  "category": "Soch parvarishi",
  "price": 65112,
  "discount": 10,
  "image": "assets/products/p50.svg"
 },
 {
  "id": 34,
  "brand": "Isntree",
  "name": "Hydrating Sheet Mask",
  "category": "Niqob",
  "price": 247193,
  "discount": 25,
  "image": "assets/products/p34.svg"
 },
 {
  "id": 8,
  "brand": "Some By Mi",
  "name": "Glow Deep Serum",
  "category": "Serum",
  "price": 247137,
  "discount": 25,
  "image": "assets/products/p08.svg"
 },
 {
  "id": 13,
  "brand": "Purito",
  "name": "Relief Sun SPF50+",
  "category": "SPF",
  "price": 207542,
  "discount": 20,
  "image": "assets/products/p13.svg"
 },
 {
  "id": 45,
  "brand": "Some By Mi",
  "name": "Repair Hair Treatment",
  "category": "Soch parvarishi",
  "price": 167947,
  "discount": 15,
  "image": "assets/products/p45.svg"
 },
 {
  "id": 17,
  "brand": "Purito",
  "name": "Hydrating Toner",
  "category": "Toner",
  "price": 128352,
  "discount": 10,
  "image": "assets/products/p17.svg"
 },
 {
  "id": 24,
  "brand": "Isntree",
  "name": "Moisturizing Cream",
  "category": "Krem",
  "price": 199623,
  "discount": 15,
  "image": "assets/products/p24.svg"
 },
 {
  "id": 31,
  "brand": "SKIN1004",
  "name": "Hydrating Sheet Mask",
  "category": "Niqob",
  "price": 80894,
  "discount": 20,
  "image": "assets/products/p31.svg"
 },
 {
  "id": 41,
  "brand": "Round Lab",
  "name": "Green Plum Refreshing Cleanser",
  "category": "Yuz yuvish",
  "price": 152165,
  "discount": 25,
  "image": "assets/products/p41.svg"
 },
 {
  "id": 9,
  "brand": "Beauty of Joseon",
  "name": "Niacinamide Serum",
  "category": "Serum",
  "price": 112570,
  "discount": 20,
  "image": "assets/products/p09.svg"
 },
 {
  "id": 47,
  "brand": "Isntree",
  "name": "Scalp Care Shampoo",
  "category": "Soch parvarishi",
  "price": 88813,
  "discount": 25,
  "image": "assets/products/p47.svg"
 },
 {
  "id": 32,
  "brand": "Some By Mi",
  "name": "Calming Face Mask",
  "category": "Niqob",
  "price": 136327,
  "discount": 15,
  "image": "assets/products/p32.svg"
 }
];
