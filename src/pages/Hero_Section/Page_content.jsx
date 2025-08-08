import React from "react";
import { Monitor, Code2, FileText } from "lucide-react"; // Example icons

export const Page_content = () => {
  const MOckdata = [
    {
      icon: <Monitor className="w-6 h-6 text-blue-500" />,
      text: "Creep JS",
    },
    {
      icon: <Code2 className="w-6 h-6 text-green-500" />,
      text: "React Dev",
    },
    {
      icon: <FileText className="w-6 h-6 text-purple-500" />,
      text: "Docs",
    },
    {
      icon: <Monitor className="w-6 h-6 text-red-500" />,
      text: "Analytics",
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center gap-10 mt-40">
      <h1 className="font-bold text-center text-yellow-600 text-7xl">Google</h1>

      <input
        type="text"
        className="px-4 py-2 border border-gray-300 rounded-full w-96"
        placeholder="Search Google or type a URL"
      />

      <div className="flex flex-wrap justify-center gap-10">
        {MOckdata.map((item, index) => (
          <>
          <div>
            <div
            key={index}
            className="flex flex-col items-center p-4 transition border rounded-full shadow bg-gray-50 hover:shadow-lg"
          >
            {item.icon}
            
          </div>
          <span className="mt-2 text-sm font-medium">{item.text}</span>
          </div>
          </>
        ))}
      </div>
    </div>
  );
};
