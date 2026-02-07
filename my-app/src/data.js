import new1 from "./assets/images/new1.jpg";
import new2 from "./assets/images/new2.webp";
import new3 from "./assets/images/new3.avif";
import new4 from "./assets/images/new4.jpg";
import new5 from "./assets/images/new5.jpg";
import new6 from "./assets/images/new6.jpg";
import new7 from "./assets/images/new7.jpeg";

import new8 from "./assets/images/new8.jpg";
import new9 from "./assets/images/new9.jpg";
import new10 from "./assets/images/new10.jpg";
import new11 from "./assets/images/new11.jpg";
import new12 from "./assets/images/new12.jpg";
import new13 from "./assets/images/new13.jpg";
import new14 from "./assets/images/new14.jpg";

import new15 from "./assets/images/new15.jpg";
import new16 from "./assets/images/new16.jpg";
import new17 from "./assets/images/new17.jpg";
import new18 from "./assets/images/new18.jpg";
import new19 from "./assets/images/new19.jpg";
import new20 from "./assets/images/new20.jpg";
import new21 from "./assets/images/new21.jpg";
import new22 from "./assets/images/new22.jpg";

import f1 from "./assets/images/f1.jpg";
import f2 from "./assets/images/f2.jpg";
import f11 from "./assets/images/f11.jpg";
import f12 from "./assets/images/f12.webp";
import f13 from "./assets/images/f13.jpg";
import f14 from "./assets/images/f14.jpg";
import f15 from "./assets/images/f15.webp";
import f16 from "./assets/images/f16.jpg";
import f17 from "./assets/images/f17.jpg";

import h1 from "./assets/images/h1.jpg";
import h2 from "./assets/images/h2.jpg";
import h3 from "./assets/images/h3.jpg";
import h4 from "./assets/images/h4.jpg";
import h5 from "./assets/images/h5.jpg";
import h6 from "./assets/images/h6.webp";

const commonDetails = {
  water: "Water 2-3 times per week",
  height: "Approx 1-2 ft",
  stock: "In Stock",
  delivery: "Free delivery in 3-5 days",
  returnPolicy: "7 Days Replacement Guarantee"
};

const data = {

  indoor: [
    { id: 1, image: new1, name: "Snake Plant", price: "₹499", description: "Air purifying indoor plant.", light: "Low Light", ...commonDetails },
    { id: 2, image: new2, name: "Areca Palm", price: "₹799", description: "Beautiful tropical decor plant.", light: "Bright Indirect", ...commonDetails },
    { id: 3, image: new3, name: "Peace Lily", price: "₹599", description: "Elegant indoor flowering plant.", light: "Medium Light", ...commonDetails },
    { id: 4, image: new4, name: "Money Plant", price: "₹399", description: "Lucky and easy to grow plant.", light: "Low Light", ...commonDetails },
    { id: 5, image: new5, name: "Aloe Vera", price: "₹299", description: "Medicinal indoor plant.", light: "Bright Light", ...commonDetails },
    { id: 6, image: new6, name: "Rubber Plant", price: "₹899", description: "Glossy decorative leaves.", light: "Medium Light", ...commonDetails },
    { id: 7, image: new7, name: "Spider Plant", price: "₹349", description: "Easy hanging indoor plant.", light: "Indirect Light", ...commonDetails }
  ],

  
  outdoor: [
    { id: 8, image: new8, name: "Rose Plant", price: "₹499", description: "Classic garden flower plant.", sunlight: "Full Sun", ...commonDetails },
    { id: 9, image: new9, name: "Hibiscus", price: "₹799", description: "Bright tropical flower plant.", sunlight: "Direct Sun", ...commonDetails },
    { id: 10, image: new10, name: "Bougainvillea", price: "₹599", description: "Colorful climbing plant.", sunlight: "Full Sun", ...commonDetails },
    { id: 11, image: new11, name: "Palm Tree", price: "₹999", description: "Landscape decorative plant.", sunlight: "Full Sun", ...commonDetails },
    { id: 12, image: new12, name: "Croton", price: "₹399", description: "Vibrant foliage outdoor plant.", sunlight: "Partial Sun", ...commonDetails },
    { id: 13, image: new13, name: "Ixora", price: "₹549", description: "Cluster blooming plant.", sunlight: "Full Sun", ...commonDetails },
    { id: 14, image: new14, name: "Jasmine", price: "₹349", description: "Fragrant white flower plant.", sunlight: "Partial Sun", ...commonDetails }
  ],


  succulents: [
    { id: 15, image: new15, name: "Echeveria", price: "₹399", description: "Rosette succulent plant.", sunlight: "Bright Light", water: "Weekly Once", ...commonDetails },
    { id: 16, image: new16, name: "Golden Barrel", price: "₹599", description: "Round cactus plant.", sunlight: "Full Sun", water: "10 days once", ...commonDetails },
    { id: 17, image: new17, name: "String of Pearls", price: "₹449", description: "Hanging succulent.", sunlight: "Bright Indirect", water: "Weekly Once", ...commonDetails },
    { id: 18, image: new18, name: "Zebra Plant", price: "₹349", description: "Striped decorative plant.", sunlight: "Indirect Light", water: "Weekly Once", ...commonDetails },
    { id: 19, image: new19, name: "Moon Cactus", price: "₹499", description: "Colorful cactus plant.", sunlight: "Bright Light", water: "10 days once", ...commonDetails },
    { id: 20, image: new20, name: "Panda Plant", price: "₹299", description: "Soft leaf succulent.", sunlight: "Bright Light", water: "Weekly Once", ...commonDetails },
    { id: 21, image: new21, name: "Prickly Pear", price: "₹699", description: "Flat paddle cactus.", sunlight: "Full Sun", water: "10 days once", ...commonDetails },
    { id: 22, image: new22, name: "Agave", price: "₹799", description: "Strong architectural plant.", sunlight: "Full Sun", water: "10 days once", ...commonDetails }
  ],

 
  floweringPlants: [
    { id: 23, image: f1, name: "Yellow Chamanthi", price: "₹299", description: "Bright yellow flower plant.", sunlight: "Full Sun", ...commonDetails },
    { id: 24, image: f2, name: "White Chrysanthemum", price: "₹349", description: "Elegant white bloom plant.", sunlight: "Full Sun", ...commonDetails },
    { id: 25, image: f11, name: "Pink Chamanthi", price: "₹399", description: "Soft pink flowering plant.", sunlight: "Full Sun", ...commonDetails },
    { id: 26, image: f12, name: "Orange Garden Mum", price: "₹279", description: "Orange seasonal flower.", sunlight: "Full Sun", ...commonDetails },
    { id: 27, image: f13, name: "Purple Chrysanthemum", price: "₹459", description: "Royal purple flower.", sunlight: "Full Sun", ...commonDetails },
    { id: 28, image: f14, name: "Mini Pot Mum", price: "₹249", description: "Small decorative flower.", sunlight: "Partial Sun", ...commonDetails },
    { id: 29, image: f15, name: "Premium Bloom", price: "₹499", description: "Large bloom flower plant.", sunlight: "Full Sun", ...commonDetails },
    { id: 30, image: f16, name: "Festival Special", price: "₹329", description: "Festive flowering plant.", sunlight: "Full Sun", ...commonDetails },
    { id: 31, image: f17, name: "Royal Mix", price: "₹549", description: "Multi-color premium plant.", sunlight: "Full Sun", ...commonDetails }
  ],

  
  herbalPlants: [
    { id: 32, image: h1, name: "Ashwagandha", price: "₹399", description: "Immunity boosting plant.", sunlight: "Partial Sun", ...commonDetails },
    { id: 33, image: h2, name: "Brahmi", price: "₹349", description: "Memory improving herb.", sunlight: "Partial Sun", ...commonDetails },
    { id: 34, image: h3, name: "Stevia", price: "₹299", description: "Natural sweet leaf plant.", sunlight: "Bright Light", ...commonDetails },
    { id: 35, image: h4, name: "Insulin Plant", price: "₹499", description: "Traditional medicinal plant.", sunlight: "Partial Sun", ...commonDetails },
    { id: 36, image: h5, name: "Ajwain", price: "₹279", description: "Digestive herbal plant.", sunlight: "Full Sun", ...commonDetails },
    { id: 37, image: h6, name: "Giloy", price: "₹459", description: "Immunity booster climber.", sunlight: "Partial Sun", ...commonDetails }
  ]

};

export default data;
