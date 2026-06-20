import React, { useState } from 'react';
import { FaBars, FaHome, FaLock, FaMoneyBill, FaUser } from 'react-icons/fa'; // Import icons from react-icons
import '../CSSFiles/sidebar.css';
import { AnimatePresence, motion } from 'framer-motion';
import { MdMessage, MdOpacity } from 'react-icons/md';
import { BiAnalyse, BiCog } from 'react-icons/bi';
import { AiFillHeart, AiTwotoneFileExclamation } from 'react-icons/ai';
import { BsCartCheck } from 'react-icons/bs';
import { NavLink } from 'react-router-dom';
import { BiSearch } from 'react-icons/bi';

const routes = [
  {
    path: "/adminDashboard",
    name: "Dashboard",
    icon: <FaHome />,
  },
  {
    path: "/registration",
    name: "Users",
    icon: <FaUser />,
  },
  {
    path: "/messages",
    name: "Messages",
    icon: <MdMessage />,
  },
  {
    path: "/analytics",
    name: "Analytics",
    icon: <BiAnalyse />,
  },
  {
    path: "/file-manager",
    name: "File Manager",
    icon: <AiTwotoneFileExclamation />,
    subRoutes: [
      {
        path: "/settings/profile",
        name: "Profile ",
        icon: <FaUser />,
      },
      {
        path: "/settings/2fa",
        name: "2FA",
        icon: <FaLock />,
      },
      {
        path: "/settings/billing",
        name: "Billing",
        icon: <FaMoneyBill />,
      },
    ],
  },
  {
    path: "/order",
    name: "Order",
    icon: <BsCartCheck />,
  },
  {
    path: "/settings", name: "Settings", icon: <BiCog />, exact: true, subRoutes: [
      {
        path: "/settings/profile",
        name: "Profile ",
        icon: <FaUser />,
      },
      {
        path: "/settings/2fa",
        name: "2FA",
        icon: <FaLock />,
      },
      {
        path: "/settings/billing",
        name: "Billing",
        icon: <FaMoneyBill />,
      },
    ],
  },
  { path: "/saved", name: "Saved", icon: <AiFillHeart />, },
];

function Sidebar({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen(!isOpen);

  const inputAnimation = {
    hidden: {
      width: 0,
      padding: 0,
      Opacity: 0,
    },
    show: {
      width: "140px",
      padding: "5px 10px",
      Opacity: 1,
      transition: {
        duration: 0.2,
      },
    },
  };

  const showAnimation = {
    hidden: {
      width: 0,
      Opacity: 0,
      transition: {
        duration: 0.5,
      },
    },
    show: {
      width: 'auto',
      Opacity: 1,
      transition: {
        duration: 0.2,
      },
    },
  };

  return (
    <div className="main-container">
      {/* Sidebar with animation */}
      <motion.div animate={{ width: isOpen ? "200px" : "35px" }} className="sidebar">
        <div className="top_section">
          {isOpen && <motion.h1 variants={showAnimation} initial="hidden" animate="show" exit="hidden" className="logo">DPS Dubai</motion.h1>}
          <span className="bars"><FaBars onClick={toggle} /></span>
        </div>
        <div className="search">
          <div className="search-icon">
            <BiSearch />
          </div>
          <AnimatePresence>
            {isOpen && (
              <motion.input
                initial="hidden"
                animate="show"
                exit="hidden"
                variants={inputAnimation}
                placeholder="search....."
              />
            )}
          </AnimatePresence>
        </div>
        <section className="routes">
          {routes.map((route) => (
            <NavLink to={route.path} key={route.name} className="nav-link">
              <div className="icon">{route.icon}</div>
              <AnimatePresence>
                {isOpen && <motion.div variants={showAnimation} initial="hidden" animate="show" exit="hidden" className="link-text">{route.name}</motion.div>}
              </AnimatePresence>
            </NavLink>
          ))}
        </section>
      </motion.div>

      {/* Main content area (children will go here) */}
      <div className="main-content">
        {children}
      </div>
    </div>
  );
}

export default Sidebar;
