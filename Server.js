const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const app = express()
const PORT = 3333;
app.use(express.json())
app.use(cors())

mongoose.connect("mongodb+srv://karthikeyankannanvnr_db_user:karthi25@cluster01.mdnv2l0.mongodb.net/?retryWrites=true&w=majority&appName=Cluster01").then(()=>{
    console.log("connected to MongoDB");
}).catch((error)=>{
    console.log(error);
})

const expenseSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    amount:{
        type:Number,
        required:true
    }
})
const Expense = mongoose.model("Expense",expenseSchema);

app.get("/get",async(req,res)=>{
    try {
        const expenses = await Expense.find()
        res.json({message:"Expenses retrived successfully!",expenses})
    } catch (error) {
        res.json({message:"Error while retriving data"})
    }
});

app.post("/post",async(req,res)=>{
    try{
        const {title,amount} = req.body;
        const NewExpense = new Expense({
            title,
            amount
        })
        await NewExpense.save();
        res.json({message:"Expense Created Successfully",expense:NewExpense});
    }catch(error){
        res.send({message:"Error Creating Expense",error:error.message});
    }
})

app.delete("/delete/:id", async(req,res)=>{
    try {
        const {id} = req.params;
        await Expense.findByIdAndDelete(id);
        res.json({message:"Expense deleted Successfully"});
    } catch (error) {
        res.json({message:"Error while deleting",error:error});
    }
});

app.listen(PORT,()=>{
    console.log(`server is running on port http://localhost:${PORT}`)
});