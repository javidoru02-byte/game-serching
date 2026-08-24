import { Box, CircularProgress } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { useGetGamesQuery } from "../../store/api/GamesApi";
import { nextPage } from "../../store/slices/filterSlice";
import SearchBar from "./SearchBar";
import FiltersPanel from "./filterPanel";
import SortSelect from "./SortSelect";
import GameGrid from "./GameGrid";
import LoadMoreButton from "./LoadMoreBtn";

function Search() {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.filters);

  const { data, isLoading, isFetching, error } = useGetGamesQuery(filters);

  return (
    <Box sx={{ px: { xs: 3, md: "5vw" }, py: 4 }}>
      <SearchBar />
      <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
        <FiltersPanel />
        <SortSelect />
      </Box>

      {isLoading && <CircularProgress sx={{ mt: 4 }} />}
      {error && (
        <Box sx={{ color: "error.main", mt: 4 }}>Помилка завантаження ігор</Box>
      )}

      {data && <GameGrid games={data.results} />}

      {data?.next && (
        <LoadMoreButton
          loading={isFetching}
          onClick={() => dispatch(nextPage())}
        />
      )}
    </Box>
  );
}

export default Search;
