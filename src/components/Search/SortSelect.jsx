import { MenuItem, Select } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setOrdering } from "../../store/slices/filterSlice";

function SortSelect() {
  const dispatch = useDispatch();
  const ordering = useSelector((state) => state.filters.ordering);

  return (
    <Select
      value={ordering}
      onChange={(e) => dispatch(setOrdering(e.target.value))}
      sx={{ minWidth: 180, fontFamily: "'Space Mono', monospace" }}
    >
      <MenuItem value="-added">Популярні</MenuItem>
      <MenuItem value="-rating">За рейтингом</MenuItem>
      <MenuItem value="-released">Найновіші</MenuItem>
      <MenuItem value="name">За назвою (А-Я)</MenuItem>
    </Select>
  );
}

export default SortSelect;