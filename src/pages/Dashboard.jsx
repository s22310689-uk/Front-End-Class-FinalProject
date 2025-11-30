import React from 'react';
import * as Box from '../components/Boxes';
import * as Button from '../components/Buttons'; 
import * as Icon from '../components/Icons';

const Dashboard = () => {
    return (
        <div className="min-h-screen bg-red-100">

      {/* TOP NAVBAR */}
      <nav className="w-full bg-red-600 h-16 flex items-center px-6 shadow-lg">
        
        {/* LEFT SIDE — LOGO */}
        <div className="flex items-center ml-20 gap-3">
          <Icon.Logo className="p-2" />
          <h1 className="text-white font-bold text-2xl">Quick Bites</h1>
        </div>

        {/* RIGHT SIDE — BUTTONS OR USER INFO */}
        <div className="ml-auto">
          <Button.Brown_short 
            text="Logout"
            onClick={() => window.location.href = '/'}
            className="hover:bg-amber-700 hover:text-black"
          />
        </div>
      </nav>
      
      {/* PAGE CONTENT BELOW */}
      <div className="p-6">
        <h2 className="text-2xl font-bold text-red-700">Welcome to the Dashboard</h2>
      </div>

    </div>
    );
}

export default Dashboard;