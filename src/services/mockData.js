const MEALS = 'healthsync_meals'
const WEIGHTS = 'healthsync_weights'
const MACROS = 'healthsync_macros'

function getMeals(){ return Promise.resolve(JSON.parse(localStorage.getItem(MEALS)||'[]')) }
function addMeal(m){ const arr = JSON.parse(localStorage.getItem(MEALS)||'[]'); arr.push({...m,createdAt:new Date().toISOString()}); localStorage.setItem(MEALS,JSON.stringify(arr)); return Promise.resolve() }

function getWeights(){
  const defaultData = [
    {date:'2025-10-01',weight:70},
    {date:'2025-10-08',weight:70.5},
    {date:'2025-10-15',weight:71},
    {date:'2025-10-22',weight:71.2},
    {date:'2025-10-29',weight:71.5}
  ]
  return Promise.resolve(JSON.parse(localStorage.getItem(WEIGHTS)||JSON.stringify(defaultData)))
}

function getMacros(){
  const defaultData = [
    {name:'Protein', value:120},
    {name:'Carbs', value:250},
    {name:'Fats', value:70}
  ]
  return Promise.resolve(JSON.parse(localStorage.getItem(MACROS)||JSON.stringify(defaultData)))
}

export default { getMeals, addMeal, getWeights, getMacros }
