import { Home, LayoutDashboard, Settings } from "lucide-react";


export function Sidebar() {
  return (
    <div className="h-screen flex bg-gray-50">
     <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-linear-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <LayoutDashboard className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-gray-900">Easy Generator</span>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        <a
          href="/home"
          className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-white bg-linear-to-r from-blue-600 to-purple-600 rounded-lg"
        >
          <Home className="w-5 h-5" />
          Dashboard
        </a>
        <a
          href="/profile"
          className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-white bg-linear-to-r from-blue-600 to-purple-600 rounded-lg"
        >
          <Settings className="w-5 h-5" />
          Settings
        </a>
      </nav>  
    </aside>
    </div>
  )
}
export default Sidebar;