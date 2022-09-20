import React from 'react'
import { Counter } from './components/Counter'
import ProductsScreen from './components/ProductScreen/Products'

function App () {
    return (
        <div className="App">
            <Counter />
            <ProductsScreen />
        </div>
    )
}

export default App
