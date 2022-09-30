import React, { useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from 'styled-components'
import GlobalStyle from 'styles/global'
import { lightTheme } from 'styles/theme'
import { Counter } from './components/Counter/Counter'
import Products from './components/ProductScreen/Products'
import DragDropList from './components/DragDropList/DragDropList'
import ImperativeExample from 'components/ImperativeHandle/ImperativeExample'

function App () {
    const [theme] = useState(lightTheme)
    return (
        <ThemeProvider theme={theme}>
            <GlobalStyle />
            <BrowserRouter>
                <div className="App">
                    <Counter />
                    <Products />
                    <DragDropList />
                    <ImperativeExample />
                </div>
            </BrowserRouter>
        </ThemeProvider>
    )
}

export default App
