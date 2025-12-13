import { useAuth } from "@/contexts/authContext";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/shared/PageLayout";

export default function HomePage() {

   const { currentUser, isAuthenticated, logout } = useAuth()
   const navigate = useNavigate()



   if(!isAuthenticated) {
    logout()
    navigate("/signin")
   }


   return (

      
 <PageLayout>
     <div className="p-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Welcome back, {currentUser?.name}!
          </h2>
        </div>
      </div>
 </PageLayout>

   )}
