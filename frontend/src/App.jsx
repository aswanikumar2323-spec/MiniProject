import {  Route, Routes } from "react-router";
import HomePage from "./pages/HomePage.jsx"
import SignUpPage from "./pages/SignUpPage.jsx"
import OnboardingPage from "./pages/OnboardingPage.jsx";
import NotificationPage from "./pages/NotificationPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import CallPage from "./pages/CallPage.jsx";
import ChatPage from "./pages/ChatPage.jsx";
import  {Toaster} from "react-hot-toast"
import { useQuery } from "@tanstack/react-query";
import axios  from "axios"
const App = () => {

  const {data,isLoading,error}=useQuery({queryKey:["todos"],
    queryFn:async()=>{
      
      const res = await axios.get('https://dummyjson.com/todos')
      
      return res.data
    }
  })

  console.log({data});
  console.log({isLoading});
  console.log({error});
  
  

  return (
    <div className="h-screen" data-theme="coffee">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/notification" element={<NotificationPage />} />
        <Route path="/call" element={<CallPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
      </Routes>

      <Toaster />
    </div>
  );
};

export default App;
