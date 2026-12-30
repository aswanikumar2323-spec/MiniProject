import {  Navigate, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage.jsx"
import SignUpPage from "./pages/SignUpPage.jsx"
import OnboardingPage from "./pages/OnboardingPage.jsx";
import NotificationPage from "./pages/NotificationPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import CallPage from "./pages/CallPage.jsx";
import ChatPage from "./pages/ChatPage.jsx";
import  {Toaster} from "react-hot-toast"
import Layout from "./components/Layout.jsx";
import PageLoader from "./components/PageLoader.jsx";

import useAuthUser from "./hooks/useAuthUser.js";
import { useThemeStore } from "./store/useThemeStore.js";
const App = () => {

  
  const {isLoading,user:authUser}=useAuthUser()

  const isAuthenticated= Boolean(authUser)
  const isOnboarded = authUser?.isOnboarded
  const theme = useThemeStore((state) => state.theme);
  if(isLoading) return <PageLoader/>
  // console.log({isLoading});
 
  
 

  return (
    <div className="h-screen" data-theme={theme}>
      <Routes>
        <Route path="/" element={isAuthenticated && isOnboarded?(<Layout showSidebar={true}><HomePage /></Layout>):(<Navigate to={!isAuthenticated?"/login":"/onboarding"} />)} />
        <Route path="/signup" element={!isAuthenticated ? <SignUpPage />:<Navigate to={
          isOnboarded?"/":"/onboarding"
        }/>} />
        <Route path="/login" element={!isAuthenticated ? <LoginPage />:<Navigate to={
          isOnboarded?"/":"/onboarding"
        }/>} />
        <Route path="/notification" element={isAuthenticated && isOnboarded ?(
          <Layout showSidebar={true}>
            <NotificationPage/>
          </Layout>
        ):(<Navigate to={!isAuthenticated?"/login":"/onboarding"} />)} />
        <Route path="/call/:id" element= {
          isAuthenticated && isOnboarded?(
            <CallPage/>
          ):(  
            <Navigate to={!isAuthenticated?"/login":"/onboarding"}/>
          )}/>
        <Route path="/chat/:id" element={
          isAuthenticated && isOnboarded?(
            <Layout showSidebar={false}>
              <ChatPage/>
            </Layout>
          ):(  
            <Navigate to={!isAuthenticated?"/login":"/onboarding"}/>
          )
        } />
        <Route path="/onboarding" element={isAuthenticated?(
          !isOnboarded?(
            <OnboardingPage/>
          ):(<Navigate to="/"/>)
        ):(
          <Navigate to={"/login"}/>
        )} />
      </Routes>

      <Toaster />
    </div>
  );
};

export default App;
