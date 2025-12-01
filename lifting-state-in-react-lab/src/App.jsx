// src/App.jsx
// I changed one of the below ingredients to pickles because I enjoy them on any great burger :)

import './App.css'
import { useState } from 'react'
import IngredientList from './components/IngredientList/IngredientList'
import BurgerStack from './components/BurgerStack/BurgerStack.jsx'


const App = () => {
  const availableIngredients = [
    { name: 'Kaiser Bun', color: 'saddlebrown' },
    { name: 'Sesame Bun', color: 'sandybrown' },
    { name: 'Gluten Free Bun', color: 'peru' },
    { name: 'Pickle Slice', color: 'olivedrab' },
    { name: 'Beef Patty', color: '#3F250B' },
    { name: 'Soy Patty', color: '#3F250B' },
    { name: 'Black Bean Patty', color: '#3F250B' },
    { name: 'Chicken Patty', color: 'burlywood' },
    { name: 'Lettuce', color: 'lawngreen' },
    { name: 'Tomato', color: 'tomato' },
    { name: 'Bacon', color: 'maroon' },
    { name: 'Onion', color: 'lightyellow' },
    { name: 'Cheddar Cheese', color: '#FDE18B' },
    { name: 'Swiss Cheese', color: '#F1E1A8' },
  ];


const [stack, setStack] = useState([])
// the stack starts off empty because no ingredients have been added yet


const addToBurger = (newIngredient) => {
  setStack([...stack, newIngredient])
}
// this function adds ingredients to the user's burger
// it is organized in such a way that the most recent ingredient selection is always on the bottom
// therefore the user is constructing their burger from the top down


const removeFromBurger = (index) => {
  stack.splice(index, 1)
  console.log([...stack])
  setStack([...stack])
}
// this function removes ingredients from the user's burger

// it is important to note that although 
// the splice method allows the user to remove ingredients from 
// any position within their burger stack, 
// trying to add that same ingredient right back will always follow 
// the above-described 'top-down' stacking convention


  return (
    <main>
      <h1>Burger Stacker</h1>
      <section>
        <IngredientList ingredients={availableIngredients} addToBurger={addToBurger}/>
        <BurgerStack stack={stack} removeFromBurger={removeFromBurger}/>
      </section>
    </main>
  );
};
// simple html construction
// the ingredient list and burger stack are displayed as two separate columns


export default App