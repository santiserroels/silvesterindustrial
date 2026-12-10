import 'react'
import { Fragment, useMemo, useState } from 'react'
import { Loader, SearchBar } from '../../components'
import { useSearchParams } from 'react-router'
import { CategoryFilter, Product } from './components'
import { useCart } from '../../context'

const Home = () => {
    const { products, isLoading } = useCart()
    const [searchParams] = useSearchParams()
    const [searchValue, setSearchValue] = useState('')

    const categories = useMemo(
        () =>
            products.reduce((accum, current) => {
                const categoryIndex = accum.findIndex((category) => category === current.category)

                if (categoryIndex === -1) {
                    accum.push(current.category)
                }

                return accum
            }, [] as string[]),
        [products]
    )

    const selectedCategory = searchParams.get('category')

    const filteredProducts = useMemo(() => {
        const search = searchValue.toLocaleLowerCase()

        return products.filter(
            ({ name, category }) =>
                (search === '' || name.toLocaleLowerCase().includes(search)) &&
                (!selectedCategory || category === selectedCategory)
        )
    }, [searchValue, products, selectedCategory])

    if (isLoading) {
        return <Loader />
    }

    return (
        <Fragment>
            <SearchBar value={searchValue} setValue={setSearchValue} className="mb-2" />
            <CategoryFilter categories={categories} containerClassName="my-4" />
            {searchParams.get('category') && (
                <div className="flex items-center w-full my-4">
                    <h2 className="border-b-2 border-primary">{searchParams.get('category')}</h2>
                </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                    <Product product={product} key={product.hash} />
                ))}
                {filteredProducts.length === 0 && <p className="mt-4">No se encontraron resultados...</p>}
            </div>
        </Fragment>
    )
}

export default Home
