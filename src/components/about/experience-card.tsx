import { useState, useEffect, useRef } from "react";
import { ExperienceCardProps } from "@/utils/types.utils";

export const ExperienceCard = ({
  title,
  href,
  company,
  location,
  period,
  description,
  focusAreas,
  delay = 0,
}: ExperienceCardProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={cardRef}
      className={`group relative transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
    >
      <div className="absolute left-0 top-8 w-px h-full bg-gradient-to-b from-indigo-500 to-purple-500 opacity-30 dark:opacity-50"></div>

      <div className="absolute left-0 top-8 w-3 h-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transform -translate-x-1/2 group-hover:scale-125 transition-transform duration-300"></div>

      <div className="ml-8 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-xl dark:shadow-gray-900/50 transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-500 group-hover:-translate-y-1">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
          <div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300">
              {title}
            </h4>
            <a href={href} target="_blank" rel="noopener noreferrer">
              <p className="text-indigo-600 dark:text-indigo-400 font-semibold underline">{company}</p>
            </a>
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-2 sm:mt-0">
            <div className="flex flex-col items-end space-y-1">
              <span className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-xs font-medium">
                {location}
              </span>

              <p className="mt-1 text-right sm:text-left">{period}</p>
            </div>
          </div>
        </div>

        <div
          className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: description }}
        />

        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Focus Areas</span>
          <div className="flex flex-wrap gap-2">
            {focusAreas.split(', ').map((area: string, index: number) => (
              <span
                key={index}
                className="px-3 py-1 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 text-gray-700 dark:text-gray-200 text-xs rounded-full border border-gray-200 dark:border-gray-600 hover:border-indigo-300 dark:hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all duration-300 cursor-default"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
