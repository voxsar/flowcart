import React from "react";

function Title({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold mb-4">{title}</h2>
      {description && <p className="text-xl text-gray-300">{description}</p>}
    </div>
  );
}

export default Title;
