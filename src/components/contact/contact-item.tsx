import { ContactProps } from "@/utils/types.utils";

export const ContactItem = ({ icon, label, value, delay = 0 }: ContactProps) => (
  <div
    className={`group flex items-start p-6 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50 hover:border-indigo-200 dark:hover:border-indigo-500 hover:bg-white/80 dark:hover:bg-gray-800/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:hover:shadow-gray-900/50 transform opacity-0 animate-fade-in-up`}
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="flex-shrink-0 p-3 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-lg group-hover:from-indigo-100 group-hover:to-purple-100 dark:group-hover:from-indigo-900/50 dark:group-hover:to-purple-900/50 transition-all duration-300">
      {icon}
    </div>
    <div className="ml-4">
      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{label}</h4>
      <p className="text-gray-600 dark:text-gray-300">{value}</p>
    </div>
  </div>
);
