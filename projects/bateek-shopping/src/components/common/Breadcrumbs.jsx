import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Home } from 'lucide-react';

export const Breadcrumbs = ({ items = [] }) => {
  return (
    <nav className="flex items-center gap-1.5 text-xs text-gray-500 py-3 mb-2 flex-wrap">
      <Link to="/" className="hover:text-brand-700 flex items-center gap-1 font-medium">
        <Home className="w-3.5 h-3.5" />
        <span>الرئيسية</span>
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={index}>
            <ChevronLeft className="w-3.5 h-3.5 text-gray-400" />
            {isLast || !item.to ? (
              <span className="font-bold text-gray-800 line-clamp-1">{item.label}</span>
            ) : (
              <Link to={item.to} className="hover:text-brand-700 font-medium">
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};