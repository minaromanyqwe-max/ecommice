import Link from 'next/link';
import Image from 'next/image';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { product as ProductType } from '../types/product.type';
import AddButton from './addbottum/Addbutom';

export default function ProductItem({ product }: { product: ProductType }) {
    return (
        <Card
            className="group flex flex-col h-full overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg dark:hover:shadow-primary/5"
        >
            <Link href={`/product/${product._id}`} className="flex-grow flex flex-col">
                <CardHeader className="p-0 relative aspect-[4/5] overflow-hidden bg-muted/20">
                    <Image
                        src={product.imageCover}
                        alt={product.title}
                        fill
                        className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    />
                    <div className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium border border-border/50">
                        {product.category.name}
                    </div>
                </CardHeader>
                <CardContent className="flex-grow p-4 pb-2 space-y-2">
                    <div className="flex justify-between items-start gap-2">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                            {product.brand.name}
                        </p>
                        <div className="flex items-center text-amber-500 text-xs gap-1">
                            <i className="fa-solid fa-star"></i>
                            <span className="font-medium text-foreground">{product.ratingsQuantity}</span>
                        </div>
                    </div>
                    <CardTitle className="text-base font-semibold leading-tight line-clamp-2 min-h-[2.5rem]" title={product.title}>
                        {product.title}
                    </CardTitle>
                    <div className="font-bold text-lg text-primary pt-1">
                        ${product.price}
                    </div>
                </CardContent>
            </Link>
            <CardFooter className="p-4 pt-0 mt-auto">
                <div className="w-full">
                    <AddButton id={product._id} />
                </div>
            </CardFooter>
        </Card>
    );
}
