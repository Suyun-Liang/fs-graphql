import { useQuery } from "@apollo/client/react";
import { All_BOOKS } from "../queries";

function Recommend({ show, user }) {
  const favoriteGenre = user?.favoriteGenre;
  const { data: booksData, loading: booksLoading } = useQuery(All_BOOKS, {
    variables: { genre: favoriteGenre },
  });

  const filteredBooks = booksData?.allBooks;
  if (!show) return null;
  return (
    <div>
      <h2>recommendations</h2>
      {favoriteGenre && (
        <div>
          <div>
            <p>
              books in your favorite genre <b>{favoriteGenre}</b>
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
