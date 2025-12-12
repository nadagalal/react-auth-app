interface AuthLayoutProps {
    children: React.ReactNode;
    title: string;
    description: string;
    gradientFrom?: string;
    gradientTo?: string;
  }
  
  export const AuthLayout = ({ 
    children, 
    title, 
    description,
    gradientFrom = "from-blue-600",
    gradientTo = "to-purple-600"
  }: AuthLayoutProps) => {
    return (
      <div className="h-screen flex bg-linear-to-br from-slate-50 to-slate-200">
        <div className={`hidden lg:flex flex-col justify-center px-16 w-1/2 bg-linear-to-br ${gradientFrom} ${gradientTo} text-white`}>
          <div className="max-w-md">
            <h1 className="text-4xl font-bold leading-tight mb-4">{title}</h1>
            <p className="text-lg opacity-90">{description}</p>
          </div>
        </div>
  
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
          {children}
        </div>
      </div>
    );
  }

  export default AuthLayout;