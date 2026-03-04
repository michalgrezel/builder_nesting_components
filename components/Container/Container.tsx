"use client";
import React from "react";

const isFragment = (child: React.ReactNode): boolean => {
  return React.isValidElement(child) && child.type === React.Fragment;
};

const getNestedChildrenCount = (children: React.ReactNode): number => {
  const childrenElement = children as React.ReactElement;
  if ("props" in childrenElement && typeof childrenElement.props === "object" && childrenElement.props !== null && "children" in childrenElement.props) {
    return React.Children.count(childrenElement.props.children);
  }
  return 0;
};

export function Container({ children }: { children: React.ReactNode }) {
  console.log("Container children:", children);
  console.log("Is children a fragment?", isFragment(children));
  return (
    <div className="border-2 border-blue-500 p-5">
      <div className="flex flex-col gap-1 mb-3 text-sm text-gray-600">
        <span>
          this components represents nested children expectation is that children passed to component will be array of elements
          but they are passed as a single React Fragment element with children inside of it, which is not expected and causes issues with components that rely on counting children or iterating over them
        </span>
        <span>{`expected number of children: ${getNestedChildrenCount(children)}`}</span>
        <span>{`actual number of children: ${React.Children.count(children)}`}</span>
        <span>{`is children a fragment: ${isFragment(children)}`}</span>
      </div>
      <div id="children-container" className="border-2 border-dashed border-gray-400 p-3">
        {children}
      </div>
    </div>
  );
}