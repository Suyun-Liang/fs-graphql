import { useQuery } from "@apollo/client/react";
import { All_BOOKS, GET_CURRENT_USER } from "../queries";

function Recommend({ show }) {
  const { data: booksData, loading: booksLoading } = useQuery(All_BOOKS);
  const { data: userData, loading: userLoading } = useQuery(GET_CURRENT_USER);
  const favoriteGenre = userData?.me?.favoriteGenre;
  const filteredBooks = booksData?.allBooks.filter((book) =>
    book.genres.includes(favoriteGenre),
  );

  if (!show) return null;
  return (
    <div>
      <h2>recommendations</h2>
      {favoriteGenre && (
        <div>
          <div>
            <p>
              in genre <b>{favoriteGenre}</b>
            </p>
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
        </div>
      )}
    </div>
  );
}

export default Recommend;
