// src/components/BurgerStack/BurgerStack.jsx

const BurgerStack = (props) => {
    return (
        <ul>
            {props.stack.map((ingredient, index) => {
                return (
                    <li key={index} style={{ backgroundColor: ingredient.color }}>{ingredient.name}
                        <button onClick={() => props.removeFromBurger(index)}>x</button>
                    </li>
                )
            })
            }
        </ul>
    )
}
// organize the user's selected ingredients in a top-down fashion
// a simple 'x' button added to ingredients to show how to remove an ingredient
// inline styling taken from lab instructions

export default BurgerStack