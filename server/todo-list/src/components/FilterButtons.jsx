function FilterButtons({ filter, setFilter }) {
  return (
    <div className="filter-row">
      <button onClick={() => setFilter("all")} className={filter === "all" ? "active" : ""}>Tất cả</button>
      <button onClick={() => setFilter("done")} className={filter === "done" ? "active" : ""}>Hoàn thành</button>
      <button onClick={() => setFilter("doing")} className={filter === "doing" ? "active" : ""}>Đang thực hiện</button>
    </div>
  );
}

export default FilterButtons;
