import { useQuery } from "@apollo/client/react";
import { All_BOOKS } from "../queries";
import { useState } from "react";

const Books = (props) => {
  const { data, loading } = useQuery(All_BOOKS);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const allGenres = data?.allBooks.flatMap((book) => book.genres);
  const genres = [...new Set(allGenres)];
  const filteredBooks =
    selectedGenre === null
      ? data?.allBooks
      : data?.allBooks.filter((book) => book.genres.includes(selectedGenre));

  function handleClickGenre(genre) {
    setSelectedGenre(genre);
  }

  if (!props.show) {
    return null;
  }
  if (loading) return <p>Loading...</p>;
  return (
    <div>
      <h2>books</h2>
      <div>
        {selectedGenre && (
          <p>
            in genre <b>{selectedGenre}</b>
          </p>
        )}
      </div>
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {filteredBooks.map((book) => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.author.name}</td>
              <td>{book.published}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        {genres.map((genre) => (
          <button key={genre} onClick={() => handleClickGenre(genre)}>
            {genre}
          </button>
        ))}
        <button onClick={() => handleClickGenre(null)}>all genres</button>
      </div>
    </div>
  );
};

export default Books;
