import flexPoster from '../assets/851.png'
import squatPoster from '../assets/852.png'

export const seedMeals = [
  { id: 'meal-1', name: 'Cricket Protein Power Bowl', emoji: '🦗', description: 'Crunchy, cold-blooded, and packed with insect gains. Tastes better than it sounds. Probably.', calories: 620, protein: 62, carbs: 48, fat: 18 },
  { id: 'meal-2', name: 'Basking Rock Burrito', emoji: '🌯', description: 'Dense as the rock you sunbathe on. Carb-load before Leg Day of Doom.', calories: 780, protein: 45, carbs: 82, fat: 24 },
  { id: 'meal-3', name: 'Swamp Greens Smoothie', emoji: '🥬', description: 'Blended straight from the enclosure. Chlorophyll is basically pre-workout.', calories: 340, protein: 28, carbs: 41, fat: 8 },
  { id: 'meal-4', name: 'Cold-Blooded Overnight Oats', emoji: '🥣', description: 'Prepped while you bask. Zero effort, maximum scales.', calories: 450, protein: 32, carbs: 58, fat: 12 },
  { id: 'meal-5', name: 'Apex Predator Steak Plate', emoji: '🥩', description: 'You did not climb to the top of the terrarium to eat lettuce.', calories: 720, protein: 68, carbs: 22, fat: 38 },
  { id: 'meal-6', name: 'Tail-Grow Salmon & Rice', emoji: '🍣', description: 'Omega-3s so your tail grows back stronger. Science-ish.', calories: 560, protein: 47, carbs: 52, fat: 16 },
]

export const seedWorkouts = [
  { id: 'workout-1', name: 'Leg Day of Doom', duration: 60, difficulty: 'Apex Lizard', exercises: ['Back squat 5x5', 'Bulgarian split squat 3x10', 'Leg press 4x12', 'Walking lunges 3x20', 'Calf raises 5x15'], description: 'The squat iguana does not skip leg day. Neither do you.' },
  { id: 'workout-2', name: 'Tail Whip HIIT', duration: 20, difficulty: 'Juvenile', exercises: ['Burpees 40s on / 20s off', 'Mountain climbers 40/20', 'Jump squats 40/20', 'Plank whips 40/20 — repeat x4'], description: 'Twenty minutes of pure reptilian cardio rage.' },
  { id: 'workout-3', name: 'Cold-Blooded Chest Crusher', duration: 45, difficulty: 'Juvenile', exercises: ['Bench press 5x5', 'Incline dumbbell press 4x10', 'Cable flys 3x12', 'Dips 3xAMRAP'], description: 'Build a chest plate worthy of the scale mail.' },
  { id: 'workout-4', name: 'Scale-Back Saturday', duration: 30, difficulty: 'Hatchling', exercises: ['Cat-cow 2x10', 'World’s greatest stretch 2x5/side', 'Foam roll quads 5 min', 'Deep squat hold 3x1 min'], description: 'Mobility and recovery. Even apex lizards shed and reset.' },
  { id: 'workout-5', name: 'Iguana Arms Annihilator', duration: 40, difficulty: 'Juvenile', exercises: ['Barbell curls 4x10', 'Skull crushers 4x10', 'Hammer curls 3x12', 'Rope pushdowns 3x15'], description: 'For a flex worthy of the poster. Sunglasses optional but encouraged.' },
  { id: 'workout-6', name: 'Basking Core Circuit', duration: 25, difficulty: 'Hatchling', exercises: ['Plank 3x1 min', 'Hanging knee raises 3x12', 'Russian twists 3x20', 'Dead bugs 3x10'], description: 'A core so strong you can bask on any rock, at any angle.' },
]

export const products = [
  { id: 'prod-1', name: 'Scale Mail Tank Top', category: 'merch', price: 34.99, emoji: '🦎', image: null, description: 'Blacklight-reactive scales printed on premium cotton. Shed your weakness.' },
  { id: 'prod-2', name: '"Squat Lizard" Blacklight Poster', category: 'merch', price: 24.99, emoji: '🖼️', image: squatPoster, description: 'The legend himself, mid-squat, dripping neon. Glows under UV.' },
  { id: 'prod-3', name: '"Flex Lizard" Blacklight Poster', category: 'merch', price: 24.99, emoji: '🖼️', image: flexPoster, description: 'The flex heard around the terrarium. Frame not included, gains included.' },
  { id: 'prod-4', name: 'Cold-Blooded Snapback', category: 'merch', price: 29.99, emoji: '🧢', image: null, description: 'Keeps the sun off while you bask between sets.' },
  { id: 'prod-5', name: 'Reptile Rage Pre-Workout', category: 'supplements', price: 49.99, emoji: '⚡', image: null, description: '300mg caffeine and pure lizard fury. Tingles guaranteed, tail optional.' },
  { id: 'prod-6', name: 'Cold-Blooded Creatine', category: 'supplements', price: 39.99, emoji: '🧊', image: null, description: '5g monohydrate per scoop. The coldest gains in the game.' },
  { id: 'prod-7', name: 'Shed Protein — Neon Vanilla', category: 'supplements', price: 54.99, emoji: '🥤', image: null, description: '27g protein per scoop so you come back bigger after every shed.' },
  { id: 'prod-8', name: 'Basking Burn Fat Shredder', category: 'supplements', price: 44.99, emoji: '🔥', image: null, description: 'Thermogenic heat for a cold-blooded metabolism.' },
]
