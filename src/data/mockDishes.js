const dishes = [
  { "categoryId": 1, 
    "mealType": "MAIN COURSE", 
    "type": "VEG", 
    "description": "Paneer cubes in spicy onion gravy with onions and capsicum cubes.",
      "ingredients": ["Paneer", "Onion", "Capsicum", "Tomato Puree",  "1 cup" 
    ],
     "image": null,
      "category": { "id": 1, 
        "name": "North Indian",
         "image": "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
          "isRecommendedForMealSuggestion": true },
           "dishType": "CURRY",
            "forChefit": true,
             "forParty": true,
              "nameHi": "",
               "nameBn": "", 
               "id": 1,
                "name": "Kadhai Paneer " 
              },
 
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Tender chicken cooked in creamy tomato butter gravy.",
    "ingredients": ["Chicken", "Butter", "Tomato puree", "Cream", "Garlic", "Ginger", "Spices"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/9609844/pexels-photo-9609844.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 31,
    "name": "Butter Chicken"
  },
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Chicken marinated in spices and grilled to perfection.",
    "ingredients": ["Chicken", "Yogurt", "Lemon", "Spices", "Garlic", "Ginger"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/12737811/pexels-photo-12737811.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "GRILL",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 32,
    "name": "Tandoori Chicken"
  },
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Fish cooked in mustard seeds and spices.",
    "ingredients": ["Fish", "Mustard seeds", "Turmeric", "Chili", "Salt", "Oil"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/9392999/pexels-photo-9392999.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 33,
    "name": "Mustard Fish Curry"
  },
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Spicy mutton curry slow-cooked for rich flavor.",
    "ingredients": ["Mutton", "Onion", "Tomato", "Garlic", "Ginger", "Spices", "Oil"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/9609846/pexels-photo-9609846.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 34,
    "name": "Mutton Curry"
  },
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Prawns cooked in spicy tomato-based gravy.",
    "ingredients": ["Prawns", "Tomato puree", "Garlic", "Ginger", "Chili", "Spices"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/1031780/pexels-photo-1031780.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 35,
    "name": "Prawn Masala"
  },
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Grilled fish with herbs and lemon.",
    "ingredients": ["Fish", "Lemon", "Herbs", "Salt", "Pepper", "Olive Oil"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/5863611/pexels-photo-5863611.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "GRILL",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 36,
    "name": "Grilled Fish"
  },
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Chicken cooked with cashews and cream in rich gravy.",
    "ingredients": ["Chicken", "Cashews", "Cream", "Garlic", "Onion", "Spices"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/2673353/pexels-photo-2673353.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 37,
    "name": "Chicken Korma"
  },
  
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Prawns sautéed with butter and garlic.",
    "ingredients": ["Prawns", "Butter", "Garlic", "Parsley", "Lemon", "Salt", "Pepper"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/8697543/pexels-photo-8697543.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "GRILL",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 39,
    "name": "Garlic Butter Prawns"
  },
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Chicken cooked with yogurt and spices for tandoor flavor.",
    "ingredients": ["Chicken", "Yogurt", "Lemon", "Garlic", "Ginger", "Spices"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/9609850/pexels-photo-9609850.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "GRILL",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 40,
    "name": "Malai Chicken Tikka"
  },
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Spicy mutton kebabs cooked on skewers.",
    "ingredients": ["Mutton", "Onion", "Garlic", "Ginger", "Spices", "Oil"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/18698225/pexels-photo-18698225.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "GRILL",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 41,
    "name": "Mutton Seekh Kebab"
  },
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Fish cooked with coconut and spices for coastal flavor.",
    "ingredients": ["Fish", "Coconut milk", "Garlic", "Chili", "Turmeric", "Spices"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/17320991/pexels-photo-17320991.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 42,
    "name": "Coconut Fish Curry"
  },
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Chicken cooked with cashews and mild spices for creamy texture.",
    "ingredients": ["Chicken", "Cashews", "Cream", "Onion", "Garlic", "Spices"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/5690385/pexels-photo-5690385.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 43,
    "name": "Chicken Cashew Curry"
  },
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Spicy grilled chicken with Indian masalas.",
    "ingredients": ["Chicken", "Yogurt", "Lemon", "Garlic", "Ginger", "Spices"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/3926130/pexels-photo-3926130.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "GRILL",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 44,
    "name": "Spicy Grilled Chicken"
  },
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Prawns cooked in buttery tomato sauce with spices.",
    "ingredients": ["Prawns", "Butter", "Tomato puree", "Garlic", "Spices"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/7111475/pexels-photo-7111475.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 45,
    "name": "Butter Prawns"
  },
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Tender chicken cooked in cashew and cream gravy with mild spices.",
    "ingredients": ["Chicken", "Cashew", "Cream", "Onion", "Garlic", "Spices"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/29305560/pexels-photo-29305560.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 46,
    "name": "Malai Chicken Curry"
  },
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Mutton cooked with yogurt and spices for soft texture.",
    "ingredients": ["Mutton", "Yogurt", "Onion", "Garlic", "Ginger", "Spices"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/18698259/pexels-photo-18698259.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 47,
    "name": "Mutton Yogurt Curry"
  },
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Fish marinated in Indian spices and grilled on skewers.",
    "ingredients": ["Fish", "Yogurt", "Lemon", "Garlic", "Spices"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/5739585/pexels-photo-5739585.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "GRILL",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 48,
    "name": "Tandoori Fish"
  },
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Spicy chicken cooked with onion and tomato gravy.",
    "ingredients": ["Chicken", "Onion", "Tomato", "Garlic", "Ginger", "Spices"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/9609834/pexels-photo-9609834.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 49,
    "name": "Chicken Masala"
  },
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Succulent mutton cooked with aromatic spices and herbs.",
    "ingredients": ["Mutton", "Onion", "Garlic", "Ginger", "Spices", "Yogurt"],
    "image": null,
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": "https://images.pexels.com/photos/29685045/pexels-photo-29685045.jpeg",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 50,
    "name": "Spicy Mutton Curry"
  }
];

export default dishes;
