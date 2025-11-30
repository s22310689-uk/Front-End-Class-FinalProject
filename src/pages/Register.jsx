import React, { useState } from 'react';
import * as Box from '../components/Boxes';
import * as Button from '../components/Buttons';
import * as Icon from '../components/Icons';

const Register = () => {

  const [firstName, setFirstName] = React.useState('');
  const [lastName, setLastName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const handleRegister = async () => {
    if (!firstName || !lastName || !email || !password) {
      alert("Please fill in all fields");
      return;
    }

    const newAccount = {
      id: null,
      firstName,
      lastName,
      email,
      password
    };

    try {
      const res = await fetch("http://localhost:3000/Accounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAccount)
      });

      if (!res.ok) throw new Error("Error creating user");

      alert("Account created successfully!");
      window.location.href = "/";
    } catch (error) {
      console.error(error);
      alert("Failed to register user.");
    }
  };

  return (
    <div className="bg-red-200 h-screen overflow-hidden flex flex-col justify-center">
      <div className="flex justify-center mt-3">
        <Icon.Logo className="" />
        </div>
      <h1 className="mt-1 text-2xl text-center font-bold text-red-500">Welcome to Quick Bite</h1> 

      {/* REGISTER BOX*/}
      <div className="min-h-screen -mt-20 bg-neutral flex justify-center items-center">
        <div className="w-full max-w-2xl bg-neutral shadow sm:rounded-lg flex">
          <div className="hidden lg:flex flex-1 rounded-l-2xl overflow-hidden">
            <div className="w-full h-full bg-contain bg-center bg-no-repeat">
              <img src="..\images\FoodNDrink.jpg" className="w-full h-full rounded-l-2xl"/>
            </div>
          </div>
          <div className="flex-1 rounded-r-2xl bg-red-600 p-4 flex flex-col justify-center">
            <p className="text-2xl text-white font-bold text-left">
              Create new account
              </p>

            <p className="text-20 mt-3 text-white  text-left">Name</p>
            <Box.Textbox  value={firstName} className="mt-2 placeholder-bold-red" 
            placeholder="First name"
            onChange={(e) => setFirstName(e.target.value)} />
            <Box.Textbox value={lastName} className="mt-5 placeholder-bold-red" 
            placeholder="Last name"
            onChange={(e) => setLastName(e.target.value)} />

            <p className="text-20 mt-4 text-white  text-left">Gmail and Password</p>
            <Box.Textbox value={email} className="mt-2 placeholder-bold-red" 
            placeholder="Gmail"
            onChange={(e) => setEmail(e.target.value)} />
            
            <Box.PasswordBox value={password} className="mt-5 placeholder-bold-red" 
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)} />

            <Button.Yellow_long className='mt-5' text={"Register"} onClick={handleRegister} />
          </div>
        </div>  
      </div>
      <div className="flex justify-center -mt-23 ml-95">
        <p className='font-bold text-red-500'>Already registered?</p>

        <Button.Brown_short
          onClick={() => {window.location.href = '/';}} 
          text="Login"
          className="-mt-1 w-28 ml-2 rounded-4xl hover:bg-amber-700 hover:text-black"/>
          
      </div>
    </div>
  );
};

export default Register;