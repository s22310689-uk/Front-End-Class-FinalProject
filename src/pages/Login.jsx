import React from 'react';
import * as Box from '../components/Boxes';
import * as Button from '../components/Buttons';
import * as Icon from '../components/Icons';

const Login = () => {


  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const handleLogin = async () => {
  if (!email || !password) {
    alert("Please fill in all fields");
    return;
  }

  try {
    const res = await fetch(`http://localhost:3000/Accounts?email=${email}`);
    const data = await res.json();

    if (data.length === 0) {
      alert("Account not found");
      return;
    }

    const user = data[0];

    if (user.password !== password) {
      alert("Incorrect password");
      return;
    }

    alert("Login successful!");
    window.location.href = "/dashboard";

  } catch (error) {
    console.error(error);
    alert("Login failed.");
  }
};



  return (
    <div className="bg-red-200 min-h-screen flex flex-col items-center justify-center">

      
      <div className="mb-12 w-72 rounded-xl border-0 bg-red-600 p-4">
        <div className="flex justify-center">
          <Icon.Logo />
          </div>

        <h1 className="mt-10 text-2xl text-center font-bold text-white">Sign in</h1>

        <Box.Textbox onChange={(e) => setEmail(e.target.value)} value={email} className="mt-5 placeholder-bold-red" placeholder="Gmail" />

        <Box.PasswordBox onChange={(e) => setPassword(e.target.value)} value={password} className="mt-4 placeholder-bold-red" placeholder="Password" />
        

        <div className="relative flex justify-center">
          <Button.Yellow_long
            text="Sign in" onClick={handleLogin}
            className="w-60 mt-6 hover:bg-amber-300 hover:text-black"
          />
        </div>
      </div>

      {/* REGISTER SECTION BELOW */}
      <div className="flex  flex-col items-center px-4 py-4 rounded-xl -mt-10">
        <p className="text-red-500 font-bold mb-2">Are you new?</p>
        
        <Button.Brown_short
          onClick={() => {window.location.href = '/Register';}} 
          text="Register"
          className="w-28 mt-4 rounded-4xl hover:bg-amber-700 hover:text-black"/>
      </div>
    </div>
  );
};

export default Login;
