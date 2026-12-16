import { useEffect, useState } from "react";
import ProductCard from "../Comman/ProductCard";
import axios from "axios";
import ResponsivePagination from 'react-responsive-pagination';


export default function Product() {

    const [Data, SetData] = useState([]);
    const [Category, SetCategory] = useState([]);
    const [cdata, setcdata] = useState('');
    const [sort, setSort] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, SettotalPages] = useState('');
    console.log(sort);

    useEffect(() => {

        axios.get('https://www.wscubetech.co/ecommerce-api/products.php', {
            params: {
                page: currentPage,
                limit: 10,
                sorting: sort,
                name: '',
                price_from: '',
                price_to: '',
                discount_from: '',
                discount_to: '',
                rating: '',
                brands: '',
                categories: cdata
            }
        })
            .then((res) => {
                SetData(res.data.data)
                SettotalPages(res.data.total_pages)
            })

        axios.get('https://www.wscubetech.co/ecommerce-api/categories.php')
            .then((res) => {
                SetCategory(res.data.data)

            })
    }, [currentPage, cdata, sort, totalPages])


    return (
        <>
            <div className="max-w-[1380px] flex justify-between my-5 mx-auto">
                <h1 className="text-2xl font-bold">Product's</h1>
                <div>
                    <select className="border border-1 px-3" onClick={(e) => setSort(e.target.value)}>
                        <option value=''>--Select--</option>
                        <option value='1'>Name : A to Z</option>
                        <option value='2'>Name : Z to A</option>
                        <option value='3'>Price : Low to High</option>
                        <option value='4'>Price : High to Low</option>
                        <option value='5'>Rating : Low to High</option>
                        <option value='6'>Rating : High to Low</option>
                    </select>
                </div>
            </div>
            <div className="max-w-[1450px] border mx-auto flex gap-5">

                <div className="w-[20%] border border-1 border-red-500 p-5">
                    <div>
                        <h2 className="font-bold">Category</h2>

                        <ul>
                            {Category.map((v, i) => {
                                return (
                                    <li key={i} className="my-2 flex gap-3">
                                        <input type="checkbox" onClick={(e) => setcdata(v.slug)} value={v.slug} id="" />
                                        <span>{v.name}</span>
                                    </li>
                                )

                            })}


                        </ul>
                    </div>

                    <div>
                        <h2 className="font-bold">Brand</h2>

                        <ul>
                            <li className="my-2 flex gap-3">
                                <input type="checkbox" name="" id="" />
                                <span>Top</span>
                            </li>

                            <li className="my-2 flex gap-3">
                                <input type="checkbox" name="" id="" />
                                <span>Top</span>
                            </li>

                            <li className="my-2 flex gap-3">
                                <input type="checkbox" name="" id="" />
                                <span>Top</span>
                            </li>

                            <li className="my-2 flex gap-3">
                                <input type="checkbox" name="" id="" />
                                <span>Top</span>
                            </li>

                            <li className="my-2 flex gap-3">
                                <input type="checkbox" name="" id="" />
                                <span>Top</span>
                            </li>

                            <li className="my-2 flex gap-3">
                                <input type="checkbox" name="" id="" />
                                <span>Top</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="font-bold">Price</h2>

                        <ul>
                            <li className="my-2 flex gap-3">
                                <input type="checkbox" name="" id="" />
                                <span>Top</span>
                            </li>

                            <li className="my-2 flex gap-3">
                                <input type="checkbox" name="" id="" />
                                <span>Top</span>
                            </li>

                            <li className="my-2 flex gap-3">
                                <input type="checkbox" name="" id="" />
                                <span>Top</span>
                            </li>

                            <li className="my-2 flex gap-3">
                                <input type="checkbox" name="" id="" />
                                <span>Top</span>
                            </li>

                            <li className="my-2 flex gap-3">
                                <input type="checkbox" name="" id="" />
                                <span>Top</span>
                            </li>

                            <li className="my-2 flex gap-3">
                                <input type="checkbox" name="" id="" />
                                <span>Top</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="w-[70%] p-5">
                    <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 mb-5">
                        {Data.length > 0 ?

                            Data.map((v, i) => {
                                return (
                                    <ProductCard
                                        key={v.id}
                                        id={v.id}
                                        name={v.name}
                                        slug={v.slug}
                                        description={v.description}
                                        price={v.price}
                                        image={v.image}
                                        rating={v.rating}
                                    />
                                )
                            })

                            :

                            (
                                <p>No Products</p>
                            )

                        }

                    </div>

                    <ResponsivePagination
                        current={currentPage}
                        total={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>
            </div>
        </>
    )
}