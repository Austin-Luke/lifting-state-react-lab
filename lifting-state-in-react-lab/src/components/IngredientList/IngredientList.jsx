// src/components/IngredientList/IngredientList.jsx

const IngredientList = (props) => {
    return (
        <ul>
            {props.ingredients.map((ingredient, index) => {
                return (
                    <li key={index} style={{ backgroundColor: ingredient.color }}>{ingredient.name}
                        <button onClick={() => props.addToBurger(ingredient)}>+</button>
                    </li> 
                )
            }
            )}
        </ul>
    )
}
// organize and display the ingredient list
// simple '+' button added to ingredients to guide user into executing ingredient stacking process
// inline styling taken from lab instructions

export default IngredientList  