import { cn } from '../../../../utils'
import { MinusIcon, PhotoIcon, PlusIcon } from '@heroicons/react/24/solid'
import { Button } from '../../../../components'
import { useCart } from '../../../../context'

interface ProductProps {
    product: Product
}

const Product = ({ product }: ProductProps) => {
    const { quantities, setQuantity } = useCart()
    const { sku, name, price, hash, image_id, stock, description, category } = product
    const quantity = quantities[hash] ?? 0

    return (
        <div
            className={cn(
                'shadow-md border-[1px] border-gray-100 p-4 rounded-lg relative',
                !stock && 'pointer-events-none grayscale-100 opacity-50'
            )}
        >
            <div className="bg-primary text-white text-center text-xs absolute top-0 left-0 p-1 w-full truncate">
                {category}
            </div>
            {image_id ? (
                // Below w800, Google serves large PNGs from a JPEG thumbnail (transparency lost -> black background).
                // -rw-lo: lossy WebP, keeps alpha at ~20 KB instead of a ~150 KB PNG.
                <img
                    src={`https://lh3.googleusercontent.com/d/${image_id}=w800-rw-lo`}
                    width="100%"
                    className="h-[100px] object-contain mb-4 mt-4"
                    referrerPolicy="no-referrer"
                />
            ) : (
                <div className="flex justify-center items-center h-[100px] mb-4 mt-4">
                    <PhotoIcon className="size-10 text-gray-400" />
                </div>
            )}
            <p className="text-primary text-xs">{sku}</p>
            <p className="line-clamp-2 h-[48px]">{name}</p>
            <p translate="no" className="notranslate">
                {price}
            </p>
            <p className="text-gray-400 text-xs line-clamp-2 h-[34px] mb-1">{description}</p>
            <div className={`flex justify-center items-center gap-2 ${sku === '' ? 'mt-[1.25rem]' : null}`}>
                <Button type="button" onClick={() => setQuantity(hash, quantity - 1)} disabled={!stock}>
                    <MinusIcon className="size-4" />
                </Button>
                <input
                    value={quantity}
                    type="number"
                    className="[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none w-[4.5rem] text-center focus-visible:outline-0 inset-shadow-sm rounded-lg p-1 border-[1px] border-gray-200"
                    onChange={(e) => {
                        if (stock) {
                            setQuantity(hash, Number(e.target.value))
                        }
                    }}
                    disabled={!stock}
                />
                <Button type="button" onClick={() => setQuantity(hash, quantity + 1)} disabled={!stock}>
                    <PlusIcon className="size-4" />
                </Button>
            </div>
        </div>
    )
}

export default Product
