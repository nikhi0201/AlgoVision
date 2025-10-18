import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const featureData = [
  {
    title: "Sorting Algorithms",
    features: ["Bubble", "Merge", "Quick", "Heap", "Insertion", "Selection"],
    link: "/sorting",
    bg: "bg-gradient-to-br from-purple-500 to-indigo-500 text-white",
    slideFrom: "-100%", // slide from left
  },
  {
    title: "Trees",
    features: ["BST Creation", "Insertion & Deletion", "Traversals", "Animated Visualization"],
    link: "/trees",
    bg: "bg-gradient-to-br from-green-500 to-teal-500 text-white",
    slideFrom: "100%", // slide from right
  },
  {
    title: "Graphs",
    features: ["BFS & DFS", "Custom Nodes & Edges", "Animated Traversals", "Interactive Visualization"],
    link: "/graphs",
    bg: "bg-gradient-to-br from-yellow-400 to-orange-400 text-white",
    slideFrom: "-100%", // slide from left
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-100 via-pink-100 to-purple-100">
      <h1 className="text-5xl font-bold mb-12 text-gray-800 drop-shadow-lg">
        AlgoVision
      </h1>

      <div className="flex flex-col md:flex-row flex-wrap justify-center items-stretch gap-8 w-full max-w-6xl">
        {featureData.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: item.slideFrom }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.3, duration: 0.8, type: "spring", stiffness: 90 }}
            onClick={() => navigate(item.link)}
            className={`${item.bg} cursor-pointer p-8 rounded-2xl shadow-2xl flex-1 flex flex-col justify-start items-start min-w-[250px]`}
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.3 + 0.2, duration: 0.5 }}
              className="text-2xl md:text-3xl font-semibold mb-4"
            >
              {item.title}
            </motion.h2>
            <motion.ul
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.3 + 0.4, duration: 0.5 }}
              className="list-disc list-inside space-y-1 font-medium"
            >
              {item.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </motion.ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Home;
