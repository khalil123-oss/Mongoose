import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
async function main() {
  
    await mongoose.connect(process.env.Mongo_URL);
    console.log("Connected to MongoDB");
    const personSchema = new mongoose.Schema({
      name:{
        type: String,
        required: true,
        uniique: true,

      } ,
      age: Number,
    favoriteFoods: [String]
 
    });
    const Person = mongoose.model("Person", personSchema);

    const person1 = new Person({
      name: "John Doe",
      age: 30,
      favoriteFoods: ["Pizza", "Pasta"]
    });
    /*await person1.save();

    Person.create([
      { name: "ilyes", age: 20, favoriteFoods: ["So7leb", "loubya"] },
      { name: "Mohamed", age: 26, favoriteFoods: ["pizza", "lasagne"] }
    ])*/
   const allPersons = await Person.find();  
 
    const personne = await Person.findOne({ favoriteFoods: "loubya" });
 
    const presonne3  = await Person.findById("695d17609ba87cc57aee202f");
    console.log(presonne3);
    presonne3.favoriteFoods.push("hamburger");
   // await presonne3.save();

    console.log(presonne3); 
    //const res = await Person.findOneAndUpdate({ name: "ilyes" }, { $push: { favoriteFoods: "burritos" } },{ new: true });
    //console.log(res);
    await Person.findByIdAndDelete("695d17609ba87cc57aee202f");

  
    mongoose.disconnect();


}
  main();