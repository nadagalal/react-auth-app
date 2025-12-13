import { ChevronDown, User, LogOut } from "lucide-react"
import { DropdownMenu, DropdownLabel, DropdownItem, DropdownDivider } from "../ui/dropdown-menu"
import { useAuth } from "@/contexts/authContext"
import { useNavigate } from "react-router-dom"
import { useCallback } from "react"
import Sidebar from "./Sidebar"




export const PageLayout = ({ children }: { children: React.ReactNode }) => {
    const { currentUser, logout } = useAuth()
    const navigate = useNavigate()
    const handleLogout = useCallback(() => {
        logout()
        navigate("/signin")
    }, [logout, navigate])
    
  return (
    <div className="h-screen flex bg-gray-50">
     <Sidebar/>
      <main className="flex-1 overflow-auto">
      <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
        <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
        <div className="p-4 border-t border-gray-200">
        <DropdownMenu
          align="left"
          trigger={
            <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {currentUser?.name}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {currentUser?.email}
                </p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
          }
        >
          <DropdownLabel>Account</DropdownLabel>
          <DropdownItem 
          icon={<User className="w-4 h-4" />}
          onClick={() => navigate("/profile")}
          >
            Profile
          </DropdownItem>
          <DropdownDivider />
          <DropdownItem
            icon={<LogOut className="w-4 h-4" />}
            destructive
            onClick={handleLogout}
          >
            Logout
          </DropdownItem>
        </DropdownMenu>
      </div>

      </header>
      {children}
    </main>
     
    </div>
  )
}
export default PageLayout;