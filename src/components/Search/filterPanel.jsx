import { Box, MenuItem, Select } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setGenres, setPlatforms } from "../../store/slices/filterSlice";
import {
  useGetGenresQuery,
  useGetPlatformsQuery,
} from "../../store/api/GamesApi";

function FiltersPanel() {
  const dispatch = useDispatch();
  const genres = useSelector((state) => state.filters.genres);
  const platforms = useSelector((state) => state.filters.platforms);

  //перейминував бо там оголошувалось
  const { data: genresData } = useGetGenresQuery();
  const { data: platformsData } = useGetPlatformsQuery();

  return (
    <Box sx={{ display: "flex", gap: 2 }}>
      <Select
        value={genres}
        onChange={(e) => dispatch(setGenres(e.target.value))}
        displayEmpty
        sx={{ minWidth: 160, fontFamily: "'Space Mono', monospace" }}
      >
        <MenuItem value="">Усі жанри</MenuItem>
        {genresData?.results.map((g) => (
          //числовий id з RAWG
          <MenuItem key={g.id} value={g.slug}>
            {g.name}
          </MenuItem>
        ))}
      </Select>

      <Select
        value={platforms}
        onChange={(e) => dispatch(setPlatforms(e.target.value))}
        displayEmpty
        sx={{ minWidth: 160, fontFamily: "'Space Mono', monospace" }}
      >
        <MenuItem value="">Усі платформи</MenuItem>
        {platformsData?.results.map((p) => (
          <MenuItem key={p.id} value={p.id}>
            {p.name}
          </MenuItem>
        ))}
      </Select>
    </Box>
  );
}

export default FiltersPanel;
