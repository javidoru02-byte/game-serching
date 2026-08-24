import { TextField } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { setSearch } from "../../store/slices/filterSlice";
import { useDebounce } from "../hooks/useDeb";

function SearchBar() {
  const dispatch = useDispatch();
  const currentSearch = useSelector((state) => state.filters.search);
  const [input, setInput] = useState(currentSearch);
  const debouncedInput = useDebounce(input, 500);

  useEffect(() => {
    dispatch(setSearch(debouncedInput));
  }, [debouncedInput, dispatch]);

  return (
    <TextField
      value={input}
      onChange={(e) => setInput(e.target.value)}
      placeholder="Пошук ігор..."
      fullWidth
    />
  );
}

export default SearchBar;
