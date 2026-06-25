interface AuthCardProps {
  children: React.ReactNode;
  icon?: string;
  title: string;
  subtitle: string;
}

export default function AuthCard({ children, icon, title, subtitle }: AuthCardProps) {
  return (
    <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
      <div className="text-center mb-6">
        {icon && (
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 text-xl rounded-xl mb-3">
            {icon}
          </div>
        )}
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{title}</h1>
        <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}
