const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const Category = require('./models/Category');

dotenv.config();

const categoriesData = [
  {
    name: 'SHAMPOO',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4i3fRY5A0k5fgjECoT9HHExVycxbGK9-6VjVwoEUshHSSds9HNFBe29-1MqLx3EJc-9LUNWqI9wmss3Cz6EIlsumBuP01wVUuUJEYCpDZfRKGEgmCDPQAwkadLF84FSipO1qu6wpIXJMYASbAeNriuksp1aOCAEG6QLhz7SgrPCR3LUSbhC9KO7jrHs1Nopp6WcxTJoMG5OdDXb1CFI1mFWFx7awyWIaRqpNyE6te9tEKHiEaCMSFRXHnH7hmKxugAXCLNq0NYow'
  },
  {
    name: 'CONDITIONER',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDiRZsA5uHRIpgA3W1WeEvrgUVr38IVY3wSIpDmKUhrb-7m62ETodyRayWDhw3p33Py4sy_43hBt19B7_QUc6xUwk0CQXSvdytT3npovM3I3cWdy5eFy-rtdRSSSvSE0GsHK4ZhiR9KQwbaMhiJe87-xXPhw7lfVIbBf6UhgVXSJ1Q-IIgi9_udv-310UX2YLONtLp7-2ygKgG69pXQZpesj-IYulPPQ80Hb1jQkF1WAfsesV7qIc5Gygix-8hgJm_SxiZ6c-x1Unw'
  },
  {
    name: 'HAIR OIL',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTlaiB5EHB5XJdLGbSnlaaYLG3xYvso-NMVI4QnzTW-qjg5HTj6OxY9OHsTkNQhP5eLNrtvhcJnbI56J0hZOhs32R_nBk_feGuSCuNoMoejKk2WLwrRxcBy-ghmER9yYlj9RtJecN82sDrNjz2J9KqwNa6lBIVXU4daSev5odwOWyQzptTiS7-MVRQ5IecS3v3Mx79qpTdzhCh8mWQ17S_eP5CpnhtB2yHOLBTkVzsd0KypTKuFimrl9c3J_tQGZXBmkNJPx0yy9w'
  },
  {
     name: 'TREATMENTS',
     image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2wnXgt2DTOhE-ekf5Vq9oYROFinzrZ6KWD0ZR5de_ZOun-0hXnkA_wnnEQ3L_g4cSeHEVzjo4sjfH-fVTRNkHC3SiKLezUkI5Rtct4abso6SCTwrgY6P3tiXHPqK6iKBhUqdjoCDHWYRE94YmM2W2GQHdBTAI6KUwwSeXMTC47Jiiohgp3dVSmdmsQ-tSU9KqFodo8d_OmaufnV5coUnrdUEcpWIETitGWDoCeYJmB8agab-rWlGfnC4hRI_GzQi9GfB9MhuETVg'
  }
];

const productsData = [
  {
    name: 'REVITALIZING CLEANSE',
    category: 'shampoo',
    subCategory: 'Botanical Complex & Amino Acids',
    price: 42.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNCHmlPshUfpyK6ZIMViQlUyUopaLp5mxNhu0fpjxl67NOu0t26LAXRYS9Yy-5cbgTKdKoJG2FtXcLapgULvoWF6Ztt_oEhsb4r_vD6kDVqqSlJ_EuCi1veme2SgjmqcKRIPGvWZTUKZvRpCpfufigaos8Xczzwr63WbdnrHYHzjpo5Phf585EG5KfAgUUxrTz20nTuElSa4pYpy1bZUv5egwhUYnEu8rjFCyBdjbg3GAQxIHEwqTVk1dMrUICeB7zGNcp8DeWiIY',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYRD74iQCWvOz51LELRI23dK9zQMgsAt2TufoIFb8A9lkZdnXmoIigDJIrGY8EcZuqlWhA-LlOsxzXiaehfVUkKD8pY9yIMr1OzeAuA07NkEf3eR2HtNl0HTIjyfY8NdgZHXkewk3m0-a-mCd9j8SDZrGEDvXfmPJk_pxLkx7hCLwbU5FoJJN0i6E5NhG697HF9d6ED2oIl3xAOrFqhJigBP0-elrYUtQ13hRB8OLBnZJj9NnZoMYcgtyiMzb74pDZAKlbNNhnufQ',
    description: 'A botanical-infused deep-cleansing shampoo designed to strip away impurities and environmental residue without drying your scalp. Fortified with silk amino acids to rebuild hair protein, adding weightless body and high-gloss bounce.',
    sizes: ['250ML', '500ML'],
    isBestSeller: true,
    benefits: [
      'Deeply purifies the scalp of product buildup and pollution',
      'Infuses essential amino acids to rebuild damaged hair fibers',
      'pH balanced formulation prevents frizz and moisture loss',
      'Safe for daily use on all hair types, including color-treated hair'
    ],
    ingredients: 'Aqua (Water/Eau), Sodium Lauroyl Methyl Isethionate, Cocamidopropyl Betaine, Silk Amino Acids, Aloe Barbadensis Leaf Juice, Camellia Sinensis (Green Tea) Leaf Extract, Panax Ginseng Root Extract, Glycerin, Panthenol, Citric Acid, Salicylic Acid, Phenoxyethanol, Parfum.',
    rating: 4.8,
    numReviews: 142,
    hairTypes: ['straight', 'wavy', 'curly', 'coil'],
    stock: 50,
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBNCHmlPshUfpyK6ZIMViQlUyUopaLp5mxNhu0fpjxl67NOu0t26LAXRYS9Yy-5cbgTKdKoJG2FtXcLapgULvoWF6Ztt_oEhsb4r_vD6kDVqqSlJ_EuCi1veme2SgjmqcKRIPGvWZTUKZvRpCpfufigaos8Xczzwr63WbdnrHYHzjpo5Phf585EG5KfAgUUxrTz20nTuElSa4pYpy1bZUv5egwhUYnEu8rjFCyBdjbg3GAQxIHEwqTVk1dMrUICeB7zGNcp8DeWiIY',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCYRD74iQCWvOz51LELRI23dK9zQMgsAt2TufoIFb8A9lkZdnXmoIigDJIrGY8EcZuqlWhA-LlOsxzXiaehfVUkKD8pY9yIMr1OzeAuA07NkEf3eR2HtNl0HTIjyfY8NdgZHXkewk3m0-a-mCd9j8SDZrGEDvXfmPJk_pxLkx7hCLwbU5FoJJN0i6E5NhG697HF9d6ED2oIl3xAOrFqhJigBP0-elrYUtQ13hRB8OLBnZJj9NnZoMYcgtyiMzb74pDZAKlbNNhnufQ'
    ]
  },
  {
    name: 'MOISTURE SURGE',
    category: 'shampoo',
    subCategory: 'Hyaluronic Acid & Silk Protein',
    price: 48.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFH9BwXAhm21j20vpKFYl3HJ9j-O4u12oFZ2vc2PDlF-6lmvpINiIIgqnjtU0hYKYzb9SpaCJz0d_08_6fQr2XxMM4z1hFmjrG8NRVSpsY3DbDeFrx02G7qfm7kmZzgmLFSXcfAqNnswsfyVUlSyc8RPSs2J1NGxzbjHz0E4Lq3Ju6e9zJx8RP4Yw1rieAnpaql4Tp8194ng6Tm4ZHOeckO9g-XH9X41wDGoz7lrAMYcse5DAZxLOLEslcWg68dLMTcAJGWeDcmL0',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPf9jYr_kXbb811Dr2quAu7dKnNnajhhdiXzifSAZL9bc3-YOqrJtVUgbBe5AkzfFo-7FwTIngi9bGqYnhYt6EQLlUrpbjXM9sQtqOshm6lZTr1wfY0uprO9vT57gsd_KG85PENHVHmOyoyfkdu9GSeNc4M0kuTJrESfHzL9-R-jT7IYpq0pfRPkMdaubv6dY0pJwLH6x9hoOwqQXjxFHbxkkYro7eS3V4fFKGqdp-MGNW0E2sHZ5yS8OYkBr0ciZSy01skDViChM',
    description: 'An ultra-hydrating cleanser designed for dry, thirsty hair. Packed with triple-weight hyaluronic acid to pull in moisture and silk protein to lock it down, delivering immediate suppleness and mirror-like shine.',
    sizes: ['250ML', '500ML'],
    benefits: [
      'Draws intensive moisture into the hair core with hyaluronic acid',
      'Smooths the cuticle to reduce water loss and lock in shine',
      'Provides exceptional detangling and slip during washing',
      'Improves hair elasticity and reduces breakages'
    ],
    ingredients: 'Aqua (Water/Eau), Sodium Cocoyl Isethionate, Cocamidopropyl Hydroxysultaine, Sodium Hyaluronate, Hydrolyzed Silk, Argania Spinosa Kernel Oil, Panthenol, Tocopheryl Acetate, Glycol Distearate, Phenoxyethanol, Ethylhexylglycerin, Linalool, Fragrance.',
    rating: 4.9,
    numReviews: 98,
    hairTypes: ['curly', 'coil', 'wavy', 'straight'],
    stock: 45,
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCFH9BwXAhm21j20vpKFYl3HJ9j-O4u12oFZ2vc2PDlF-6lmvpINiIIgqnjtU0hYKYzb9SpaCJz0d_08_6fQr2XxMM4z1hFmjrG8NRVSpsY3DbDeFrx02G7qfm7kmZzgmLFSXcfAqNnswsfyVUlSyc8RPSs2J1NGxzbjHz0E4Lq3Ju6e9zJx8RP4Yw1rieAnpaql4Tp8194ng6Tm4ZHOeckO9g-XH9X41wDGoz7lrAMYcse5DAZxLOLEslcWg68dLMTcAJGWeDcmL0',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBPf9jYr_kXbb811Dr2quAu7dKnNnajhhdiXzifSAZL9bc3-YOqrJtVUgbBe5AkzfFo-7FwTIngi9bGqYnhYt6EQLlUrpbjXM9sQtqOshm6lZTr1wfY0uprO9vT57gsd_KG85PENHVHmOyoyfkdu9GSeNc4M0kuTJrESfHzL9-R-jT7IYpq0pfRPkMdaubv6dY0pJwLH6x9hoOwqQXjxFHbxkkYro7eS3V4fFKGqdp-MGNW0E2sHZ5yS8OYkBr0ciZSy01skDViChM'
    ]
  },
  {
    name: 'VOLUME INFUSION',
    category: 'shampoo',
    subCategory: 'Sea Kelp & Biotin Complex',
    price: 38.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAd-Ja7upP7ubZZo9Z6gsb6_ns7l9Z4QCgthWnMnh4-wxmV2TMtKDjZ2Z1IUqVOWBGUmlu1T2lmafEW6UdCBtbw_NxSWqFU-7eENDoFzCnSWTi7QRf4sYc0CaixHDrJ4Kr8ny6PqheB1_jfptLBrZ1gjdZ6VXLBsltRWYqDhIny451puYhZ2CEx8wrsTFhtb-kD5xCyFImAvp2EzK3pzvNOCcL5O1_LjWwXUjjZwfmFqA5t1BkkoIuDqC9SYENFqQpajxClWgRKJHs',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCyvJW3N75FBDroOJ0m-sgDcsI6ytVkGzxqpsoaW4kaiXJWkkn9HW9C7KiRHCp73kVFuCRRbFqJQKKILNYWB6COEZifRtLx-EGflfG3TlZIcPbqe91OH6D-RDoK6e1W0RZsIHm-1MGJCVYQL_ZqLuTOZP4bwV3D0wggvaBS1YLxM90_nHTfQ8o6P7Y__oUnsyeJSHV5xb6869o-6EL541jeoNl_RFLKhvzw2nW3MsPECwWxW4tWQ1unMKUYSR-ortm46CvH55tfN3U',
    description: 'Specifically engineered for fine and limp hair, this shampoo lifts hair at the root while coating each strand with protective sea kelp minerals and high-potency biotin, generating instant density and long-lasting fullness.',
    sizes: ['250ML', '500ML'],
    benefits: [
      'Amplifies fine strands with nourishing sea kelp extract',
      'Fortified with biotin to support hair strand strength and density',
      'Provides lightweight moisture that never weighs hair down',
      'Creates a clean, full-bodied look with airy texture'
    ],
    ingredients: 'Aqua (Water/Eau), Lauryl Glucoside, Sodium Coco-Sulfate, Macrocystis Pyrifera (Sea Kelp) Extract, Biotin, Hydrolyzed Wheat Protein, Salvia Officinalis (Sage) Leaf Extract, Citric Acid, Benzyl Alcohol, Potassium Sorbate, Limonene.',
    rating: 4.7,
    numReviews: 76,
    hairTypes: ['straight', 'wavy'],
    stock: 60,
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAd-Ja7upP7ubZZo9Z6gsb6_ns7l9Z4QCgthWnMnh4-wxmV2TMtKDjZ2Z1IUqVOWBGUmlu1T2lmafEW6UdCBtbw_NxSWqFU-7eENDoFzCnSWTi7QRf4sYc0CaixHDrJ4Kr8ny6PqheB1_jfptLBrZ1gjdZ6VXLBsltRWYqDhIny451puYhZ2CEx8wrsTFhtb-kD5xCyFImAvp2EzK3pzvNOCcL5O1_LjWwXUjjZwfmFqA5t1BkkoIuDqC9SYENFqQpajxClWgRKJHs',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCyvJW3N75FBDroOJ0m-sgDcsI6ytVkGzxqpsoaW4kaiXJWkkn9HW9C7KiRHCp73kVFuCRRbFqJQKKILNYWB6COEZifRtLx-EGflfG3TlZIcPbqe91OH6D-RDoK6e1W0RZsIHm-1MGJCVYQL_ZqLuTOZP4bwV3D0wggvaBS1YLxM90_nHTfQ8o6P7Y__oUnsyeJSHV5xb6869o-6EL541jeoNl_RFLKhvzw2nW3MsPECwWxW4tWQ1unMKUYSR-ortm46CvH55tfN3U'
    ]
  },
  {
    name: 'DETOXIFYING CLAY',
    category: 'shampoo',
    subCategory: 'Kaolin & Tea Tree Extract',
    price: 45.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdjQQ4KbEqRIp33J9OiHLXLXLK86fjRgzgrgnOq0Yt2us0tmhaY8BmJAWJlmaLQN_C3oCByKHAipwoGQVs6fNMD49_m-BPMa83QIe4W208jE3GCtzpWDvkD6XicUPJBXSfB57eHTHHS3_mvT1odnPShY6QB0jK6_4S8FHUMhs6sR8KHakr2MY2-irGnNdL8cA4a_0zAW2i1-YuACt_Fry8c-yfdv-eTYZh9wP54xYjrlcXySBFOmY28Fr7bazpwOFisCjA8T8Dh_E',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCk7i3FcmR0VVOKWqppRGDpi-WzfjLLVgw51KLBOvXkm-mo7Awd5teSXqhe3H-_-mk1fZ9muC7Eor8qTw7yWuRuarHVghy6SFhnopeilp9Fihokkg0BJ8T_SD9vzeOYTUCpE5b4ZXDUPbyv_BbfZ11XeQyeIjCG1uI49MmlOc7xFh5H7XXfI5RUeTRrgxuhvxWZ_h3gmaHou82jZLnpsY_Vig7UguX9cZzYrgTkf4HBGSQoocY4z-ArvZ2wTXhwQqRzBjhuV8cIt3U',
    description: 'An advanced scalp treatment shampoo formulated with mineral-rich kaolin clay to absorb excess sebum and clarifying tea tree oil to relieve itching. Restores natural scalp homeostasis and adds fresh bounce.',
    sizes: ['250ML', '500ML'],
    benefits: [
      'Gently absorbs excess oils and product residues using natural clay',
      'Tea tree oil purifies the scalp and provides a soothing cooling sensation',
      'Restores perfect oil-water balance to overactive sebaceous glands',
      'Provides a healthy, deeply refreshed scalp foundation'
    ],
    ingredients: 'Aqua (Water/Eau), Kaolin Clay, Sodium Lauroyl Methyl Isethionate, Cocamidopropyl Betaine, Melaleuca Alternifolia (Tea Tree) Leaf Oil, Mentha Piperita (Peppermint) Oil, Charcoal Powder, Glycerin, Sodium Benzoate, Citric Acid.',
    rating: 4.6,
    numReviews: 88,
    hairTypes: ['straight', 'wavy', 'curly', 'coil'],
    stock: 40,
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAdjQQ4KbEqRIp33J9OiHLXLXLK86fjRgzgrgnOq0Yt2us0tmhaY8BmJAWJlmaLQN_C3oCByKHAipwoGQVs6fNMD49_m-BPMa83QIe4W208jE3GCtzpWDvkD6XicUPJBXSfB57eHTHHS3_mvT1odnPShY6QB0jK6_4S8FHUMhs6sR8KHakr2MY2-irGnNdL8cA4a_0zAW2i1-YuACt_Fry8c-yfdv-eTYZh9wP54xYjrlcXySBFOmY28Fr7bazpwOFisCjA8T8Dh_E',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCk7i3FcmR0VVOKWqppRGDpi-WzfjLLVgw51KLBOvXkm-mo7Awd5teSXqhe3H-_-mk1fZ9muC7Eor8qTw7yWuRuarHVghy6SFhnopeilp9Fihokkg0BJ8T_SD9vzeOYTUCpE5b4ZXDUPbyv_BbfZ11XeQyeIjCG1uI49MmlOc7xFh5H7XXfI5RUeTRrgxuhvxWZ_h3gmaHou82jZLnpsY_Vig7UguX9cZzYrgTkf4HBGSQoocY4z-ArvZ2wTXhwQqRzBjhuV8cIt3U'
    ]
  },
  {
    name: 'SILK REPAIR',
    category: 'shampoo',
    subCategory: 'Ceramides & Keratin',
    price: 52.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgUsNqSArype9OiyUwOrraxzpqPxb7q0wWfp10O1KIt8YE0v3Wzji86AYHxe-QAMXA6qIAiyvu90_CU1oNFqJKE4X-pOhB2MjpKNG17ULuq3W-kmlkSGFnsLRKK6JmJFUs3TOZFQ6KamKVkf22RF6FAwohWnsrl-HN3CX8qYbBFSaAVepymLG6zNgrpUpAaQP0OuA4f3T1m_JlJB3BnzzdQmqbEefwXX3wTi44NqygqTGn_xSNC4CHPoVsnbD2Wnu7sQ1-Az27n4k',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAL3_PBP9Rpdghmeqt2w80OcALuIB9AD43wLN76eTMJdF4bFSvsQ1mjg9Qz-O7NRU2RKOAAkY2Z085QOsS09c9EM23JKserjsAxDc2JORFqo0SXi_hrIN_WwZSv1IgVRtLnoBRj_Y3NzeObmKXR1kP4G6elE7go3ZT8W-ADtgYZ8aFEgb0qDS8L5P_EY1-l_JB3lwWckTZ--Rv1QGg_t3UJsOBxn0H0gcYgBVH9skZiFtJyrq2fXEeHKsD8biSXTySYpbTi4JD3DI',
    description: 'An elite reparative cleanser formulated for heat-damaged, chemically-treated, or highly vulnerable hair. Rich ceramides reconstruct intercellular lipids, while hydrolyzed keratin reinforces structural bonds to stop split ends.',
    sizes: ['250ML', '500ML'],
    benefits: [
      'Reconstructs broken protein bonds and split ends with Keratin',
      'Ceramides reinforce hair fibers against future mechanical or heat damage',
      'Deeply conditions the cuticle to eliminate coarse, rough textures',
      'Provides an immediate smooth, glass-like finish'
    ],
    ingredients: 'Aqua (Water/Eau), Hydrolyzed Keratin, Ceramide NP, Ceramide AP, Sodium Lauroyl Sarcosinate, Cocamidopropyl Betaine, Shea Butter Glycerides, Glycerin, Guar Hydroxypropyltrimonium Chloride, Citric Acid, Phenoxyethanol.',
    rating: 4.9,
    numReviews: 112,
    hairTypes: ['straight', 'wavy', 'curly', 'coil'],
    stock: 35,
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDgUsNqSArype9OiyUwOrraxzpqPxb7q0wWfp10O1KIt8YE0v3Wzji86AYHxe-QAMXA6qIAiyvu90_CU1oNFqJKE4X-pOhB2MjpKNG17ULuq3W-kmlkSGFnsLRKK6JmJFUs3TOZFQ6KamKVkf22RF6FAwohWnsrl-HN3CX8qYbBFSaAVepymLG6zNgrpUpAaQP0OuA4f3T1m_JlJB3BnzzdQmqbEefwXX3wTi44NqygqTGn_xSNC4CHPoVsnbD2Wnu7sQ1-Az27n4k',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCAL3_PBP9Rpdghmeqt2w80OcALuIB9AD43wLN76eTMJdF4bFSvsQ1mjg9Qz-O7NRU2RKOAAkY2Z085QOsS09c9EM23JKserjsAxDc2JORFqo0SXi_hrIN_WwZSv1IgVRtLnoBRj_Y3NzeObmKXR1kP4G6elE7go3ZT8W-ADtgYZ8aFEgb0qDS8L5P_EY1-l_JB3lwWckTZ--Rv1QGg_t3UJsOBxn0H0gcYgBVH9skZiFtJyrq2fXEeHKsD8biSXTySYpbTi4JD3DI'
    ]
  },
  {
    name: 'COLOR GUARD',
    category: 'shampoo',
    subCategory: 'UV Filter & Pomegranate',
    price: 44.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCdo2LTf7Fpy9WwvKda_cOp0MrlCZtKhM3J0jqV5_WNYiKz9NG5tFX2UXgKBTnYVCFA0ckqkEMuNcDWrDRJN74YxGaT_DpKa0r9twbqnQnt9dWzpo3DY2uK7jFcBd3lnwKab9dYwbNKl88qX1LYQjYB_5MDrAjU46Ow-ARHiXJERQyeUnDjx5pZ02KwI2OS9HNaRVV-fd9Xb5Aolvf6ECWyez6KTk8ILpnd3DjK-3ZsGmIlU34WiXWnkUWsOPLjclrF8mFsIXq9D8',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFdLMdI0bBTkENjRVQBqsGGjpdQV8rKO54g3qmYTM1g0yXqtpV2Ap2fViews2JPsfCpybaoyzeLtD-eTyaPV1QWQ-BQ8gvPelI9WPCu5SCo9AZyL4U-DtJ5ZVoLyKB-Q6YUeH6lFHK9hWAmNUXcjFuJEvS9pPH0c03aCzY9BJWE6fDf9osQWdFYizSC4y-uoH9GiyZ8NEcE-6VLwF48ebkL9IkBdSrVdet0SVNu_KlbQmtOMuTmj2LYrrmMfH5-qxV8hrR2TFqxWo',
    description: 'A dedicated shade-preserving shampoo that forms an invisible multi-shield barrier. Advanced UV filters block color-fading sun rays, while pomegranate extract delivers vital antioxidants to keep colors vibrant.',
    sizes: ['250ML', '500ML'],
    benefits: [
      'Shields colored hair from UV-induced degradation and fading',
      'Pomegranate antioxidants locks in pigment depth and dimension',
      'Infuses brilliant, multi-dimensional shine to highlights',
      'Gentle, sulfate-free formula preserves professional salon tone'
    ],
    ingredients: 'Aqua (Water/Eau), Sodium Methyl Cocoyl Taurate, Punica Granatum (Pomegranate) Fruit Extract, Ethylhexyl Methoxycinnamate (UV Filter), Helianthus Annuus (Sunflower) Seed Extract, Vitamin E, Panthenol, Glycerin, Citric Acid.',
    rating: 4.8,
    numReviews: 65,
    hairTypes: ['straight', 'wavy', 'curly', 'coil'],
    stock: 25,
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCCdo2LTf7Fpy9WwvKda_cOp0MrlCZtKhM3J0jqV5_WNYiKz9NG5tFX2UXgKBTnYVCFA0ckqkEMuNcDWrDRJN74YxGaT_DpKa0r9twbqnQnt9dWzpo3DY2uK7jFcBd3lnwKab9dYwbNKl88qX1LYQjYB_5MDrAjU46Ow-ARHiXJERQyeUnDjx5pZ02KwI2OS9HNaRVV-fd9Xb5Aolvf6ECWyez6KTk8ILpnd3DjK-3ZsGmIlU34WiXWnkUWsOPLjclrF8mFsIXq9D8',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBFdLMdI0bBTkENjRVQBqsGGjpdQV8rKO54g3qmYTM1g0yXqtpV2Ap2fViews2JPsfCpybaoyzeLtD-eTyaPV1QWQ-BQ8gvPelI9WPCu5SCo9AZyL4U-DtJ5ZVoLyKB-Q6YUeH6lFHK9hWAmNUXcjFuJEvS9pPH0c03aCzY9BJWE6fDf9osQWdFYizSC4y-uoH9GiyZ8NEcE-6VLwF48ebkL9IkBdSrVdet0SVNu_KlbQmtOMuTmj2LYrrmMfH5-qxV8hrR2TFqxWo'
    ]
  },
  {
    name: 'CURL DEFINE',
    category: 'shampoo',
    subCategory: 'Argan Oil & Aloe Vera',
    price: 39.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4YTXT0XAAqs_SD5CYbTRdkpWzUrnmsasAS6pPG_9SMQuXVC7qNkKVIwLISKwZ6Jwr5qiCXnPABIyTi91EpwK7Qb2fHAE_QDTRAj8X2Z-eKRX2MT3JCGUO9QbGfR1CB9U_xE4EfHHxxPtLRmZshYtTEfeOqa0qcb-d4SVPB9C02nHbl5hA1avhjrqZRWHkR9O1S8akgmgeJ-5RYI8mxEwKG_hsM3w36iYPUhjHiMrr0lntfuhHOGH09rUP3hc8tx_uVtHZyC2zGSM',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVuxWJ_NGXNT6rDCPNpVl3iX2hG5Y_EjcETDjbm-ARIbbd2ZHEHWTxUnBsiigFWaU03TShh1ZVwnfTrthjECcH65BpyLywBvvZRjwqqHeVLMYroJn8UMtG1LOB59rDbA3tJOe280gw4EXu72-kFXNU3AGrif7uaCL-VmACIPrpLx_Y-4WSaboyq7wRlH8WJ9befcfjYAtu7QetgFwxRV9eo6RHzi9es6O5q0zz0GPEO7xTi4sTowhQ4IL7PZ1ozwUH497rpRPK234',
    description: 'A sulfate-free, high-moisture formula crafted specifically for waves, curls, and coils. Cold-pressed argan oil delivers deep lipids to the hair fiber, while aloe vera juice controls frizz, creating springy, defined curl patterns.',
    sizes: ['250ML', '500ML'],
    benefits: [
      'Controls frizz and flyaways in high humidity',
      'Provides intense elastic hydration to keep curls bouncy',
      'Sulfate-free formulation prevents drying out natural curls',
      'Smooths and defines curl grouping for structured waves'
    ],
    ingredients: 'Aqua (Water/Eau), Aloe Barbadensis Leaf Juice, Argania Spinosa (Argan) Kernel Oil, Cocamidopropyl Betaine, Sodium Lauroyl Methyl Isethionate, Polyquaternium-10, Glycerin, Hydrolyzed Rice Protein, Potassium Sorbate.',
    rating: 4.7,
    numReviews: 93,
    hairTypes: ['curly', 'coil', 'wavy'],
    stock: 22,
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA4YTXT0XAAqs_SD5CYbTRdkpWzUrnmsasAS6pPG_9SMQuXVC7qNkKVIwLISKwZ6Jwr5qiCXnPABIyTi91EpwK7Qb2fHAE_QDTRAj8X2Z-eKRX2MT3JCGUO9QbGfR1CB9U_xE4EfHHxxPtLRmZshYtTEfeOqa0qcb-d4SVPB9C02nHbl5hA1avhjrqZRWHkR9O1S8akgmgeJ-5RYI8mxEwKG_hsM3w36iYPUhjHiMrr0lntfuhHOGH09rUP3hc8tx_uVtHZyC2zGSM',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAVuxWJ_NGXNT6rDCPNpVl3iX2hG5Y_EjcETDjbm-ARIbbd2ZHEHWTxUnBsiigFWaU03TShh1ZVwnfTrthjECcH65BpyLywBvvZRjwqqHeVLMYroJn8UMtG1LOB59rDbA3tJOe280gw4EXu72-kFXNU3AGrif7uaCL-VmACIPrpLx_Y-4WSaboyq7wRlH8WJ9befcfjYAtu7QetgFwxRV9eo6RHzi9es6O5q0zz0GPEO7xTi4sTowhQ4IL7PZ1ozwUH497rpRPK234'
    ]
  },
  {
    name: 'SILKY GLOW SHAMPOO',
    category: 'shampoo',
    subCategory: 'Argan Oil & Keratin Formula',
    price: 28.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJkNNrjvA8G59CPuqxTb6P6z46xxDsWSW7H37VCjqiKHDO7Md2sXeycu2BfShdlCVKuu_6kfCoNuh6TtM5-zX6kpoXXaLTkE2QUwKlOinnUbDn41APzBz9tcAiOqihgtw7uv5P57H4hsj6D00_cDj5GRB6gY8vUG3Hf7tX35zhvtuiy6fxsPyhhyKPfVInACYMKuyOlVXPngzSEcnMJzQgrXs6c44_kh5AQFqOKb8Kh5B4U_s5uBf_O9t_Q9VmI06VTev8bHl7p7Y',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgeqB9MGevQAkPCnG1w0YcnKrZatKfxCxGw9lJYhoRnRV2p3SD3m_SKwALTz3jzshbFtIX_N-6oZ1koQqOZn77g7lNlDNSlFKWuQJPJ_iwDbybzxVjvhV-Drw7YGdgKc5Xz1YUTusnJrCq1vjPOnSSXlFsJ277w1Bp3rq4mr04lOb1ABu4I1oJMMU6nk7ZzlIRNyyFdb_RC9GZDOuVt0kpNnrIMuR6JZ0l20PrAXLL7EJvm4zKxG4k6ytIRnRUobA46avkfqvnOew',
    description: 'A restorative cleanser designed to infuse hair with deep hydration and mirror-like shine. Our clinical-grade formula smooths the cuticle and protects against environmental stressors, leaving hair weightless and brilliantly luminous.',
    sizes: ['250ML', '500ML'],
    isBestSeller: true,
    benefits: [
      'Sulfate-free and paraben-free formula',
      'Enhances light reflection for visible shine',
      'Safe for color-treated and keratin-treated hair',
      'Infused with cold-pressed marula oil and organic argan kernel oil'
    ],
    ingredients: 'Aqua (Water/Eau), Sodium Lauroyl Methyl Isethionate, Cocamidopropyl Betaine, Sclerocarya Birrea Seed Oil (Marula), Argania Spinosa Kernel Oil, Glycerin, Fragrance/Parfum, Sodium Chloride, Panthenol, Citric Acid, Phenoxyethanol.',
    rating: 4.9,
    numReviews: 231,
    hairTypes: ['straight', 'wavy', 'curly', 'coil'],
    stock: 80,
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBJkNNrjvA8G59CPuqxTb6P6z46xxDsWSW7H37VCjqiKHDO7Md2sXeycu2BfShdlCVKuu_6kfCoNuh6TtM5-zX6kpoXXaLTkE2QUwKlOinnUbDn41APzBz9tcAiOqihgtw7uv5P57H4hsj6D00_cDj5GRB6gY8vUG3Hf7tX35zhvtuiy6fxsPyhhyKPfVInACYMKuyOlVXPngzSEcnMJzQgrXs6c44_kh5AQFqOKb8Kh5B4U_s5uBf_O9t_Q9VmI06VTev8bHl7p7Y',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAgeqB9MGevQAkPCnG1w0YcnKrZatKfxCxGw9lJYhoRnRV2p3SD3m_SKwALTz3jzshbFtIX_N-6oZ1koQqOZn77g7lNlDNSlFKWuQJPJ_iwDbybzxVjvhV-Drw7YGdgKc5Xz1YUTusnJrCq1vjPOnSSXlFsJ277w1Bp3rq4mr04lOb1ABu4I1oJMMU6nk7ZzlIRNyyFdb_RC9GZDOuVt0kpNnrIMuR6JZ0l20PrAXLL7EJvm4zKxG4k6ytIRnRUobA46avkfqvnOew'
    ]
  },
  {
    name: 'GLOW CONDITIONER',
    category: 'conditioner',
    subCategory: 'Silk Protein & Jojoba',
    price: 32.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBj1SlkFg1Qtrbo1douLhmScxce4KWpbAe7bdI4DMb41WyUaJnyNaqSOX-cVbB-9cSpaZPJ16h8TwUboR2ptAyzGgcu5e8-LHuzjCN8P13jGMxOfonIo2rH4sxBZ7rz0qkcOEUokFPdGOz1SYREgUWE5-kfMUV0rVNE7w4Qh7TF-_uLrfFcwLuVBfmnmtHEP1Do0sxrATk0KhN0pe6VJW4I-OKblvoNJb8ck97yOJbRViSm3DjEJ_l50VZh5RyJhFSrqs9dv78JsoA',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRh_Q0KNYyUZwvMMTdWfLvp7L1xjvMLC9flC1re8JqGUN_eajv18eTpZSBf5aM-icur2hPcnOxhBWkFh9ac6G7tmAFUu_iLj38cSa24W9eTMLog83EFqt59rCwBtOpAUONseXXjF9MSvGhaPoaa3knIiaSGgeZxDgiAUtdx2rlqhShea3AaiV-GXjNWKXQ1JmYmqZcz-8lwpdKworz0Qon5hZ8bbb1FCpDU7wKz0EcbvgwnOR3Nu5cd4nySGNGbGxYY2DNTSGfuYM',
    description: 'A luxurious post-shampoo conditioner formulated with hydrolyzed silk proteins and vitamin-rich jojoba oil. Restores deep moisture, seals cuticles, and provides phenomenal silkiness without weighing down fine hair.',
    sizes: ['250ML', '500ML'],
    benefits: [
      'Instantly smooths cuticle scales to maximize gloss and detangling',
      'Jojoba oil seals hair fiber with non-comedogenic lipid barrier',
      'Dramatically reduces blow-dry and styling friction damages',
      'Provides weightless flow and high fluid movement'
    ],
    ingredients: 'Aqua (Water/Eau), Cetearyl Alcohol, Simmondsia Chinensis (Jojoba) Seed Oil, Hydrolyzed Silk, Behentrimonium Chloride, Glycerin, Panthenol, Dimethiconol, Phenoxyethanol, Citric Acid.',
    rating: 4.8,
    numReviews: 164,
    hairTypes: ['straight', 'wavy', 'curly', 'coil'],
    stock: 50,
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBj1SlkFg1Qtrbo1douLhmScxce4KWpbAe7bdI4DMb41WyUaJnyNaqSOX-cVbB-9cSpaZPJ16h8TwUboR2ptAyzGgcu5e8-LHuzjCN8P13jGMxOfonIo2rH4sxBZ7rz0qkcOEUokFPdGOz1SYREgUWE5-kfMUV0rVNE7w4Qh7TF-_uLrfFcwLuVBfmnmtHEP1Do0sxrATk0KhN0pe6VJW4I-OKblvoNJb8ck97yOJbRViSm3DjEJ_l50VZh5RyJhFSrqs9dv78JsoA',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDRh_Q0KNYyUZwvMMTdWfLvp7L1xjvMLC9flC1re8JqGUN_eajv18eTpZSBf5aM-icur2hPcnOxhBWkFh9ac6G7tmAFUu_iLj38cSa24W9eTMLog83EFqt59rCwBtOpAUONseXXjF9MSvGhaPoaa3knIiaSGgeZxDgiAUtdx2rlqhShea3AaiV-GXjNWKXQ1JmYmqZcz-8lwpdKworz0Qon5hZ8bbb1FCpDU7wKz0EcbvgwnOR3Nu5cd4nySGNGbGxYY2DNTSGfuYM'
    ]
  },
  {
    name: 'ILLUMINATING OIL',
    category: 'hair oil',
    subCategory: 'Argan & Jojoba Blend',
    price: 45.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcOJayfDpp-YmoWEfzB3eajyZh6FBwYvzNjqHAzjBKVaVUlQmRY7DD7aFUVIMJ6-MAmbjWnzYx5vJQUsA68mjl1M0h2CR8ngLW0I1y7wnPfKjQ2wqGDnTHZWwv9Mki7SRR0VY-3Pz1YId3mRxspREzlMX_gzGM5HBk4ReR1V7YnymoqkuE206-l7N1_RdSPiq5duACoyOxxoUMweTPNez6kWuFGVNNwWSL0vZN2D8kk5aNMWkFYgVSz28tjgCuBPyK-IAqtANexsA',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9dPpWAVqklLcbSxo2crRekjxtzDeHHtWjwvL6pxven7YhdHehjA7r91TWtKia44Ub_DbltX85A3B-YEXFRZRsR84QrAKULgq2jtRfUOnFSENuNXbBnqJ1yQxSmpd8Pdt1iRB6jafiDX3ZWQ0Ea5cLFVi6612OEwpQOxenPg5y36wZWi0Z5aBEOukUgHKtxKBFSENZEArTA3cTUY-Nnq5KWJUiDlnemdc7Ik95AV0sj2i4FKvmj6jd7rMhEdpAJiIoxKMdeNKbB78',
    description: 'An ultra-refined, non-greasy capillary serum. Absorbs instantly into the hair cortex to restore depleted natural oils, eliminate split ends, and deliver a brilliant editorial-ready glow.',
    sizes: ['30ML'],
    benefits: [
      'Eliminates styling frizz and flyaways instantly',
      'Provides deep hair fiber lipid nourishment without heavy residues',
      'Protects locks from high-temperature flat irons up to 450°F',
      'Leaves an intoxicating premium woody-floral scent'
    ],
    ingredients: 'Cyclopentasiloxane, Dimethiconol, Argania Spinosa Kernel Oil, Simmondsia Chinensis Seed Oil, Marula Seed Oil, Fragrance/Parfum, Tocopheryl Acetate.',
    rating: 4.9,
    numReviews: 195,
    hairTypes: ['straight', 'wavy', 'curly', 'coil'],
    stock: 40,
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCcOJayfDpp-YmoWEfzB3eajyZh6FBwYvzNjqHAzjBKVaVUlQmRY7DD7aFUVIMJ6-MAmbjWnzYx5vJQUsA68mjl1M0h2CR8ngLW0I1y7wnPfKjQ2wqGDnTHZWwv9Mki7SRR0VY-3Pz1YId3mRxspREzlMX_gzGM5HBk4ReR1V7YnymoqkuE206-l7N1_RdSPiq5duACoyOxxoUMweTPNez6kWuFGVNNwWSL0vZN2D8kk5aNMWkFYgVSz28tjgCuBPyK-IAqtANexsA',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB9dPpWAVqklLcbSxo2crRekjxtzDeHHtWjwvL6pxven7YhdHehjA7r91TWtKia44Ub_DbltX85A3B-YEXFRZRsR84QrAKULgq2jtRfUOnFSENuNXbBnqJ1yQxSmpd8Pdt1iRB6jafiDX3ZWQ0Ea5cLFVi6612OEwpQOxenPg5y36wZWi0Z5aBEOukUgHKtxKBFSENZEArTA3cTUY-Nnq5KWJUiDlnemdc7Ik95AV0sj2i4FKvmj6jd7rMhEdpAJiIoxKMdeNKbB78'
    ]
  },
  {
    name: 'REPAIR MASK',
    category: 'treatments',
    subCategory: 'Intensive Deep Conditioning',
    price: 38.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCIjOGwLX8frXvspfxq0xSpRey8Kk7e_YBA4MgSIxycovpPjHTheA5o2FwJVXHpdMg9HVvGyMcZrYvyoSj-n9SPQlrJmckgczSpaV35u-j2jtsDtInhFqUgPyFYVfz4fVJzcqPAJHLMKpcEyuUnKzJzHFI2FWtTSBohihYsXKfIJaVW0elmxTmERI7o6urMIgrqOBSXeVAEjEGHMt7ZqZ-hqG682xaUNNPotgAkEhF1nQBorhNxObpWWIsf5GOFmPkQH1Mt_Rl_gRo',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlKFOiOeg2MTSSSt-R9-3rasu80eBMfjVU1gGbgnBLYjdG9QNmqtOjIDhfR4TTjD46NsV4EHyIoem8Zbd3VKnkHb6t89Cf4yaPopyg0oFMSmduX4aO9m1F0WZ3mSoYL9gDzzUzAI3mOfM1OEb4t6iVPN4jhB2qvjHP0aJCgW9x7wMkCrNbz3sTBGhz7IVU8s2QqfZje6HnHW8sVjubTrmTlcdCSck4hweAC8Lf28g3IbMvSWUDmuu-xIW3rv1ekU0eQD68Hgb27tE',
    description: 'A deep conditioning repair butter designed to heal severely dry, over-processed, or split-prone hair. Generous concentrations of shea butter and argan butter fill hair micro-cavities for spectacular texture repair.',
    sizes: ['100ML', '250ML'],
    benefits: [
      'Intensively restores dry and extremely damaged structures',
      'Provides long-term moisture buffer against styling fatigue',
      'Dramatically softens coarse, thick, and curly textures',
      'Improves hair mechanical resistance to brushing and heat'
    ],
    ingredients: 'Aqua (Water/Eau), Butyrospermum Parkii Butter, Argania Spinosa Kernel Oil, Cetearyl Alcohol, Behentrimonium Methosulfate, Glycerin, Hydrolyzed Wheat Protein, Phenoxyethanol, Lactic Acid.',
    rating: 4.9,
    numReviews: 147,
    hairTypes: ['straight', 'wavy', 'curly', 'coil'],
    stock: 35,
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCIjOGwLX8frXvspfxq0xSpRey8Kk7e_YBA4MgSIxycovpPjHTheA5o2FwJVXHpdMg9HVvGyMcZrYvyoSj-n9SPQlrJmckgczSpaV35u-j2jtsDtInhFqUgPyFYVfz4fVJzcqPAJHLMKpcEyuUnKzJzHFI2FWtTSBohihYsXKfIJaVW0elmxTmERI7o6urMIgrqOBSXeVAEjEGHMt7ZqZ-hqG682xaUNNPotgAkEhF1nQBorhNxObpWWIsf5GOFmPkQH1Mt_Rl_gRo',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDlKFOiOeg2MTSSSt-R9-3rasu80eBMfjVU1gGbgnBLYjdG9QNmqtOjIDhfR4TTjD46NsV4EHyIoem8Zbd3VKnkHb6t89Cf4yaPopyg0oFMSmduX4aO9m1F0WZ3mSoYL9gDzzUzAI3mOfM1OEb4t6iVPN4jhB2qvjHP0aJCgW9x7wMkCrNbz3sTBGhz7IVU8s2QqfZje6HnHW8sVjubTrmTlcdCSck4hweAC8Lf28g3IbMvSWUDmuu-xIW3rv1ekU0eQD68Hgb27tE'
    ]
  },
  {
    name: 'LEAVE-IN SHINE',
    category: 'treatments',
    subCategory: 'Sleek & Protect Spray',
    price: 26.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2wnXgt2DTOhE-ekf5Vq9oYROFinzrZ6KWD0ZR5de_ZOun-0hXnkA_wnnEQ3L_g4cSeHEVzjo4sjfH-fVTRNkHC3SiKLezUkI5Rtct4abso6SCTwrgY6P3tiXHPqK6iKBhUqdjoCDHWYRE94YmM2W2GQHdBTAI6KUwwSeXMTC47Jiiohgp3dVSmdmsQ-tSU9KqFodo8d_OmaufnV5coUnrdUEcpWIETitGWDoCeYJmB8agab-rWlGfnC4hRI_GzQi9GfB9MhuETVg',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8ACX4G6-eqWsyHp86Z6PetqKoQusG3wpNLx4NmfkLSj5n9nQDiP89jj1lj2fGwObALL8qH-XbGNqlvTX3i6L8WM4Ac4c1zjl1MVtdhI8xARKMc_6eYWdSZtMOqgl2lnjC9efBde9lzeQ4ZHDgAKf_6nOyFWuKBlZCrB0V7NTc9wZdWHdblDhQpcIm3lgdT_oRZDPVWm6LI6fvRS2_w2AJs3SFa28jynKcDPqFufVjl6kNsnfxkNVTckQiXvdEPUhFOuiDzDf3RkU',
    description: 'An airy aerosol protectant spray that seals the styling cuticle and elevates light refraction. Provides active thermal protection and shields your hair from smog, dust, and dynamic daily pollution.',
    sizes: ['200ML'],
    benefits: [
      'Gives instant glass hair shine without feeling oily or heavy',
      'Provides active thermal defense from hot iron tools',
      'Shields hair cuticles from structural environmental dust build-up',
      'Perfect styling primer and finisher for ultra-straight looks'
    ],
    ingredients: 'Aqua (Water/Eau), Cyclopentasiloxane, Alcohol Denat., PEG-40 Hydrogenated Castor Oil, Keratin Amino Acids, Panthenol, Polyquaternium-16, Cetrimonium Chloride, Phenoxyethanol, Citric Acid.',
    rating: 4.7,
    numReviews: 86,
    hairTypes: ['straight', 'wavy'],
    stock: 45,
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD2wnXgt2DTOhE-ekf5Vq9oYROFinzrZ6KWD0ZR5de_ZOun-0hXnkA_wnnEQ3L_g4cSeHEVzjo4sjfH-fVTRNkHC3SiKLezUkI5Rtct4abso6SCTwrgY6P3tiXHPqK6iKBhUqdjoCDHWYRE94YmM2W2GQHdBTAI6KUwwSeXMTC47Jiiohgp3dVSmdmsQ-tSU9KqFodo8d_OmaufnV5coUnrdUEcpWIETitGWDoCeYJmB8agab-rWlGfnC4hRI_GzQi9GfB9MhuETVg',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC8ACX4G6-eqWsyHp86Z6PetqKoQusG3wpNLx4NmfkLSj5n9nQDiP89jj1lj2fGwObALL8qH-XbGNqlvTX3i6L8WM4Ac4c1zjl1MVtdhI8xARKMc_6eYWdSZtMOqgl2lnjC9efBde9lzeQ4ZHDgAKf_6nOyFWuKBlZCrB0V7NTc9wZdWHdblDhQpcIm3lgdT_oRZDPVWm6LI6fvRS2_w2AJs3SFa28jynKcDPqFufVjl6kNsnfxkNVTckQiXvdEPUhFOuiDzDf3RkU'
    ]
  },
  {
    name: 'LUSTRE HAIR OIL',
    category: 'hair oil',
    subCategory: 'Intensive Repair',
    price: 48.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuQn5oRzp4QNXLYN1b0p2hEhmSkFJMlwDtmQfvkGJmIfkR2dMms3zkHQKlStfQZvk66KoeG_7LD-46YngbpSoKuMh0RdN4XOezuODdl2geiGV0Opf5uBnjaRRN6aNnQPgmODjOqqtxMiTYYntBVVaK8b90OC_Q3qgyGYo801sBTG_bwLg4UrErVwjvHu1wVHhAfD_4uz1rJpZboEb008kCkUwwS50QlPIX5Ze1O3838ynyRl_bt3eYdbGw0jNujOCUrk_SHEC8GVw',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9dPpWAVqklLcbSxo2crRekjxtzDeHHtWjwvL6pxven7YhdHehjA7r91TWtKia44Ub_DbltX85A3B-YEXFRZRsR84QrAKULgq2jtRfUOnFSENuNXbBnqJ1yQxSmpd8Pdt1iRB6jafiDX3ZWQ0Ea5cLFVi6612OEwpQOxenPg5y36wZWi0Z5aBEOukUgHKtxKBFSENZEArTA3cTUY-Nnq5KWJUiDlnemdc7Ik95AV0sj2i4FKvmj6jd7rMhEdpAJiIoxKMdeNKbB78',
    description: 'An elite botanical oil that targets split ends, dryness, and mechanical damage. Cold-pressed seeds supply pure oleic and linoleic acids, protecting cuticles from friction and heat styling up to 420°F.',
    sizes: ['30ML'],
    benefits: [
      'Eliminates dry split ends and seals the cuticle layer',
      'Provides deep cortex nutrition without flattening fine hair strands',
      'Instantly smooths cuticle flyaways with premium velvet texture',
      'Can be applied on wet, damp, or dry hair as a protective seal'
    ],
    ingredients: 'Argania Spinosa Kernel Oil, Simmondsia Chinensis Seed Oil, Sclerocarya Birrea Seed Oil (Marula), Caprylic/Capric Triglyceride, Fragrance.',
    rating: 4.9,
    numReviews: 312,
    hairTypes: ['straight', 'wavy', 'curly', 'coil'],
    stock: 35,
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBuQn5oRzp4QNXLYN1b0p2hEhmSkFJMlwDtmQfvkGJmIfkR2dMms3zkHQKlStfQZvk66KoeG_7LD-46YngbpSoKuMh0RdN4XOezuODdl2geiGV0Opf5uBnjaRRN6aNnQPgmODjOqqtxMiTYYntBVVaK8b90OC_Q3qgyGYo801sBTG_bwLg4UrErVwjvHu1wVHhAfD_4uz1rJpZboEb008kCkUwwS50QlPIX5Ze1O3838ynyRl_bt3eYdbGw0jNujOCUrk_SHEC8GVw',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB9dPpWAVqklLcbSxo2crRekjxtzDeHHtWjwvL6pxven7YhdHehjA7r91TWtKia44Ub_DbltX85A3B-YEXFRZRsR84QrAKULgq2jtRfUOnFSENuNXbBnqJ1yQxSmpd8Pdt1iRB6jafiDX3ZWQ0Ea5cLFVi6612OEwpQOxenPg5y36wZWi0Z5aBEOukUgHKtxKBFSENZEArTA3cTUY-Nnq5KWJUiDlnemdc7Ik95AV0sj2i4FKvmj6jd7rMhEdpAJiIoxKMdeNKbB78'
    ]
  },
  {
    name: 'HYDRATING WASH',
    category: 'shampoo',
    subCategory: 'Daily Essential',
    price: 32.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqUNRLDB4o4T4PnA8DgCFrkccjQ6sQ3aqjFg50TCptSAwavDDE6gvWOHd2HdK9AXx24FXsChh7KPJNhMyroO6Rz9CISGgvogrN3dW516liQ2j5Cj9yEVuIytGlMoHvm85zUD9_36AWvd163CLymn4SS8ikAUfUgJOdvrGz0GUVifM4U_8U2SbwzSu30-HOH5JTQrUSysAN2vcTOsCbNzERuWBCX3JdqoO5Nk2yNhZmctbTba_sbZsgsHFpnGs2K1YnBftoIEGOLLM',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8ACX4G6-eqWsyHp86Z6PetqKoQusG3wpNLx4NmfkLSj5n9nQDiP89jj1lj2fGwObALL8qH-XbGNqlvTX3i6L8WM4Ac4c1zjl1MVtdhI8xARKMc_6eYWdSZtMOqgl2lnjC9efBde9lzeQ4ZHDgAKf_6nOyFWuKBlZCrB0V7NTc9wZdWHdblDhQpcIm3lgdT_oRZDPVWm6LI6fvRS2_w2AJs3SFa28jynKcDPqFufVjl6kNsnfxkNVTckQiXvdEPUhFOuiDzDf3RkU',
    description: 'An elegant, lightweight hydrating shampoo designed for frequent washing. Mild coconut-derived surfactants cleanse gently without stripping scalp sebum, while plant extracts deliver essential nutrients.',
    sizes: ['250ML', '500ML'],
    benefits: [
      'Gently cleanses and removes product buildup without drying',
      'Replenishes natural hydration levels on daily washing cycles',
      'Calms scalp redness and itching with soothing botanical extracts',
      'Sulfate-free formulation is safe on color and extensions'
    ],
    ingredients: 'Aqua (Water/Eau), Sodium Lauroyl Methyl Isethionate, Cocamidopropyl Betaine, Glycerin, Hydrolyzed Rice Protein, Aloe Leaf Extract, Potassium Sorbate.',
    rating: 4.8,
    numReviews: 184,
    hairTypes: ['straight', 'wavy', 'curly', 'coil'],
    stock: 55,
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDqUNRLDB4o4T4PnA8DgCFrkccjQ6sQ3aqjFg50TCptSAwavDDE6gvWOHd2HdK9AXx24FXsChh7KPJNhMyroO6Rz9CISGgvogrN3dW516liQ2j5Cj9yEVuIytGlMoHvm85zUD9_36AWvd163CLymn4SS8ikAUfUgJOdvrGz0GUVifM4U_8U2SbwzSu30-HOH5JTQrUSysAN2vcTOsCbNzERuWBCX3JdqoO5Nk2yNhZmctbTba_sbZsgsHFpnGs2K1YnBftoIEGOLLM',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC8ACX4G6-eqWsyHp86Z6PetqKoQusG3wpNLx4NmfkLSj5n9nQDiP89jj1lj2fGwObALL8qH-XbGNqlvTX3i6L8WM4Ac4c1zjl1MVtdhI8xARKMc_6eYWdSZtMOqgl2lnjC9efBde9lzeQ4ZHDgAKf_6nOyFWuKBlZCrB0V7NTc9wZdWHdblDhQpcIm3lgdT_oRZDPVWm6LI6fvRS2_w2AJs3SFa28jynKcDPqFufVjl6kNsnfxkNVTckQiXvdEPUhFOuiDzDf3RkU'
    ]
  },
  {
    name: 'WEIGHTLESS RINSE',
    category: 'conditioner',
    subCategory: 'Volumizing Formula',
    price: 34.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJgH5tJYjhcqyghUYz2LwMrLcZ2ld4AJK7V2OaWJ9AFQVcqjqTVa20VRZA6DVMnmkpsMh9nswkrsCzYI8DZKa6MFcCtyvsfSq6-hEpdohGLzTwVuynDDyze9VzHBOkCo8JMCZfhTl7GGQNwQWySmIbrwK3hK3QytDPH8r27ISWV141RThqORvdgAcLoFk1N_YP_oP3qyaFpNxfWfBrVTCpOwR93bRF16Pslpxpns-T6IEt_aJFNg1pRXfk0YSjwTOYFmlax0HVVRk',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRh_Q0KNYyUZwvMMTdWfLvp7L1xjvMLC9flC1re8JqGUN_eajv18eTpZSBf5aM-icur2hPcnOxhBWkFh9ac6G7tmAFUu_iLj38cSa24W9eTMLog83EFqt59rCwBtOpAUONseXXjF9MSvGhaPoaa3knIiaSGgeZxDgiAUtdx2rlqhShea3AaiV-GXjNWKXQ1JmYmqZcz-8lwpdKworz0Qon5hZ8bbb1FCpDU7wKz0EcbvgwnOR3Nu5cd4nySGNGbGxYY2DNTSGfuYM',
    description: 'A daily conditioner that adds exceptional body and detangling slide without weighing down fine hair. Coats strands with a micro-thin nourishing envelope that adds airiness and bounce.',
    sizes: ['250ML', '500ML'],
    benefits: [
      'Provides intense daily detangling and hydration without heavy oils',
      'Imparts air-like density and root volume immediately',
      'Amino acids restructure fine, flat strands to improve tensile strength',
      'Provides high thermal defense during blow-dry styling'
    ],
    ingredients: 'Aqua (Water/Eau), Cetearyl Alcohol, Hydrolyzed Wheat Protein, Argan Oil, Behentrimonium Chloride, Panthenol, Citric Acid, Phenoxyethanol.',
    rating: 4.7,
    numReviews: 154,
    hairTypes: ['straight', 'wavy'],
    stock: 40,
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDJgH5tJYjhcqyghUYz2LwMrLcZ2ld4AJK7V2OaWJ9AFQVcqjqTVa20VRZA6DVMnmkpsMh9nswkrsCzYI8DZKa6MFcCtyvsfSq6-hEpdohGLzTwVuynDDyze9VzHBOkCo8JMCZfhTl7GGQNwQWySmIbrwK3hK3QytDPH8r27ISWV141RThqORvdgAcLoFk1N_YP_oP3qyaFpNxfWfBrVTCpOwR93bRF16Pslpxpns-T6IEt_aJFNg1pRXfk0YSjwTOYFmlax0HVVRk',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDRh_Q0KNYyUZwvMMTdWfLvp7L1xjvMLC9flC1re8JqGUN_eajv18eTpZSBf5aM-icur2hPcnOxhBWkFh9ac6G7tmAFUu_iLj38cSa24W9eTMLog83EFqt59rCwBtOpAUONseXXjF9MSvGhaPoaa3knIiaSGgeZxDgiAUtdx2rlqhShea3AaiV-GXjNWKXQ1JmYmqZcz-8lwpdKworz0Qon5hZ8bbb1FCpDU7wKz0EcbvgwnOR3Nu5cd4nySGNGbGxYY2DNTSGfuYM'
    ]
  },
  {
    name: 'VELVET MASK',
    category: 'treatments',
    subCategory: 'Weekly Treatment',
    price: 56.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSJe4Iv_clssEPFruGadLsJvVuXEGwjntS3VMIvVI9OuA8smPFO4Nl6p-NQ57p4swKshv0FyycScfUJPWJAkodGM-740tVSSEtka4j3KrN5GfVTzNLHhcll0Kn5b4LJ-kvdbqe9ykAcp86XUoj-ptBSks8fz6_jN2X40-f0GuKpr4hBxUIQwf5A53tCFBdH436lQwbMwVVd9BSgUuTo3Lh2m9OUtAGD5LHaE7tk63wqO8-5FawbCrq5bbBCUqvQwUx6lJ-SIave94',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlKFOiOeg2MTSSSt-R9-3rasu80eBMfjVU1gGbgnBLYjdG9QNmqtOjIDhfR4TTjD46NsV4EHyIoem8Zbd3VKnkHb6t89Cf4yaPopyg0oFMSmduX4aO9m1F0WZ3mSoYL9gDzzUzAI3mOfM1OEb4t6iVPN4jhB2qvjHP0aJCgW9x7wMkCrNbz3sTBGhz7IVU8s2QqfZje6HnHW8sVjubTrmTlcdCSck4hweAC8Lf28g3IbMvSWUDmuu-xIW3rv1ekU0eQD68Hgb27tE',
    description: 'An intensive, moisture-locking weekly treatment formulated with clinical lipids, raw shea butter, and keratin. Repairs internal molecular cracks in the hair fiber and smooths cuticles to restore supreme, velvety texture.',
    sizes: ['100ML', '250ML'],
    benefits: [
      'Heals cracked hair fibers and dry split ends after one application',
      'Provides massive clinical-grade hydration buffering for up to 7 days',
      'Leaves hair feeling spectacularly soft, luxurious, and easy to brush',
      'Dramatically reduces chemical-treatment split end breakages'
    ],
    ingredients: 'Aqua (Water/Eau), Shea Butter, Hydrolyzed Keratin, Argan Kernel Oil, Glycerin, Behentrimonium Methosulfate, Lactic Acid, Benzyl Alcohol, Parfum.',
    rating: 4.9,
    numReviews: 201,
    hairTypes: ['straight', 'wavy', 'curly', 'coil'],
    stock: 30,
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDSJe4Iv_clssEPFruGadLsJvVuXEGwjntS3VMIvVI9OuA8smPFO4Nl6p-NQ57p4swKshv0FyycScfUJPWJAkodGM-740tVSSEtka4j3KrN5GfVTzNLHhcll0Kn5b4LJ-kvdbqe9ykAcp86XUoj-ptBSks8fz6_jN2X40-f0GuKpr4hBxUIQwf5A53tCFBdH436lQwbMwVVd9BSgUuTo3Lh2m9OUtAGD5LHaE7tk63wqO8-5FawbCrq5bbBCUqvQwUx6lJ-SIave94',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDlKFOiOeg2MTSSSt-R9-3rasu80eBMfjVU1gGbgnBLYjdG9QNmqtOjIDhfR4TTjD46NsV4EHyIoem8Zbd3VKnkHb6t89Cf4yaPopyg0oFMSmduX4aO9m1F0WZ3mSoYL9gDzzUzAI3mOfM1OEb4t6iVPN4jhB2qvjHP0aJCgW9x7wMkCrNbz3sTBGhz7IVU8s2QqfZje6HnHW8sVjubTrmTlcdCSck4hweAC8Lf28g3IbMvSWUDmuu-xIW3rv1ekU0eQD68Hgb27tE'
    ]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.ATLASDB_URI);
    console.log('Connected to Atlas cluster for seeding...');

    // Clear existing data
    await User.deleteMany();
    await Product.deleteMany();
    await Category.deleteMany();

    console.log('Cleared existing collections.');

    // Seed Categories by calling Category.create to ensure 'save' middleware runs to generate slugs
    const seededCategories = [];
    for (const cat of categoriesData) {
      const created = await Category.create(cat);
      seededCategories.push(created);
    }
    console.log(`Inserted ${seededCategories.length} categories.`);

    // Seed Products
    // Wait, the products categories are lowercase strings matching slugs in Category
    const categoryMap = {};
    seededCategories.forEach(cat => {
      categoryMap[cat.slug] = cat.name;
    });

    const productsToInsert = productsData.map(prod => {
      // Find category slug, default if not matching
      let actualCat = prod.category.toLowerCase();
      if (!categoryMap[actualCat]) {
        if (actualCat === 'hair oil') actualCat = 'hair-oil';
      }
      return {
        ...prod,
        category: actualCat
      };
    });

    const seededProducts = await Product.insertMany(productsToInsert);
    console.log(`Inserted ${seededProducts.length} products.`);

    // Seed Admin & Test User
    const adminUser = await User.create({
      name: 'Admin Luminous',
      email: 'admin@luminous.com',
      password: 'adminuser123',
      role: 'admin',
      phone: '9876543210'
    });

    const normalUser = await User.create({
      name: 'Rishabh Customer',
      email: 'user@luminous.com',
      password: 'normaluser123',
      role: 'user',
      phone: '1234567890'
    });

    console.log(`Seeded Admin user (${adminUser.email}) and Test Customer user (${normalUser.email})`);

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
