interface PageHeaderProps {
    title: string;
    description?: string;
    bgColor?: string
  }
  
  export default function PageHeader({ title, description, bgColor = 'bg-avd-primer' }: PageHeaderProps) {
    return (
      <div className={`${bgColor} py-14 border-b border-gray-200`}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            {title}
          </h1>
          {description && (
            <p className="text-white text-lg max-w-2xl mx-auto">
              {description}
            </p>
          )}
        </div>
      </div>
    );
  }