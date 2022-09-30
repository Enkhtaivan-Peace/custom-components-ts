import React from 'react'
import { Reorder, motion, AnimatePresence } from 'framer-motion'
import styled from 'styled-components'
import { useProducts } from 'redux/product/productHooks'

const Box = styled(motion.div)`
	background-color: seagreen;
	margin: 10px;
	padding: 10px;
	color: #fff;
	display: flex;
	justify-content: center;
`
const DragDropList = () => {
    const [items, setItems] = React.useState<Array<number>>([0, 1, 2, 3])
    const { products, } = useProducts()
    React.useEffect(() => {
        console.log(items)
    }, [products])
    return (
        <AnimatePresence
            initial={false}
            exitBeforeEnter={true}
            onExitComplete={() => null}
        >
            <Reorder.Group axis="y" values={items} onReorder={setItems}>
                <h2>Drag and drop order list:</h2>
                {items?.length > 0 &&
					items.map((product: any, idx: number) => (
					    <Reorder.Item key={idx} value={product}>
					        <Box>{product}</Box>
					    </Reorder.Item>
					))}
            </Reorder.Group>
        </AnimatePresence>
    )
}

export default DragDropList
