import { Article } from "@/utils/types.utils";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

interface ProjectCardProps {
  project: Article;
  index: number;
  isVisible: boolean;
}

const ProjectCard = ({ project, index, isVisible }: ProjectCardProps) => {
  return (
    <div
      className={`group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-200/50 dark:border-gray-700/50 hover:border-indigo-200 dark:hover:border-indigo-500 transition-all duration-500 hover:shadow-2xl dark:shadow-gray-900/50 hover:-translate-y-2 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      <div className="relative h-64 overflow-hidden">
        <div className="absolute inset-0 bg-indigo-900/0 dark:bg-indigo-900/10 group-hover:bg-indigo-900/0 transition-colors duration-500 z-10"></div>
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transform group-hover:scale-110 transition-transform duration-700"
        />

      </div>

      <div className="p-8">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-3 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.topics.map((topic, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-gray-50 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 text-xs font-medium rounded-lg border border-gray-100 dark:border-gray-600"
            >
              {topic}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-gray-100 dark:border-gray-700">
          <Link
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-indigo-600 dark:text-indigo-400 font-semibold hover:text-purple-600 dark:hover:text-purple-400 transition-colors group/link"
          >
            Read Article
            <ExternalLink size={16} className="ml-2 transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
