const express = require('express');
const { products, brands, category } = require('./data');


const app = express();

app.use(express.json());


app.get('/' , (req, res) =>{
    res.send("Server Start...")
})

//product
app.get('/api/products' , (req, res) =>{
    res.status(200).json({
        status : true,
        _data : products,
        total : products.length 
    })
})


//Brand
app.get('/api/brand', (req, res) =>{
    res.status(200).json({
        status : true,
        _data : brands,
        total : brands.length
    })
})

//category
app.get('/api/category', (req, res) =>{
    res.status(200).json({
        status : true,
        _data : category,
        total : category.length
    })
})


//single data
app.get('/api/products/:id' , (req, res)=>{

    let {id} = req.params;

    const data = products.find((item, index) => item.id == id);

    if(!data){
        return res.status(400).json({
            message : "Product Not Found"
        })
    }

    res.status(200).json({
        status : true,
        _data : data
    })

})

let PORT = 8000;

app.listen(PORT, () =>{
    console.log(`Server Start htttp://localhost:${PORT}`);
})