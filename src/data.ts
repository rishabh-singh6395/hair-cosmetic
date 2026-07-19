import { Product } from './types';

export const products: Product[] = [
  // Shampoos
  {
    id: 'revitalizing-cleanse',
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
    reviewsCount: 142,
    hairTypes: ['straight', 'wavy', 'curly', 'coil']
  },
  {
    id: 'moisture-surge',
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
    reviewsCount: 98,
    hairTypes: ['curly', 'coil', 'wavy', 'straight']
  },
  {
    id: 'volume-infusion',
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
    reviewsCount: 76,
    hairTypes: ['straight', 'wavy']
  },
  {
    id: 'detoxifying-clay',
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
    reviewsCount: 88,
    hairTypes: ['straight', 'wavy', 'curly', 'coil']
  },
  {
    id: 'silk-repair',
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
    reviewsCount: 112,
    hairTypes: ['straight', 'wavy', 'curly', 'coil']
  },
  {
    id: 'color-guard',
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
    reviewsCount: 65,
    hairTypes: ['straight', 'wavy', 'curly', 'coil']
  },
  {
    id: 'curl-define',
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
    reviewsCount: 93,
    hairTypes: ['curly', 'coil', 'wavy']
  },
  {
    id: 'scalp-relief',
    name: 'SCALP RELIEF',
    category: 'shampoo',
    subCategory: 'Zinc & Chamomile',
    price: 36.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvUh7NeZBbGJeeW7XPgzryEXmDBkjw8uCwRKOs3kZkZe4H3DRuGjnA1GXS1-r3lKZIz_j9UQa4H7TzOfwcLVvhzK0JWGKC_vpHqz9gG09qzg7EEixo5LWGedIa62HyDcC3wdal3CBQjIKV_03PSPMKckJhenz8b9G3ChLdd4rusFvacAl4bM4NNGWNZlFOUvNA1MeVUzU--MHjM_KjoUSK5hScYeN-P8tUIKUfUuiG6vSBXRVL8kpdgO3nUoisqMvaempnERnGuoA',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNaxduvJtNcQkFXR4ALKtNuhAQQk_iGBc9vtLX_b3JWrCcc5RpbZggrZOF9hRF-kTDfeC9T2RPxmv6rWdnMvr6G89zjbrA9i5J9vw8YPtfvhmU5bq4sGdU8RkzbYpKTyPfl6K7VquKosXH5GHCbeBJ6aSZ0WZept55iVBuTKubPPU3pJ2JDDlMfHxzDXgN6qfvXeuyQW34PFUIEp8Fh1CWmAunyXjiNWX3WSShwc8JTS9JPmQ7Eq9i3c1Xz2kJTsLStAQRGxHzul8',
    description: 'A clinical-strength soothing shampoo that targets dandruff, dry flaking, and redness. Zinc pyrithione stops dandruff micro-organisms, while chamomile extract instantly calms itchiness and reduces inflammation.',
    sizes: ['250ML', '500ML'],
    benefits: [
      'Instantly relieves scalp itching, redness, and flaking',
      'Clinical zinc eliminates the source of dandruff formation',
      'Chamomile extract provides botanical anti-inflammatory benefits',
      'Ultra-mild surfactants wash the hair without causing irritation'
    ],
    ingredients: 'Aqua (Water/Eau), Zinc Pyrithione, Chamomilla Recutita (Chamomile) Flower Extract, Sodium Cocoyl Isethionate, Glycerin, Calendula Officinalis Flower Extract, Melaleuca Alternifolia Leaf Oil, Panthenol, Citric Acid.',
    rating: 4.5,
    reviewsCount: 54,
    hairTypes: ['straight', 'wavy', 'curly', 'coil']
  },
  {
    id: 'intense-hydrate',
    name: 'INTENSE HYDRATE',
    category: 'shampoo',
    subCategory: 'Coconut Water & Shea',
    price: 46.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCO-27W_a1KqrwoSeq-X4V_fRh0rA6fDun1DVbxBqFFDy9KXIFhPDVnRpV7LTb4Jx_iI_NzXSYyTXjbCAyhr54ERiLjE204eC0xJhQFRjREUjPyLGsNjP7ZS431aqagDYBXGdOxEuL4grUjGT2Dqy6vIPWvMRuOR4klT2D12DVI7KRJyYf__pkdX6e8cwvFVaRaUgZO41-4QFcNWo6tZUkHvWN2BPlWuG74MJhhGt2Q-_U_NKEvPvDPWHAE-M_4qEYIho_2q2N4IDU',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBaKlW1EVkYpui2_tI5VrWpVmxEAY76UOkAmTIjfvlOza-X6dT2H8F949VTk7vV8r20KjdxBOcOK4ABNQOAEvKUvHJiYnkLX6sq_FyNTE1d85564dfaTQtRCpmDCBOaHQIlTKbT3ADJLyV_0gPvZy06qY0XMV6OIc49p3KUC-Rq0_Jkj3hgtex5a2KEONQuNiysheMkTlZetypWYtRNtYnr_4toHNt3wNeLYvvQHcsYv_9jWfIy6vUyTChHJn_qYueiip6vmk2kBI',
    description: 'An oasis of moisture for coarse, dehydrated, or curly hair. Electrolyte-rich coconut water refills cellular moisture reserves, while organic raw shea butter creates a smooth, nourishing lock that lasts for days.',
    sizes: ['250ML', '500ML'],
    benefits: [
      'Recharges dry locks with hydration using coconut water',
      'Shea butter adds weightless nourishing lipid protection',
      'Transforms coarse, frizzy textures into silky softness',
      'Protects against environmental drying conditions'
    ],
    ingredients: 'Aqua (Water/Eau), Cocos Nucifera (Coconut) Water, Butyrospermum Parkii (Shea) Butter, Sodium Lauroyl Methyl Isethionate, Cocamidopropyl Betaine, Glycerin, Argan Oil, Panthenol, Sodium Chloride, Phenoxyethanol.',
    rating: 4.8,
    reviewsCount: 110,
    hairTypes: ['curly', 'coil', 'wavy']
  },
  {
    id: 'smoothing-serum',
    name: 'SMOOTHING SERUM',
    category: 'shampoo',
    subCategory: 'Frizz-Control Polymer',
    price: 50.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAt1Lir8uoz_KZ-f4tYwOoFkReXXQhELxE-QfJ6JtpPxyoE78NTzcuRO8dE4rQWYTDguRvjSHa6m2qAZpZNdWzn9E31hEQjUw7q9oadBRFy8mleNuEetZheAwTI-sIpMLg6HrFUELWKPvzJ5wjcKnKHo_tm-OD3iPprES6rGAln8NM-jLRIbfv21zF9nWMDE-_Ts3OYHLLM6B8xli88VEnslkHTHsRiawpWGj3LYmVve3nnCcOibLgpVZtRRkTOKhyhtlHe5nORXaw',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNc27wHpZz9fNCqUVSMdiEWr72Mo3n2vujXUk94_9EH8cHgtT4yjLvQDz1e1AKiRy1sVJ8d9-VXCxynh4rwELvCTMOOYCOOJxRhF_mH0b9M5oBHX9JDosQtDwutKidIdTswmxCpt-EyfHDUkX_CoVGcNJ-rX4Ks-QRHanLTNZMaeBobp7EImNbBFypP4kE6xCcCDJFmVpi7M8exEu_0-2R-6LJ3xgK3bAJUYE5p2ADeMTCPEE-mTiMUOIsSbfvnopuHMbAhN3Jo3s',
    description: 'A revolutionary smoothing shampoo that completely tames rebellious frizz. Its micro-thin defensive polymer wraps around the hair fiber, shielding it from humidity and delivering a silky finish.',
    sizes: ['250ML', '500ML'],
    benefits: [
      'Eliminates static and flyaways for sleek, straight styles',
      'Protects hair structure from extreme atmospheric humidity',
      'Smooths down frayed cuticles to elevate glossy light reflection',
      'Provides exceptional wet combability and slip'
    ],
    ingredients: 'Aqua (Water/Eau), Dimethicone, Sodium Laureth Sulfate, Cocamidopropyl Betaine, Frizz-Control Polyquaternium, Hydrolyzed Silk Protein, Macadamia Ternifolia Seed Oil, Glycerin, Sodium Citrate, Phenoxyethanol.',
    rating: 4.7,
    reviewsCount: 79,
    hairTypes: ['straight', 'wavy', 'curly']
  },
  {
    id: 'silver-tone',
    name: 'SILVER TONE',
    category: 'shampoo',
    subCategory: 'Violet Pigment & Açai',
    price: 42.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9EYn2_lCheK8ZihILrgmgsR7nkIO4msa4JDQSIOv5ZOXC0G2y_t-hW5txrBB8kvY-v4qEMivd-1oXyufofNZh-MRw9jLUqNDjAete0GExjVeNkM_68RLD4OD47OfsHa9GPEy9CaMMRQsySu-5QfL67SqfU0UMNS5_XqMTLmXHuNtXUMZVeDM8euGyuiXTu_qqLdycvRZeKm3UceZ7tHpjtM7AqOhIvx6qsDvlPOnN2tUTm9orEh4eJ1QXabd4mbg_rViT86xQRM0',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSYa7eiRANVL4Lkf1FFLm_zfD-xQGnjVIj39wmMIwSmPZZOI-WrOQWdprSGrUFgRjyz7MjnlXvA_voy9YtPt9ZF-zDldjh_SaNyswlGiQnFxB8z-k5EMxSvjD1dO_JbNu7YBifPo8apm59UFrZrS27TUVe_7-ivSMUf_ddsqUvvmU-mzIf8b-NUOIdNANbk5nMPJ-whlmZOWyPUqwSaaNSd6VpUfoe4oDnyUzpZROjNPo58NDvyg_o6xwH-JK0R5MW5kxUfLOR1Bc',
    description: 'A deep purple toning shampoo that instantly neutralizes warm, brassy yellow undertones in blonde, silver, or lightened hair. Infused with super-antioxidant açai berry extract to nourish and revitalize.',
    sizes: ['250ML', '500ML'],
    benefits: [
      'Strong violet pigments cancel brassy yellow tones immediately',
      'Açai berry extract shields hair from color degradation',
      'Restores cold, icy blonde hues to lightened hair',
      'Extends the freshness of professional salon bleach work'
    ],
    ingredients: 'Aqua (Water/Eau), Sodium Lauroyl Methyl Isethionate, Acid Violet 43 (Violet Pigment), Euterpe Oleracea (Açai) Fruit Extract, Glycerin, Polyquaternium-7, Panthenol, Phenoxyethanol, Parfum, Citric Acid.',
    rating: 4.8,
    reviewsCount: 82,
    hairTypes: ['straight', 'wavy', 'curly', 'coil']
  },
  {
    id: 'everyday-essential',
    name: 'EVERYDAY ESSENTIAL',
    category: 'shampoo',
    subCategory: 'PH Balanced Formula',
    price: 32.00,
    primaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAChJ0EaDfSGskeeadaJERYPq5VMpYr1v2Z_ZxfnHBomsCEXsMotEJuIZm4XN-oGtYKKagU8nsKUayMiTrwaw50I3De5zDBuzFqUhlQnkC8eE94w8IfINV6U8aAVsXF9f6mmZIcffS1Gya5_InT0mjpSzecigCBcgCxSVFSxACfYELr9Wfrv0zwA1KqFnk-dvE4YwaFesvP5rVb1fASFkJTRiIsJRI0HKRcH-BhC2OrJT3q4aBCa4PEd6mVEdnOuk5wgSsHZtpLwXU',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAst84qPyltY35X7CItYQh56VH9fR8JNunv4tfWcBB1VuEJ7BxNH2rhrXMiIeXlnC1LK4tM7FG9uA6ri327FGQ90Zgv861lBzCDrwkJphOaxHWew88ZPrgV9ZcvJcC5vIm0BVlNdoYtrO_dVSHTF-n4hxWBE_Jr5sF4CKu-rII0QT-9UoFz1BLwzaGK9vrcz3fzqm37AQFyCwwOGe5n4Ojgp5nbvUP61Oln8GE-ZGuHvtRxr6idKoNhXa_E3xjCCUJFc2iuFv_EBvk',
    description: 'An incredibly gentle, non-stripping shampoo designed for daily maintenance. Carefully adjusted to the natural pH of human hair and scalp (5.5) to maintain cuticle integrity, soft texture, and natural shine.',
    sizes: ['250ML', '500ML'],
    benefits: [
      'Locks the hair cuticle down with optimal 5.5 pH balancing',
      'Ultra-mild cleansing agents will not dry out hair on daily use',
      'Supports healthy scalp flora and sebum homeostasis',
      'Delivers clean, soft, responsive hair ready for any styling'
    ],
    ingredients: 'Aqua (Water/Eau), Cocamidopropyl Betaine, Sodium Methyl Cocoyl Taurate, Glycerin, Hydrolyzed Wheat Protein, Panthenol, Sodium Chloride, Citric Acid, Sodium Benzoate, Potassium Sorbate.',
    rating: 4.6,
    reviewsCount: 135,
    hairTypes: ['straight', 'wavy', 'curly', 'coil']
  },

  // Highlight Product (Silky Glow Shampoo)
  {
    id: 'silky-glow-shampoo',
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
    reviewsCount: 231,
    hairTypes: ['straight', 'wavy', 'curly', 'coil']
  },

  // Conditioners & Routine Items
  {
    id: 'glow-conditioner',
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
    reviewsCount: 164,
    hairTypes: ['straight', 'wavy', 'curly', 'coil']
  },
  {
    id: 'illuminating-oil',
    name: 'ILLUMINATING OIL',
    category: 'hair-oil',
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
    reviewsCount: 195,
    hairTypes: ['straight', 'wavy', 'curly', 'coil']
  },
  {
    id: 'repair-mask',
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
    reviewsCount: 147,
    hairTypes: ['straight', 'wavy', 'curly', 'coil']
  },
  {
    id: 'leave-in-shine',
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
    reviewsCount: 86,
    hairTypes: ['straight', 'wavy']
  },

  // New Arrivals Items (Home Exclusives / Repurposed beautifully)
  {
    id: 'lustre-hair-oil',
    name: 'LUSTRE HAIR OIL',
    category: 'hair-oil',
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
    reviewsCount: 312,
    hairTypes: ['straight', 'wavy', 'curly', 'coil']
  },
  {
    id: 'hydrating-wash',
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
    reviewsCount: 184,
    hairTypes: ['straight', 'wavy', 'curly', 'coil']
  },
  {
    id: 'weightless-rinse',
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
    reviewsCount: 154,
    hairTypes: ['straight', 'wavy']
  },
  {
    id: 'velvet-mask',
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
    reviewsCount: 201,
    hairTypes: ['straight', 'wavy', 'curly', 'coil']
  }
];

export const categories = [
  {
    id: 'shampoo',
    name: 'SHAMPOO',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4i3fRY5A0k5fgjECoT9HHExVycxbGK9-6VjVwoEUshHSSds9HNFBe29-1MqLx3EJc-9LUNWqI9wmss3Cz6EIlsumBuP01wVUuUJEYCpDZfRKGEgmCDPQAwkadLF84FSipO1qu6wpIXJMYASbAeNriuksp1aOCAEG6QLhz7SgrPCR3LUSbhC9KO7jrHs1Nopp6WcxTJoMG5OdDXb1CFI1mFWFx7awyWIaRqpNyE6te9tEKHiEaCMSFRXHnH7hmKxugAXCLNq0NYow'
  },
  {
    id: 'conditioner',
    name: 'CONDITIONER',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDiRZsA5uHRIpgA3W1WeEvrgUVr38IVY3wSIpDmKUhrb-7m62ETodyRayWDhw3p33Py4sy_43hBt19B7_QUc6xUwk0CQXSvdytT3npovM3I3cWdy5eFy-rtdRSSSvSE0GsHK4ZhiR9KQwbaMhiJe87-xXPhw7lfVIbBf6UhgVXSJ1Q-IIgi9_udv-310UX2YLONtLp7-2ygKgG69pXQZpesj-IYulPPQ80Hb1jQkF1WAfsesV7qIc5Gygix-8hgJm_SxiZ6c-x1Unw'
  },
  {
    id: 'hair-oil',
    name: 'HAIR OIL',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTlaiB5EHB5XJdLGbSnlaaYLG3xYvso-NMVI4QnzTW-qjg5HTj6OxY9OHsTkNQhP5eLNrtvhcJnbI56J0hZOhs32R_nBk_feGuSCuNoMoejKk2WLwrRxcBy-ghmER9yYlj9RtJecN82sDrNjz2J9KqwNa6lBIVXU4daSev5odwOWyQzptTiS7-MVRQ5IecS3v3Mx79qpTdzhCh8mWQ17S_eP5CpnhtB2yHOLBTkVzsd0KypTKuFimrl9c3J_tQGZXBmkNJPx0yy9w'
  }
];

export const hairTypes = [
  {
    id: 'straight',
    name: 'STRAIGHT HAIR',
    description: 'Sleek, lightweight formulas to maintain body, root lift, and glass-like shine.',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'wavy',
    name: 'WAVY HAIR',
    description: 'Texturizing and anti-frizz blends to define loose waves with weightless movement.',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'curly',
    name: 'CURLY HAIR',
    description: 'Intensively hydrating and moisture-sealing recipes for bouncy, defined curl patterns.',
    image: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'coil',
    name: 'COIL HAIR',
    description: 'High-lipid, ultra-rich conditioning elements to support tight curls and delicate coils.',
    image: 'https://images.unsplash.com/photo-1605497746444-12961529438a?q=80&w=800&auto=format&fit=crop'
  }
];

export const newArrivalsIds = ['lustre-hair-oil', 'hydrating-wash', 'weightless-rinse', 'velvet-mask'];

export const routineIds = ['glow-conditioner', 'illuminating-oil', 'repair-mask', 'leave-in-shine'];
