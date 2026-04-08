import React from 'react'

const Pagenation = ({ page, totalData, pageHandler }) => {

  const getPage = (current, total) => {
    const pages = [];

    if (total <= 5) {
      for (let i = 1; i <= total; i++) {
        pages.push(i);
      }
    } else {
      if (current <= 3) {
        pages.push(1, 2, 3, "....", total);
      } else if (current >= total - 2) {
        pages.push(1, "....", total - 2, total - 1, total);
      } else {
        pages.push(
          1,
          "....",
          current - 1,
          current,
          current + 1,
          "....",
          total
        );
      }
    }

    return pages;
  };

  return (
    <div className="flex gap-3 items-center my-8">

      {/* Prev Button */}
      <button
        disabled={page === 1}
        onClick={() => pageHandler(page - 1)}
        className={`${page === 1 ? 'bg-red-400 cursor-not-allowed' : 'bg-red-500'} text-white px-4 py-1 rounded-md`}
      >
        Prev
      </button>

      {/* Page Numbers */}
      {getPage(page, totalData)?.map((item, idx) => (
        <span
          key={idx}
          onClick={() =>
            typeof item === "number" && pageHandler(item)
          }
          className={`cursor-pointer px-2 ${
            item === page ? "text-red-500 font-bold" : ""
          }`}
        >
          {item}
        </span>
      ))}

      {/* Next Button */}
      <button
        disabled={page === totalData}
        onClick={() => pageHandler(page + 1)}
        className={`${page === totalData ? 'bg-red-400 cursor-not-allowed' : 'bg-red-500'} text-white px-4 py-1 rounded-md`}
      >
        Next
      </button>

    </div>
  );
};

export default Pagenation;
