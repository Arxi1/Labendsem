import React from "react";

const BookEventButton = React.memo(function BookEventButton({ onBook }) {
  console.log("Child <BookEventButton> rendered");

  return (
    <button className="btn" onClick={onBook}>
      Book Event
    </button>
  );
});

export default BookEventButton;
