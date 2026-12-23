const express = require('express')
const cors=require('cors')
const mongoose=require('mongoose')
const dotenv=require('dotenv')
dotenv.config()
const dns=require('dns')
dns.setServers(['8.8.8.8','1.1.1.1'])
const app=express()
app.listen(process.env.PORT,'0.0.0.0')
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
.then(console.log("DB Connected"))
.catch((err)=>{
    console.log(err)
})

const productSchema={
    Name:String,
    category:String,
    price:String,
    discountedprice:String,
    offerpercentage:String,
    rating:Number,
    ratinguser:Number,
    image:String,
    description:String,
    stock:String
    

}
const Product=mongoose.model("Product",productSchema)

app.post('/addproduct', async (req, res) => {
    try {
        const product = new Product(req.body)
        await product.save()
        res.status(201).json(product)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

app.get('/addproducts',async(req, res)=>{
    const prods=await Product.find({})
    res.json(prods)
})

const User = mongoose.model('User', {
  email: String,
  password: String
});

app.post('/register', async (req, res) => {
  const user = new User(req.body);
  await user.save();

  res.json({ message: 'Register Successful' });
})

app.post('/login', async (req, res) => {

  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  if (user) {
    res.json({ message: 'Login Successful' });
  } else {
    res.json({ message: 'Invalid Email or Password' });
  }

});
